import { Link } from "react-router-dom";
import "./CaseStudy.css";

export default function CaseStudyLayout({ project, children }) {
  return (
    <div className="case-study-shell">
      <header className="case-study-header">
        <Link to="/" className="case-study-brand">
          <span className="case-study-brand-mark">S.</span>
          <span>Portfolio</span>
        </Link>

        <nav className="case-study-nav">
          <Link to="/" className="case-study-back-link">
            <span aria-hidden="true">←</span>
            Back to portfolio
          </Link>
        </nav>
      </header>

      <main className="case-study-main">
        {children}
      </main>

      <footer className="case-study-footer">
        <Link to="/" className="case-study-footer-brand">
          Pathima Sadeeka
        </Link>

        <p>
          Designed with curiosity. Built with purpose.
        </p>

        <a href="mailto:fathimasadeeka10@gmail.com">
          Get in touch ↗
        </a>
      </footer>
    </div>
  );
}
