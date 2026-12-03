import styles from "./card.module.css";

import { motion } from "motion/react";

import Box from "/src/components/Box/Box.jsx";
import Button from "/src/components/Button/Button.jsx";
import Icons from "/src/components/Icons/Icons.jsx";
import Typography from "/src/components/Typography/Typography.jsx";

const Card = ({
  variant = "text",

  heading,
  subheading,
  content,

  image,
  icon,

  actions = [],

  motionVariants = {},

  className = "",
}) => {
  const validVariants = ["text", "image", "icon"];

  const selectedVariant = validVariants.includes(variant)
    ? variant
    : "text";

  const cardClasses = [
    styles.card,
    styles[selectedVariant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const cardStyle =
    selectedVariant === "image" && image
      ? {
          backgroundImage: `url(${image})`,
        }
      : undefined;

  const typographyColor =
    selectedVariant === "image"
      ? "light"
      : undefined;

  return (
    <Box
      className={cardClasses}
      style={cardStyle}
    >
      {/* IMAGE OVERLAY */}

      {selectedVariant === "image" && (
        <motion.div
          className={styles.imageOverlay}
          variants={motionVariants.overlay}
          aria-hidden="true"
        />
      )}

      {/* CARD CONTENT */}

      <Box
        display="flex"
        direction="column"
        gap="sm"
        className={styles.cardContent}
      >
        {/* ICON */}

        {selectedVariant === "icon" && icon && (
          <motion.span
            className={styles.icon}
            variants={motionVariants.icon}
          >
            <Icons
              name={icon}
              size="lg"
              color="inherit"
              decorative
            />
          </motion.span>
        )}

        {/* HEADING */}

        {heading && (
          <motion.div
            variants={motionVariants.heading}
          >
            <Typography
              variant="h2"
              color={typographyColor}
            >
              {heading}
            </Typography>
          </motion.div>
        )}

        {/* SUBHEADING */}

        {subheading && (
          <motion.div
            variants={motionVariants.subheading}
          >
            <Typography
              variant="subtitle"
              color={typographyColor}
            >
              {subheading}
            </Typography>
          </motion.div>
        )}

        {/* CONTENT */}

        {content && (
          <motion.div
            className={styles.content}
            variants={motionVariants.content}
          >
            {typeof content === "string" ? (
              <Typography
                variant="body"
                color={typographyColor}
              >
                {content}
              </Typography>
            ) : (
              content
            )}
          </motion.div>
        )}

        {/* ACTIONS */}

        {actions.length > 0 && (
          <motion.div
          className={styles.actionsWrapper}
          variants={motionVariants.actions}
        >
          <Box
            display="flex"
            direction="row"
            gap="sm"
            wrap
            className={styles.actions}
          >
            {actions.map((action) => (
              <Button
                key={action.label}
                variant={action.variant || "primary"}
                size={action.size || "md"}
                icon={action.icon}
                iconPosition={action.iconPosition || "left"}
                onClick={action.onClick}
                disabled={action.disabled}
              >
                {action.label}
              </Button>
            ))}
          </Box>
        </motion.div>
        )}
      </Box>
    </Box>
  );
};

export default Card;
