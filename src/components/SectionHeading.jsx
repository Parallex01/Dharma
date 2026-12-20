export default function SectionHeading({ eyebrow, title, accent, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title} {accent && <em>{accent}</em>}</h2>{text && <p>{text}</p>}</div>;
}
