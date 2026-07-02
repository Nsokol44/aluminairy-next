export default function CtaBand({ title, desc, children }) {
  return (
    <div className="cta-band">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        <p className="section-desc">{desc}</p>
        {children}
      </div>
    </div>
  );
}
