import type { TimelineEntry } from "@/data/cv";

interface TimelineItemProps {
  entry: TimelineEntry;
  featured?: boolean;
  compactGrid?: boolean;
}

export function TimelineItem({
  entry,
  featured = false,
  compactGrid = false,
}: TimelineItemProps) {
  return (
    <article className={featured ? "timeline-card-featured" : "timeline-row"}>
      <div className="timeline-period-col">
        <time className="timeline-period">{entry.period}</time>
      </div>
      <div className="timeline-body">
        <h3 className="timeline-title">{entry.title}</h3>
        {entry.organization && (
          <p className="timeline-org">{entry.organization}</p>
        )}
        {entry.highlights.length > 0 && (
          <ul
            className={compactGrid ? "spec-list spec-list-grid" : "spec-list"}
          >
            {entry.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
