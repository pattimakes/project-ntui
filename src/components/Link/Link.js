import { NavLink } from "react-router-dom";
import styles from "./link.module.css";

const Link = ({
  to,
  children,
  disabled = false,
  status,
  className = "",
  ...props
}) => {
  const linkClasses = [styles.link, disabled ? styles.disabled : "", className]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {status && <span className={styles.comingSoon}>{status}</span>}

      <span className={styles.linkText}>{children}</span>
    </>
  );

  if (disabled) {
    return (
      <span className={linkClasses} role="link" aria-disabled="true">
        {content}
      </span>
    );
  }

  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [linkClasses, isActive ? styles.active : ""].filter(Boolean).join(" ")
      }
      {...props}
    >
      {content}
    </NavLink>
  );
};

export default Link;
