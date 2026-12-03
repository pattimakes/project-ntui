import styles from "./typography.module.css";

const variantMapping = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  subtitle: "h6",
  body: "p",
  caption: "p",
  p: "p",
};

const Typography = ({ variant, color, children, id }) => {
  var Tag = variantMapping[variant] ? variantMapping[variant] : "p";

  var variantmatch = Object.keys(variantMapping).find((i) => i === variant);
  var variantclassname = variantmatch ? `variant_${variantmatch}` : `variant_p`;

  return (
    <Tag
      id={id}
      className={`${styles[variantclassname]} ${
        color ? styles[`color_${color}`] : styles[`color_primary`]
      }`}
    >
      {children} <br />
    </Tag>
  );
};

export default Typography;
