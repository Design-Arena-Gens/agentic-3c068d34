export default function Button({ href = '#', children, variant = 'solid', ariaLabel }) {
  const className = variant === 'ghost' ? 'btn ghost' : 'btn';
  return (
    <a className={className} href={href} aria-label={ariaLabel}>
      {children}
    </a>
  );
}
