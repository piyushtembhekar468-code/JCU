import { useEffect, useState } from "react";
import { Outlet, Link } from "react-router-dom";
import { checkApiHealth, API_URL } from "../api";
import "./Layout.css";

export default function Layout() {
  const [apiOnline, setApiOnline] = useState(null);

  useEffect(() => {
    checkApiHealth().then(setApiOnline);
  }, []);

  return (
    <div className="layout">
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="logo" aria-label="JCU Home">
            <div className="logo-icon">J</div>
            <div className="logo-text">
              <span className="logo-mark">JCU</span>
              <span className="logo-sub">Jobs Calls You</span>
            </div>
          </Link>
          {import.meta.env.VITE_API_URL && (
            <span
              className={`api-status ${apiOnline === null ? "checking" : apiOnline ? "online" : "offline"}`}
              title={`Backend: ${API_URL}`}
            >
              {apiOnline === null ? "Connecting…" : apiOnline ? "API Online" : "API Offline"}
            </span>
          )}
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} JCU. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
