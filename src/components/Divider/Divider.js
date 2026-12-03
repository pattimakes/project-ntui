import styles from "./divider.module.css";

const Divider = ({ variant = "light", decorative = false, className = "" }) => {
  const validVariants = ["light", "dark"];

  const selectedVariant = validVariants.includes(variant) ? variant : "light";

  const dividerClasses = [styles.divider, styles[selectedVariant], className]
    .filter(Boolean)
    .join(" ");

  return (
    <hr
      className={dividerClasses}
      aria-hidden={decorative ? "true" : undefined}
    />
  );
};

export default Divider;
