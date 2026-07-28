interface SectionLabelProps {
  index?: string;
  children: React.ReactNode;
}

export function SectionLabel({ index, children }: SectionLabelProps) {
  return (
    <div className="section-label">
      {index ? <span aria-hidden="true">{index}</span> : null}
      <span>{children}</span>
    </div>
  );
}

