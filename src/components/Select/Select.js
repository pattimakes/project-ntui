import { useId } from "react";

import styles from "./select.module.css";

const Select = ({
  label,
  options = [],
  placeholder = "Select an option",

  id,
  name,
  value,
  defaultValue,

  disabled = false,
  required = false,

  onChange,

  className = "",
}) => {
  const generatedId = useId();
  const selectId = id || generatedId;

  const selectClasses = [
    styles.selectField,
    disabled ? styles.disabled : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={selectClasses}>
      {label && (
        <label htmlFor={selectId} className={styles.label}>
          {label}

          {required && (
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <div className={styles.selectWrapper}>
        <select
          id={selectId}
          name={name}
          value={value}
          defaultValue={defaultValue}
          disabled={disabled}
          required={required}
          onChange={onChange}
          className={styles.select}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}

          {options.map((option) => {
            const isStringOption = typeof option === "string";

            const optionLabel = isStringOption ? option : option.label;

            const optionValue = isStringOption ? option : option.value;

            const optionDisabled = isStringOption ? false : option.disabled;

            return (
              <option
                key={optionValue}
                value={optionValue}
                disabled={optionDisabled}
              >
                {optionLabel}
              </option>
            );
          })}
        </select>
      </div>
    </div>
  );
};

export default Select;
