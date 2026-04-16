import styles from "../Preview/Preview.module.css";
export function ExpBlock({ role, company, period, desc, accent, showLine }) {
  return (
    <div className={styles.expItem}>
      <div className={styles.expMarker}>
        <div className={styles.expDot} style={{ background: accent }} />
        {showLine && <div className={styles.expVline} />}
      </div>
      <div className={styles.expContent}>
        {role && <div className={styles.expRole}>{role}</div>}
        <div className={styles.expMeta}>
          {company && (
            <span className={styles.expCompany} style={{ color: accent }}>
              {company}
            </span>
          )}
          {company && period && <span className={styles.expSep}>·</span>}
          {period && <span className={styles.expPeriod}>{period}</span>}
        </div>
        {desc && <p className={styles.expDesc}>{desc}</p>}
      </div>
    </div>
  );
}