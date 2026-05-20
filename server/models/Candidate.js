import mongoose from "mongoose";

const candidateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    mobileNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    dob: {
      type: Date,
      required: true,
    },
    resumeUrl: {
      type: String,
      required: true,
    },
    resumePublicId: {
      type: String,
      required: true,
    },
    resumeFileName: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Candidate", candidateSchema);
