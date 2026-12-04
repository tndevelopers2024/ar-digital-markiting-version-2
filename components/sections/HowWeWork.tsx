import { defaults as copy } from "@/lib/cms/content/home-process";
import styles from "./HowWeWork.module.css";

function StepIcon({ kind }: { kind: string }) {
  return <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === "chat" ? <path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-6 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm2 5h10M7 13h6"/> : kind === "plan" ? <><path d="M9 4H6a2 2 0 0 0-2 2v14h16V6a2 2 0 0 0-2-2h-3"/><rect x="9" y="2" width="6" height="5" rx="1"/><path d="m8 13 3 3 5-6"/></> : <><path d="M12 21V11M12 15C5 15 3 11 3 6c5 0 9 2 9 9ZM12 11c0-6 4-9 9-9 0 5-3 9-9 9ZM7 21h10"/></>}
  </svg>;
}

export function HowWeWork({ homepage = false }: { homepage?: boolean }) {
  const { steps } = copy;

  return (
    <section id="process" className={`section-container ${styles.section}`} aria-labelledby="process-heading">
      <header className="section-heading">
        <div>
          <h2 id="process-heading">{copy.heading}<span>{copy.label}</span></h2>
          <p className="section-description">
            {homepage
              ? copy.introduction
              : <>{copy.paragraph}<br className="description-break"/>{" "}{copy.paragraph2}</>}
          </p>
        </div>
      </header>
      <div className={styles.grid}>
        {steps.map(step => {
          const { title, description } = homepage ? step.homepage : step.about;
          return (
            <article key={step.label} className={styles.card}>
              <div className={styles.top}><span className={styles.icon}><StepIcon kind={step.icon}/></span></div>
              <span className={styles.label}>{step.label}</span>
              <h3>{title}</h3>
              <p className={styles.description}>{description}</p>
              <p className={styles.detail}>{step.detail}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
