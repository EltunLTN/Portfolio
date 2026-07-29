import { ArchiveImage } from "@/components/archive/ArchiveImage";

export function BookCover({
  title,
  url,
  className,
}: {
  title: string;
  url: string | null;
  className?: string;
}) {
  return (
    <ArchiveImage
      src={url}
      alt={`Cover of ${title}`}
      className={className}
      fallbackLabel={title}
    />
  );
}
