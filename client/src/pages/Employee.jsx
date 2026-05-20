import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeftIcon, SearchIcon, ExternalLinkIcon, UserIcon, FileIcon } from "../components/Icons";
import { apiUrl } from "../api";
import "./Employee.css";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatDateTime(dateStr) {
  return new Date(dateStr).toLocaleString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function isPdfResume(candidate) {
  const name = candidate.resumeFileName?.toLowerCase() || "";
  const url = candidate.resumeUrl?.toLowerCase() || "";
  return name.endsWith(".pdf") || url.includes(".pdf");
}

export default function Employee() {
  const [mobileNumber, setMobileNumber] = useState("");
  const [candidate, setCandidate] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!mobileNumber.trim()) return;

    setLoading(true);
    setError("");
    setCandidate(null);

    try {
      const res = await fetch(apiUrl(`/api/candidates/search/${encodeURIComponent(mobileNumber.trim())}`));
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Search failed");
      }

      setCandidate(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const showPdfPreview = candidate && isPdfResume(candidate);

  return (
    <div className="container employee-page">
      <Link to="/" className="back-link">
        <ArrowLeftIcon />
        Back to Home
      </Link>

      <div className="card employee-card-panel">
        <span className="page-badge employee-badge">Employee Portal</span>
        <h1 className="panel-title">Candidate Search</h1>
        <p className="panel-desc">
          Enter a mobile number to view the candidate&apos;s full profile and resume.
        </p>

        <form onSubmit={handleSearch} className="search-form">
          <div className="search-input-wrap">
            <SearchIcon />
            <input
              type="tel"
              placeholder="Enter mobile number..."
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              className="search-input"
              aria-label="Mobile number"
              inputMode="numeric"
            />
          </div>
          <button type="submit" className="btn btn-primary search-btn" disabled={loading || !mobileNumber.trim()}>
            {loading ? <span className="spinner" /> : "Search"}
          </button>
        </form>

        {error && <div className="alert alert-error" role="alert">{error}</div>}

        {candidate && (
          <div className="candidate-result">
            <div className="result-header">
              <div className="result-avatar">
                <UserIcon />
              </div>
              <div className="result-header-text">
                <span className="result-found-label">Candidate Found</span>
                <h2>{candidate.name}</h2>
                <p className="result-mobile">{candidate.mobileNumber}</p>
              </div>
            </div>

            <section className="details-section" aria-label="Candidate details">
              <h3 className="section-title">Personal Details</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="detail-label">Full Name</span>
                  <span className="detail-value">{candidate.name}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Mobile Number</span>
                  <span className="detail-value">{candidate.mobileNumber}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Date of Birth</span>
                  <span className="detail-value">{formatDate(candidate.dob)}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Application Submitted</span>
                  <span className="detail-value">{formatDateTime(candidate.submittedAt)}</span>
                </div>
              </div>
            </section>

            <section className="resume-section" aria-label="Candidate resume">
              <div className="resume-section-header">
                <h3 className="section-title">Resume</h3>
                <div className="resume-actions">
                  <a
                    href={candidate.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary resume-btn"
                  >
                    <ExternalLinkIcon />
                    Open
                  </a>
                  <a
                    href={candidate.resumeUrl}
                    download={candidate.resumeFileName || "resume"}
                    className="btn btn-secondary resume-btn"
                  >
                    <FileIcon />
                    Download
                  </a>
                </div>
              </div>

              <div className="resume-file-info">
                <FileIcon />
                <span>{candidate.resumeFileName || "Resume document"}</span>
              </div>

              {showPdfPreview ? (
                <div className="resume-preview">
                  <iframe
                    src={`${candidate.resumeUrl}#toolbar=1&navpanes=0`}
                    title={`Resume of ${candidate.name}`}
                    className="resume-iframe"
                  />
                </div>
              ) : (
                <div className="resume-fallback">
                  <p>Preview is not available for this file type. Use Open or Download to view the resume.</p>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
