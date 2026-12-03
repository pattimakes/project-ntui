import { useEffect } from "react";

import { animate, motion, useMotionValue, useTransform } from "motion/react";

import { interpolate } from "flubber";

/* ORIGINAL COPY ICON */

const frontCopyPath =
  "M1.349,21h13.3A1.35,1.35,0,0,0,16,19.651V1.349A1.35,1.35,0,0,0,14.651,0H1.349A1.35,1.35,0,0,0,0,1.349v18.3A1.35,1.35,0,0,0,1.349,21ZM1,1.349A.349.349,0,0,1,1.349,1h13.3A.349.349,0,0,1,15,1.349v18.3a.349.349,0,0,1-.349.349H1.349A.349.349,0,0,1,1,19.651Z";

const backCopyPath =
  "M22.651,3H18a.5.5,0,0,0,0,1h4.655A.349.349,0,0,1,23,4.349v18.3a.349.349,0,0,1-.349.349H9.349A.349.349,0,0,1,9,22.651a.5.5,0,0,0-1,0A1.35,1.35,0,0,0,9.349,24h13.3A1.35,1.35,0,0,0,24,22.651V4.349A1.35,1.35,0,0,0,22.651,3Z";

/*
 * MORPH START SHAPE
 *
 * THIS APPROXIMATES THE OUTER SHAPE OF THE FRONT PAGE.
 * IT IS ONLY USED DURING THE TRANSITION.
 */

const morphStartPath =
  "M1.35,0 H14.65 A1.35,1.35 0 0 1 16,1.35 V19.65 A1.35,1.35 0 0 1 14.65,21 H1.35 A1.35,1.35 0 0 1 0,19.65 V1.35 A1.35,1.35 0 0 1 1.35,0 Z";

/* SOLID CHECK SHAPE */

const checkPath =
  "M0.8,12.5 L3.4,9.9 L8.7,15.2 L20.5,3.4 L23.2,6.1 L8.7,20.6 Z";

/* CREATE PATH INTERPOLATOR */

const morphToCheck = interpolate(morphStartPath, checkPath, {
  maxSegmentLength: 0.5,
});

const CopyMorphIcon = ({ copied = false, size = 18 }) => {
  const progress = useMotionValue(0);

  /* MORPH PROGRESS */

  const morphProgress = useTransform(progress, [0, 0.2, 1], [0, 0, 1]);

  const morphPath = useTransform(morphProgress, (value) => morphToCheck(value));

  /* ORIGINAL COPY ICON */

  const frontOpacity = useTransform(progress, [0, 0.22, 0.42, 1], [1, 1, 0, 0]);

  const backOpacity = useTransform(progress, [0, 0.12, 0.36, 1], [1, 1, 0, 0]);

  /*
   * ALLOW THE BACK PAGE TO MOVE SLIGHTLY AWAY
   * AS THE COPY ICON COLLAPSES.
   */

  const backX = useTransform(progress, [0, 0.4, 1], [0, 0.8, 0.8]);

  const backY = useTransform(progress, [0, 0.4, 1], [0, 0.8, 0.8]);

  /* MORPHING SHAPE */

  const morphOpacity = useTransform(progress, [0, 0.18, 0.38, 1], [0, 0, 1, 1]);

  /*
   * BEGIN AS AN OUTLINE SO THE FRONT PAGE
   * DOES NOT SUDDENLY BECOME A SOLID RECTANGLE.
   */

  const morphFillOpacity = useTransform(
    progress,
    [0, 0.5, 0.75, 1],
    [0, 0, 0.6, 1]
  );

  const morphStrokeOpacity = useTransform(progress, [0, 0.8, 1], [1, 1, 1]);

  /* ANIMATE */

  useEffect(() => {
    const animation = animate(progress, copied ? 1 : 0, {
      duration: 0.35,
      ease: "easeInOut",
    });

    return () => {
      animation.stop();
    };
  }, [copied, progress]);

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      {/* BACK COPY PAGE */}

      <motion.path
        d={backCopyPath}
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1"
        paintOrder="stroke fill"
        style={{
          opacity: backOpacity,
          x: backX,
          y: backY,
        }}
      />

      {/* FRONT COPY PAGE */}

      <motion.path
        d={frontCopyPath}
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1"
        paintOrder="stroke fill"
        style={{
          opacity: frontOpacity,
        }}
      />

      {/* MORPHING FRONT PAGE / CHECK */}

      <motion.path
        d={morphPath}
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
        paintOrder="stroke fill"
        style={{
          opacity: morphOpacity,
          fillOpacity: morphFillOpacity,
          strokeOpacity: morphStrokeOpacity,
        }}
      />
    </motion.svg>
  );
};

export default CopyMorphIcon;
