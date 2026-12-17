import type { ReactNode } from "react";

interface SectionProps {
  index: string;
  id: string;
  title: string;
  children: ReactNode;
}

export function Section({ index, id, title, children }: SectionProps) {
  return (
    <section className="cv-section" aria-labelledby={id}>
      <div className="section-head">
        <span className="section-tag">
          {index} · {title}
        </span>
        <h2 id={id} className="section-title">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
