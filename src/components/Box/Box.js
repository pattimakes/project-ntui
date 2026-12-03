import styles from "./box.module.css";

const Box = ({
  children,
  display = "block",
  direction = "row",
  mobileDirection,
  align = "stretch",
  justify = "start",
  gap = "none",
  wrap = false,
  component: Component = "div",
  className = "",
  ...props
}) => {
  const validDisplays = ["block", "flex", "grid"];
  const validDirections = ["row", "column"];
  const validAlignments = ["start", "center", "end", "stretch"];
  const validJustifications = ["start", "center", "end", "between", "around"];
  const validGaps = ["none", "xs", "sm", "md", "lg"];

  const selectedDisplay = validDisplays.includes(display) ? display : "block";

  const selectedDirection = validDirections.includes(direction)
    ? direction
    : "row";

  const selectedMobileDirection = validDirections.includes(mobileDirection)
    ? mobileDirection
    : null;

  const selectedAlign = validAlignments.includes(align) ? align : "stretch";

  const selectedJustify = validJustifications.includes(justify)
    ? justify
    : "start";

  const selectedGap = validGaps.includes(gap) ? gap : "none";

  const boxClasses = [
    styles.box,
    styles[selectedDisplay],

    selectedDisplay === "flex" ? styles[selectedDirection] : "",

    selectedDisplay === "flex" && selectedMobileDirection
      ? styles[
          `mobile${
            selectedMobileDirection.charAt(0).toUpperCase() +
            selectedMobileDirection.slice(1)
          }`
        ]
      : "",

    selectedDisplay === "flex" ? styles[`align-${selectedAlign}`] : "",

    selectedDisplay === "flex" ? styles[`justify-${selectedJustify}`] : "",

    styles[`gap-${selectedGap}`],

    wrap ? styles.wrap : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Component className={boxClasses} {...props}>
      {children}
    </Component>
  );
};

export default Box;
