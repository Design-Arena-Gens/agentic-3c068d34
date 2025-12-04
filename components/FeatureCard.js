function Icon({ name }) {
  if (name === 'bolt') {
    return (
      <svg className="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" fill="#fff8" />
      </svg>
    );
  }
  if (name === 'eye') {
    return (
      <svg className="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" fill="#fff8" />
        <circle cx="12" cy="12" r="3" fill="#fff"/>
      </svg>
    );
  }
  if (name === 'rocket') {
    return (
      <svg className="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M12 2c4 0 7 3 7 7 0 5-3 9-7 13-4-4-7-8-7-13 0-4 3-7 7-7z" fill="#fff8"/>
      </svg>
    );
  }
  // spark
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <path d="M12 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z" fill="#fff8"/>
    </svg>
  );
}

export default function FeatureCard({ title, desc, icon = 'spark' }) {
  return (
    <article className="feature">
      <Icon name={icon} />
      <h3>{title}</h3>
      <p>{desc}</p>
    </article>
  );
}
