export function ProjectsTransition() {
  return (
    <div className="projects-transition" aria-hidden="true">
      <div className="projects-transition__door" />
      <div className="projects-transition__path" />
      <div className="projects-transition__tiles">
        {Array.from({ length: 8 }, (_, index) => (
          <i key={index} />
        ))}
      </div>
      <span>POSITION 02 / IMPLEMENTATION</span>
    </div>
  );
}
