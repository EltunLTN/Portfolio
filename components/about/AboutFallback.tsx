export function AboutFallback() {
  return (
    <div className="about-fallback" aria-hidden="true">
      <div className="about-fallback__vault" />
      <div className="about-fallback__board">
        {Array.from({ length: 24 }, (_, index) => (
          <i key={index} />
        ))}
      </div>
      <div className="about-fallback__path">
        {Array.from({ length: 5 }, (_, index) => (
          <span key={index} />
        ))}
      </div>
      <div className="about-fallback__knight">
        <i />
        <b />
        <span />
      </div>
    </div>
  );
}
