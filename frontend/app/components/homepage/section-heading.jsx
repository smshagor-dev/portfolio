export default function SectionHeading({ label, title, description, className = "" }) {
  return (
    <div className={`premium-section-heading relative mx-auto max-w-4xl text-center ${className}`}>
      <span className="premium-eyebrow"><span aria-hidden="true" /> {label}</span>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}
