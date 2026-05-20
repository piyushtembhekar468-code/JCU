import { Outlet, Link } from "react-router-dom";
import "./Layout.css";

export default function Layout() {
  return (
    <div className="layout">
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="logo" aria-label="JCU Home">
            <div className="logo-icon">J</div>
            <div className="logo-text">
              <span className="logo-mark">JCU</span>
              <span className="logo-sub">Applicant Tracking</span>
            </div>
          </Link>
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
