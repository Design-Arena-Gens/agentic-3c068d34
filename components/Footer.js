export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <small>? {year} Agentic. All rights reserved.</small>
      <div className="social">
        <a href="#" aria-label="Twitter">Twitter</a>
        <a href="#" aria-label="GitHub">GitHub</a>
        <a href="#" aria-label="LinkedIn">LinkedIn</a>
      </div>
    </footer>
  );
}
