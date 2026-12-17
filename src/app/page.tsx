import { PrintButton } from "@/components/PrintButton";
import { Section } from "@/components/Section";
import { TimelineItem } from "@/components/TimelineItem";
import { cvData } from "@/data/cv";

export default function HomePage() {
  const {
    identity,
    experiences,
    projects,
    formations,
    skills,
    languages,
    hobbies,
  } = cvData;

  return (
    <div className="page-container">
      <header className="hero">
        <div className="hero-content">
          <p className="hero-badge">
            <span className="badge-dot" aria-hidden="true" />
            {identity.availability}
          </p>

          <h1 className="hero-title">
            {identity.firstName}{" "}
            <span className="gradient-text">{identity.lastName}</span>
          </h1>

          <p className="hero-subtitle">{identity.headline}</p>

          <div className="hero-actions no-print">
            <PrintButton />
            <a href={`mailto:${identity.email}`} className="btn-secondary">
              Me contacter
            </a>
          </div>
        </div>

        <dl className="contact-bar" aria-label="Coordonnées">
          <div className="contact-cell">
            <dt className="micro-badge">TEL</dt>
            <dd>
              <a href={identity.phoneHref}>{identity.phone}</a>
            </dd>
          </div>
          <div className="contact-cell">
            <dt className="micro-badge">MAIL</dt>
            <dd>
              <a href={`mailto:${identity.email}`}>{identity.email}</a>
            </dd>
          </div>
          <div className="contact-cell">
            <dt className="micro-badge">LIEU</dt>
            <dd>{identity.location}</dd>
          </div>
          <div className="contact-cell">
            <dt className="micro-badge">MOB</dt>
            <dd>{identity.mobility}</dd>
          </div>
        </dl>
      </header>

      <main>
        <Section index="01" id="experience" title="Expérience">
          <div className="stack">
            {experiences.map((entry) => (
              <TimelineItem
                key={`${entry.period}-${entry.title}`}
                entry={entry}
                featured
              />
            ))}
          </div>
        </Section>

        <Section index="02" id="projets" title="Projets">
          <div className="projects-grid">
            {projects.map((project, idx) => (
              <article
                key={`${project.period}-${project.title}`}
                className="project-card"
              >
                <div className="project-top">
                  <span className="micro-badge">
                    {project.category.toUpperCase()}
                  </span>
                  <span className="card-counter" aria-hidden="true">
                    0{idx + 1}
                  </span>
                </div>
                <time className="project-period">{project.period}</time>
                <h3 className="project-title">{project.title}</h3>
                <ul className="spec-list">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        <Section index="03" id="formation" title="Formation">
          <div className="raised-list">
            {formations.map((entry) => (
              <TimelineItem
                key={`${entry.period}-${entry.title}`}
                entry={entry}
                compactGrid={entry.highlights.length > 2}
              />
            ))}
          </div>
        </Section>

        <Section index="04" id="competences" title="Compétences">
          <div className="specs-panel">
            {skills.map((group) => (
              <div key={group.label} className="spec-row">
                <h3 className="spec-label">{group.label}</h3>
                <ul className="token-list">
                  {group.items.map((item) => (
                    <li key={item} className="token">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section index="05" id="langues-loisirs" title="Langues & Loisirs">
          <div className="dual-cards">
            <div className="panel-card panel-accent-top">
              <h3 className="panel-heading">Langues</h3>
              <ul className="lang-list">
                {languages.map((lang) => (
                  <li key={lang.name} className="lang-item">
                    <div className="lang-meta">
                      <span className="lang-name">{lang.name}</span>
                      <span className="micro-badge">{lang.level}</span>
                    </div>
                    <div
                      className="bar-track"
                      role="progressbar"
                      aria-label={`${lang.name} niveau ${lang.level}`}
                      aria-valuenow={lang.percent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="bar-fill"
                        style={{ width: `${lang.percent}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="panel-card">
              <h3 className="panel-heading">Loisirs</h3>
              <ol className="hobby-list">
                {hobbies.map((hobby, idx) => (
                  <li key={hobby} className="hobby-row">
                    <span className="card-counter" aria-hidden="true">
                      0{idx + 1}
                    </span>
                    <span className="hobby-name">{hobby}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Section>
      </main>
    </div>
  );
}
