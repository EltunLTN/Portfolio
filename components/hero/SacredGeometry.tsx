interface SacredGeometryProps {
  activated: boolean;
}

export function SacredGeometry({ activated }: SacredGeometryProps) {
  return (
    <div
      className={`sacred-geometry${activated ? " is-activated" : ""}`}
      aria-hidden="true"
    >
      <div className="geometry-ring geometry-ring--outer" />
      <div className="geometry-ring geometry-ring--middle" />
      <div className="geometry-ring geometry-ring--inner" />
      <div className="geometry-axis geometry-axis--horizontal" />
      <div className="geometry-axis geometry-axis--vertical" />
      <div className="geometry-diamond" />
      <span className="geometry-node geometry-node--one" />
      <span className="geometry-node geometry-node--two" />
      <span className="geometry-node geometry-node--three" />
      <span className="geometry-node geometry-node--four" />
    </div>
  );
}

