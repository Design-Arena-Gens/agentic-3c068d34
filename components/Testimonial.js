export default function Testimonial({ quote, author }) {
  return (
    <blockquote className="testimonial">
      <div className="quote">?{quote}?</div>
      <div className="author">? {author}</div>
    </blockquote>
  );
}
