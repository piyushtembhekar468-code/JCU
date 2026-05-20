import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowLeftIcon, UploadIcon, FileIcon } from "../components/Icons";
import { apiUrl } from "../api";
import "./Candidate.css";

export default function Candidate() {
  const [form, setForm] = useState({ name: "", mobileNumber: "", dob: "" });
  const [resume, setResume] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setResume(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.name || !form.mobileNumber || !form.dob) {
      setError("Please fill in all fields");
      return;
    }

    const normalizedMobile = form.mobileNumber.replace(/[\s-]/g, "");
    if (!/^\+?\d{10,15}$/.test(normalizedMobile)) {
      setError("Please enter a valid mobile number (10–15 digits)");
      return;
    }

    if (!resume) {
      setError("Please upload your resume");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("mobileNumber", normalizedMobile);
      formData.append("dob", form.dob);
      formData.append("resume", resume);

      const res = await fetch(apiUrl("/api/candidates"), {
        method: "POST",
        body: formData,
      });

      let data;
      try {
        data = await res.json();
      } catch {
        throw new Error(
          res.status === 404
            ? "Could not reach the server. Please try again later."
            : "Submission failed. Please try again."
        );
      }

      if (!res.ok) {
        throw new Error(data.message || "Submission failed");
      }

      setSuccess("Your application has been submitted successfully!");
      setForm({ name: "", mobileNumber: "", dob: "" });
      setResume(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="container candidate-page">
      <Link to="/" className="back-link">
        <ArrowLeftIcon />
        Back to Home
      </Link>

      <div className="card candidate-card-panel">
        <span className="page-badge">Candidate Portal</span>
        <h1 className="panel-title">Submit Application</h1>
        <p className="panel-desc">
          Fill in your details and upload your resume. All fields are required.
        </p>

        {error && <div className="alert alert-error" role="alert">{error}</div>}
        {success && <div className="alert alert-success" role="status">{success}</div>}

        <form onSubmit={handleSubmit} className="candidate-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
                autoComplete="name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="mobileNumber">Mobile Number</label>
              <input
                type="tel"
                id="mobileNumber"
                name="mobileNumber"
                value={form.mobileNumber}
                onChange={handleChange}
                placeholder="e.g. 9876543210"
                inputMode="tel"
                required
                autoComplete="tel"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="dob">Date of Birth</label>
            <input
              type="date"
              id="dob"
              name="dob"
              value={form.dob}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="resume">Resume</label>
            <div
              className={`file-dropzone ${resume ? "has-file" : ""}`}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => e.key === "Enter" && fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              aria-label="Upload resume"
            >
              <input
                ref={fileInputRef}
                type="file"
                id="resume"
                name="resume"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={handleFileChange}
                className="file-input-hidden"
                required={!resume}
              />

              {resume ? (
                <div className="file-selected">
                  <div className="file-selected-icon">
                    <FileIcon />
                  </div>
                  <div className="file-selected-info">
                    <span className="file-name">{resume.name}</span>
                    <span className="file-size">{formatFileSize(resume.size)}</span>
                  </div>
                  <button
                    type="button"
                    className="file-change-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                  >
                    Change
                  </button>
                </div>
              ) : (
                <div className="file-placeholder">
                  <div className="file-upload-icon">
                    <UploadIcon />
                  </div>
                  <span className="file-upload-text">
                    <strong>Click to upload</strong> your resume
                  </span>
                  <span className="file-hint">PDF or Word · Max 5 MB</span>
                </div>
              )}
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block submit-btn" disabled={loading}>
            {loading ? <span className="spinner" /> : "Submit Application"}
          </button>
        </form>
      </div>
    </div>
  );
}
