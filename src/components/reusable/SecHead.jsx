import styles from "./../Preview/Preview.module.css";
export default function SecHead({ children }) {
  return (
    <div className={styles.secHead}>
      <span className={styles.secLabel}>{children}</span>
      <div className={styles.secLine} />
    </div>
  );
}