import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { BriefcaseIcon, GraduationIcon } from "../components/Icons";
import "./Home.css";

const ACRONYM = [
  { letter: "J", word: "Jobs", color: "jcu-j" },
  { letter: "C", word: "Calls", color: "jcu-c" },
  { letter: "U", word: "You", color: "jcu-u" },
];

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [revealed, setRevealed] = useState([]);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const timers = ACRONYM.map((_, i) =>
      setTimeout(() => {
        setRevealed((prev) => [...prev, i]);
      }, 400 + i * 350)
    );
    const expandTimer = setTimeout(() => setExpanded(true), 1600);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(expandTimer);
    };
  }, []);

  const handleLetterEnter = (index) => setActiveIndex(index);
  const handleLetterLeave = () => setActiveIndex(null);

  const handleLetterClick = (index) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="container container-wide home">
      <div className="home-hero">
        <span className="home-tag">Recruitment Portal</span>

        <div className="jcu-acronym" aria-label="JCU stands for Jobs Calls You">
          <p className="jcu-acronym-hint">
            {expanded ? "Hover or tap each letter" : "Discover what JCU means…"}
          </p>

          <div className={`jcu-letters ${expanded ? "jcu-letters-ready" : ""}`}>
            {ACRONYM.map(({ letter, word, color }, index) => {
              const isActive = activeIndex === index;
              const isRevealed = revealed.includes(index);

              return (
                <button
                  key={letter}
                  type="button"
                  className={`jcu-letter-block ${color} ${isRevealed ? "revealed" : ""} ${isActive ? "active" : ""}`}
                  onMouseEnter={() => handleLetterEnter(index)}
                  onMouseLeave={handleLetterLeave}
                  onFocus={() => handleLetterEnter(index)}
                  onBlur={handleLetterLeave}
                  onClick={() => handleLetterClick(index)}
                  aria-label={`${letter} for ${word}`}
                  aria-expanded={isActive}
                >
                  <span className="jcu-letter">{letter}</span>
                  <span className="jcu-word">{word}</span>
                  <span className="jcu-dot" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <p className={`jcu-full-form ${expanded ? "visible" : ""}`}>
            <span className="jcu-full-label">Jobs Calls You</span>
          </p>
        </div>

        <h1 className="home-title">Welcome to JCU</h1>
        <p className="home-subtitle">
          Where opportunities find you. Choose your portal below to search candidates
          or submit your application.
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
