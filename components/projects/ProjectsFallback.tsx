export function ProjectsFallback() {
  return (
    <div className="projects-fallback" aria-hidden="true">
      <div className="projects-fallback__board">
        {Array.from({ length: 64 }, (_, index) => (
          <i key={index} />
        ))}
      </div>
      <div className="projects-fallback__pieces">
        {["rook", "bishop", "queen", "king", "knight"].map((piece) => (
          <span key={piece} className={`piece-${piece}`}>
            <i />
            <b />
          </span>
        ))}
      </div>
    </div>
  );
}
