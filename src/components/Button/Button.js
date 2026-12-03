import Icons from "/src/components/Icons/Icons";
import styles from "./button.module.css";

const Button = ({
  children,
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "left",
  iconOnly = false,
  fullWidth = false,
  disabled = false,
  disableMovement = false,
  type = "button",

  onClick,

  id,
  name,
  value,
  title,

  ariaLabel,

  className = "",
}) => {
  const validVariants = ["primary", "secondary", "outlined", "alert"];

  const validSizes = ["sm", "md", "lg"];
  const validIconPositions = ["left", "right"];

  const selectedVariant = validVariants.includes(variant) ? variant : "primary";

  const selectedSize = validSizes.includes(size) ? size : "md";

  const selectedIconPosition = validIconPositions.includes(iconPosition)
    ? iconPosition
    : "left";

  const buttonClasses = [
    styles.button,
    styles[selectedVariant],
    styles[selectedSize],
    icon ? styles.hasIcon : "",
    icon && !iconOnly && selectedIconPosition === "left" ? styles.iconLeft : "",
    icon && !iconOnly && selectedIconPosition === "right"
      ? styles.iconRight
      : "",
    fullWidth ? styles.fullWidth : "",
    iconOnly ? styles.iconOnly : "",
    disableMovement ? styles.noHoverMovement : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  /* ICON */

  const iconContent =
    typeof icon === "string" ? (
      <Icons name={icon} size={selectedSize} color="inherit" decorative />
    ) : (
      icon
    );

  const buttonIcon = icon ? (
    <span className={styles.iconContainer}>{iconContent}</span>
  ) : null;

  return (
    <button
      id={id}
      type={type}
      name={name}
      value={value}
      title={title}
      className={buttonClasses}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {selectedIconPosition === "left" && buttonIcon}

      {!iconOnly && children}

      {selectedIconPosition === "right" && buttonIcon}
    </button>
  );
};

export default Button;
