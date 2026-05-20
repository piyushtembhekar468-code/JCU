import { Link } from "react-router-dom";
import { BriefcaseIcon, GraduationIcon } from "../components/Icons";
import "./Home.css";

export default function Home() {
  return (
    <div className="container container-wide home">
      <div className="home-hero">
        <span className="home-tag">JCU Recruitment Portal</span>
        <h1>
          Welcome to <em>JCU</em>
        </h1>
        <p className="home-subtitle">
          A streamlined applicant tracking system. Choose your portal below to search
          candidates or submit your application.
        </p>
      </div>

      <div className="home-buttons">
        <Link to="/employee" className="role-card employee-card">
          <div className="role-icon-wrap employee-icon">
            <BriefcaseIcon />
          </div>
          <div className="role-content">
            <h2>Employee</h2>
            <p>Search and view candidate records by mobile number</p>
            <span className="role-cta">
              Open portal
              <span aria-hidden="true">→</span>
            </span>
          </div>
        </Link>

        <Link to="/candidate" className="role-card candidate-card">
          <div className="role-icon-wrap candidate-icon">
            <GraduationIcon />
          </div>
          <div className="role-content">
            <h2>Candidate</h2>
            <p>Submit your details and upload your resume to apply</p>
            <span className="role-cta">
              Apply now
              <span aria-hidden="true">→</span>
            </span>
          </div>
        </Link>
      </div>

      <div className="home-features">
        <div className="feature-item">
          <strong>No login required</strong>
          <span>Direct access to both portals</span>
        </div>
        <div className="feature-divider" aria-hidden="true" />
        <div className="feature-item">
          <strong>Secure storage</strong>
          <span>Resumes stored in the cloud</span>
        </div>
        <div className="feature-divider" aria-hidden="true" />
        <div className="feature-item">
          <strong>Instant lookup</strong>
          <span>Find candidates in seconds</span>
        </div>
      </div>
    </div>
  );
}
