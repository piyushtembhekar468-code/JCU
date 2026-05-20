import express from "express";
import multer from "multer";
import cloudinary from "../config/cloudinary.js";
import Candidate from "../models/Candidate.js";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF and Word documents are allowed"));
    }
  },
});

function normalizeMobileNumber(value) {
  return value.replace(/[\s-]/g, "");
}

function isValidMobileNumber(value) {
  return /^\+?\d{10,15}$/.test(normalizeMobileNumber(value));
}

router.post("/", upload.single("resume"), async (req, res) => {
  try {
    const { name, mobileNumber, dob } = req.body;

    if (!name || !mobileNumber || !dob) {
      return res.status(400).json({ message: "Name, mobile number, and DOB are required" });
    }

    const normalizedMobile = normalizeMobileNumber(mobileNumber);

    if (!isValidMobileNumber(normalizedMobile)) {
      return res.status(400).json({ message: "Please enter a valid mobile number (10–15 digits)" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Resume is required" });
    }

    const existing = await Candidate.findOne({ mobileNumber: normalizedMobile });
    if (existing) {
      return res.status(409).json({ message: "A candidate with this mobile number already exists" });
    }

    const uploadResult = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: "jcu-resumes",
          resource_type: "auto",
          use_filename: true,
          unique_filename: true,
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      stream.end(req.file.buffer);
    });

    const candidate = await Candidate.create({
      name,
      mobileNumber: normalizedMobile,
      dob: new Date(dob),
      resumeUrl: uploadResult.secure_url,
      resumePublicId: uploadResult.public_id,
      resumeFileName: req.file.originalname,
    });

    res.status(201).json({
      message: "Application submitted successfully",
      candidate: {
        id: candidate._id,
        name: candidate.name,
        mobileNumber: candidate.mobileNumber,
        dob: candidate.dob,
      },
    });
  } catch (error) {
    console.error("Submit error:", error);
    if (error.code === 11000) {
      return res.status(409).json({ message: "A candidate with this mobile number already exists" });
    }
    res.status(500).json({ message: error.message || "Failed to submit application" });
  }
});

router.get("/search/:mobileNumber", async (req, res) => {
  try {
    const mobileNumber = normalizeMobileNumber(req.params.mobileNumber);
    const candidate = await Candidate.findOne({ mobileNumber });

    if (!candidate) {
      return res.status(404).json({ message: "No candidate found with this mobile number" });
    }

    res.json({
      id: candidate._id,
      name: candidate.name,
      mobileNumber: candidate.mobileNumber,
      dob: candidate.dob,
      resumeUrl: candidate.resumeUrl,
      resumeFileName: candidate.resumeFileName || "Resume",
      submittedAt: candidate.createdAt,
      updatedAt: candidate.updatedAt,
    });
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ message: "Failed to search candidate" });
  }
});

export default router;
