import styles from "../../Form/Form.module.css";

export default function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  textarea,
  hint,
}) {
  return (
    <div className={styles.field}>
      {label && (
        <label className={styles.label} htmlFor={name}>
          {label}
        </label>
      )}

      {hint && <p className={styles.hint}>{hint}</p>}

      {textarea ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={styles.input}
          rows={3}
        />
      ) : (
        <input
          id={name}
          type="text"
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={styles.input}
        />
      )}
    </div>
  );
}