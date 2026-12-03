import styles from "./container.module.css";

const Container = ({
  children,
  maxWidth = "lg",
  fluid = false,
  component: Component = "div",
  className = "",
  ...props
}) => {
  const validWidths = ["sm", "md", "lg", "xl"];

  const selectedWidth = validWidths.includes(maxWidth) ? maxWidth : "lg";

  const containerClasses = [
    styles.container,
    fluid ? styles.fluid : styles[selectedWidth],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Component className={containerClasses} {...props}>
      {children}
    </Component>
  );
};

export default Container;
