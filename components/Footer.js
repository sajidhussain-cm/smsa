import Link from "next/link";
import { WHATSAPP_LINK } from "../lib/pricing";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="wordmark">
            SMSA<sup>®</sup>
          </p>
          <p className="footer-line">
            Social media content automation for busy businesses.
            <br />
            Lahore, Pakistan.
          </p>
        </div>
        <div className="footer-actions">
          <a className="btn btn-outline" href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
            Start on WhatsApp
          </a>
          <Link className="footer-link" href="/start">
            Or start your 3 free days online →
          </Link>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© 2026 SMSA</span>
        <span className="footer-legal">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
        </span>
        <span>Daily videos · Captions · Posted for you</span>
      </div>
    </footer>
  );
}
