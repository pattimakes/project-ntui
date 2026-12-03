import { useRef, useState } from "react";

import Input from "/src/components/Input/Input.jsx";
import Button from "/src/components/Button/Button.jsx";

import styles from "./search.module.css";

const Search = ({
  value = "",
  placeholder = "Search...",
  ariaLabel = "Search",
  disabled = false,
  showClearButton = true,
  onChange,
  onSubmit,
  onClear,
  className = "",
}) => {
  const [focused, setFocused] = useState(false);
  const formRef = useRef(null);

  const expanded = focused || Boolean(value);

  const searchClasses = [
    styles.search,
    expanded ? styles.expanded : "",
    disabled ? styles.disabled : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const focusInput = () => {
    requestAnimationFrame(() => {
      formRef.current?.querySelector("input")?.focus();
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (disabled || !value.trim() || !onSubmit) {
      return;
    }

    onSubmit(value);
  };

  const handleSearchButtonClick = () => {
    if (disabled) {
      return;
    }

    // First click expands the search.
    if (!expanded) {
      setFocused(true);
      focusInput();
      return;
    }

    // Once expanded, the button submits the search.
    if (value.trim() && onSubmit) {
      onSubmit(value);
    }
  };

  const handleClear = () => {
    if (disabled) {
      return;
    }

    if (value) {
      onClear?.();
      focusInput();
      return;
    }

    // When already empty, the X closes the search.
    setFocused(false);
    formRef.current?.querySelector("input")?.blur();
  };

  const handleBlur = () => {
    requestAnimationFrame(() => {
      const focusRemainsInside = formRef.current?.contains(
        document.activeElement
      );

      if (!focusRemainsInside && !value) {
        setFocused(false);
      }
    });
  };

  return (
    <form
      ref={formRef}
      className={searchClasses}
      role="search"
      onSubmit={handleSubmit}
      onFocus={() => {
        if (!disabled) {
          setFocused(true);
        }
      }}
      onBlur={handleBlur}
      aria-disabled={disabled ? "true" : undefined}
    >
      {expanded && showClearButton && (
        <Button
          type="button"
          variant="secondary"
          size="sm"
          icon="close"
          iconOnly
          disableMovement
          disabled={disabled}
          onClick={handleClear}
          ariaLabel={value ? "Clear search" : "Close search"}
          title={value ? "Clear search" : "Close search"}
          className={styles.clearButton}
        />
      )}

      <div className={styles.inputArea}>
        <Input
          variant="clear"
          type="search"
          value={value}
          placeholder={placeholder}
          ariaLabel={ariaLabel}
          fullWidth
          disabled={disabled}
          autoComplete="off"
          onChange={onChange}
          className={styles.searchInputField}
          inputClassName={styles.searchInput}
        />
      </div>

      <Button
        type="button"
        variant="primary"
        size="sm"
        icon="search"
        iconOnly
        disableMovement
        disabled={disabled}
        onClick={handleSearchButtonClick}
        ariaLabel={expanded ? "Submit search" : "Open search"}
        ariaExpanded={expanded}
        title={expanded ? "Search" : "Open search"}
        className={styles.searchButton}
      />
    </form>
  );
};

export default Search;
