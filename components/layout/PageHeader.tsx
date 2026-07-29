import { PageContainer } from "./PageContainer";

export function PageHeader({
  eyebrow,
  title,
  description,
  aside,
}: {
  eyebrow: string;
  title: string;
  description: string;
  aside?: React.ReactNode;
}) {
  return (
    <header className="page-header">
      <PageContainer className="page-header__grid">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="page-header__description">{description}</p>
        </div>
        {aside ? <div className="page-header__aside">{aside}</div> : null}
      </PageContainer>
    </header>
  );
}
