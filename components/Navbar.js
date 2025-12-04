export default function Navbar() {
  return (
    <nav className="nav" aria-label="Primary">
      <a href="#top" className="brand" aria-label="Agentic home">
        <svg className="logo" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <defs>
            <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
              <stop stopColor="#8b5cf6" />
              <stop offset="1" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="8" fill="url(#g)"/>
          <path d="M10 22l6-12 6 12h-3l-2-4h-2l-2 4z" fill="#0b0b0c"/>
        </svg>
        Agentic
      </a>
      <div className="links">
        <a href="#features">Features</a>
        <a href="#contact">Contact</a>
        <a href="mailto:hello@example.com" className="btn" style={{textDecoration:'none'}}>Get Started</a>
      </div>
    </nav>
  );
}
