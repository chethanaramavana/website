export default function Brand() {
  return (
    <a
      className="rmc-brand"
      href="/"
      aria-label="Ramavana Mathematical Center home"
    >
      <img
        className="rmc-crest"
        src="/ramavana-crest-transparent.png"
        width="44"
        height="44"
        alt=""
      />
      <span className="rmc-wordmark-stack">
        <img
          className="rmc-wordmark"
          src="/ramavana-wordmark.svg"
          width="320"
          height="44"
          alt="RAMAVANA"
        />
        <small>Mathematical Center</small>
      </span>
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="rmc-footer rmc-container">
      <div className="rmc-footer-top">
        <p>Run by professional mathematicians · Bengaluru</p>
        <nav aria-label="Footer navigation">
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
          <a href="/sample-learning">Sample lessons</a>
          <a href="/puzzles-and-facts">Puzzles and Facts</a>
          <a href="/careers">Careers</a>
          <a href="/teacher">Teacher log in</a>
          <a href="/terms">Terms</a>
          <a href="/privacy-policy">Privacy</a>
          <a href="/privacy-policy#privacy-choices">Privacy choices</a>
        </nav>
      </div>
      <a
        className="rmc-footer-lockup"
        href="/"
        aria-label="Ramavana Mathematical Center home"
      >
        <img
          className="rmc-footer-crest"
          src="/ramavana-crest-transparent.png"
          width="256"
          height="256"
          alt=""
        />
        <img
          className="rmc-footer-wordmark"
          src="/ramavana-wordmark.svg"
          width="320"
          height="44"
          alt="RAMAVANA"
        />
      </a>
      <small>© 2026 Ramavana Mathematical Center</small>
    </footer>
  );
}
