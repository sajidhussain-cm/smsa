import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="wordmark">
          SMSA<sup>®</sup>
        </Link>
        <nav className="main-nav">
          <Link href="/#services">Services</Link>
          <Link href="/#how">How it works</Link>
          <Link href="/#pricing">Pricing</Link>
          <Link href="/start" className="nav-cta">
            Start 3 free days
          </Link>
        </nav>
      </div>
    </header>
  );
}
