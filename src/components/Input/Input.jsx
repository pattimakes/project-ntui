import { useId } from "react";

import Icons from "/src/components/Icons/Icons.jsx";
import styles from "./input.module.css";

const Input = ({
  label,
  helperText,
  error = false,
  errorMessage,

  variant = "styled",
  size = "md",
  icon,
  iconPosition = "left",
  fullWidth = false,

  id,
  name,
  type = "text",
  placeholder,
  autoComplete,

  value,
  defaultValue,

  disabled = false,
  readOnly = false,
  required = false,

  onChange,

  ariaLabel,
  className = "",
}) => {
  const generatedId = useId();

  const inputId = id || generatedId;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;

  const validVariants = ["styled", "clear"];
  const validSizes = ["sm", "md", "lg"];
  const validIconPositions = ["left", "right"];

  const selectedVariant = validVariants.includes(variant) ? variant : "styled";

  const selectedSize = validSizes.includes(size) ? size : "md";

  const selectedIconPosition = validIconPositions.includes(iconPosition)
    ? iconPosition
    : "left";

  const fieldClasses = [
    styles.inputField,
    fullWidth ? styles.fullWidth : "",
    disabled ? styles.disabled : "",
    error ? styles.error : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const wrapperClasses = [
    styles.inputWrapper,
    styles[selectedVariant],
    styles[selectedSize],
    icon ? styles.hasIcon : "",
    icon && selectedIconPosition === "left" ? styles.iconLeft : "",
    icon && selectedIconPosition === "right" ? styles.iconRight : "",
  ]
    .filter(Boolean)
    .join(" ");

  const describedBy = [
    helperText ? helperId : "",
    error && errorMessage ? errorId : "",
  ]
    .filter(Boolean)
    .join(" ");

  const inputIcon = icon ? (
    <span className={[styles.icon, styles[selectedIconPosition]].join(" ")}>
      <Icons name={icon} size={selectedSize} color="inherit" decorative />
    </span>
  ) : null;

  return (
    <div className={fieldClasses}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}

          {required && (
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <div className={wrapperClasses}>
        {selectedIconPosition === "left" && inputIcon}

        <input
          id={inputId}
          name={name}
          type={type}
          className={styles.input}
          placeholder={placeholder}
          autoComplete={autoComplete}
          value={value}
          defaultValue={defaultValue}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          onChange={onChange}
          aria-label={ariaLabel}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy || undefined}
          aria-errormessage={error && errorMessage ? errorId : undefined}
        />

        {selectedIconPosition === "right" && inputIcon}
      </div>

      {helperText && (
        <span id={helperId} className={styles.helperText}>
          {helperText}
        </span>
      )}

      {error && errorMessage && (
        <span id={errorId} className={styles.errorMessage} role="alert">
          {errorMessage}
        </span>
      )}
    </div>
  );
};

export default Input;
