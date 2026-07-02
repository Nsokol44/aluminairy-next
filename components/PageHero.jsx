export default function PageHero({ image, label, children }) {
  return (
    <section className="page-hero">
      {image && (
        <img
          className="page-hero-bg"
          src={image}
          alt=""
          width={1600}
          height={900}
          loading="eager"
        />
      )}
      <div className="page-hero-content">
        <span className="section-label">{label}</span>
        {children}
      </div>
    </section>
  );
}
