import styles from "./FormField.module.css";

export default function FormField({
  as = "input",
  name,
  label,
  error,
  placeholder,
  options = [],
  wide = false,
  ...rest
}) {
  const sharedProps = {
    id: name,
    name,
    placeholder,
    className: [
      styles.control,
      error ? styles.controlError : "",
      as === "select" && rest.value === "" ? styles.empty : "",
    ].join(" "),
    ...rest,
  };

  let control;

  switch (as) {
    case "textarea":
      control = <textarea {...sharedProps} />;
      break;
    case "select":
      control = (
        <select {...sharedProps}>
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      );
      break;
    default:
      control = <input type="text" {...sharedProps} />;
      break;
  }

  return (
    <div className={wide ? `${styles.field} ${styles.wide}` : styles.field}>
      {label && (
        <label className={styles.label} htmlFor={name}>
          {label}
        </label>
      )}

      {control}

      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}
