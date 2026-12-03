import styles from "./music.module.css";

import { motion } from "motion/react";

import Container from "/src/components/Container/Container.jsx";
import Box from "/src/components/Box/Box.jsx";
import Typography from "/src/components/Typography/Typography.jsx";
import Card from "/src/components/Card/Card.jsx";
import Icons from "/src/components/Icons/Icons.jsx";

import thereNear from "/src/images/albums/therenear.jpg";
import sweep from "/src/images/albums/SweepItIntoSpace.jpg";
import glimpse from "/src/images/albums/giveaglimpseofwhatyernot.jpg";
import chocomel from "/src/images/albums/chocomeldaze.jpg";
import betOnSky from "/src/images/albums/ibetonsky.jpg";
import farm from "/src/images/albums/farm.jpg";
import beyond from "/src/images/albums/beyond.jpg";
import handItOver from "/src/images/albums/handitover.jpg";
import withoutaSound from "/src/images/albums/withoutasound.jpg";
import whereYouBeen from "/src/images/albums/whereyoubeen.jpg";
import greenMind from "/src/images/albums/greenmind.jpg";
import bug from "/src/images/albums/bug.jpg";
import livingAllOver from "/src/images/albums/yourlivingallover.jpg";
import dinosaur from "/src/images/albums/dinosaur.jpg";

/* DISCOGRAPHY */

const discography = [
  {
    albumTitle: "There Near",
    albumArt: thereNear,
    releaseDate: "New album out August 28",
    actions: [
      {
        label: "Pre Order",
        variant: "primary",
        icon: "shopping-bag",
        url: "#",
      },
      {
        label: "Presave",
        variant: "primary",
        icon: "cloud-download",
        url: "#",
      },
    ],
  },
  {
    albumTitle: "Sweep It Into Space",
    albumArt: sweep,
    releaseDate: "2021",
    actions: [
      {
        label: "Buy",
        variant: "primary",
        icon: "shopping-bag",
        url: "#",
      },
      {
        label: "Listen",
        variant: "primary",
        icon: "headphones",
        url: "#",
      },
    ],
  },
  {
    albumTitle: "Give a Glimpse of What Yer Not",
    albumArt: glimpse,
    releaseDate: "2016",
    actions: [
      {
        label: "Buy",
        variant: "primary",
        icon: "shopping-bag",
        url: "#",
      },
      {
        label: "Listen",
        variant: "primary",
        icon: "headphones",
        url: "#",
      },
    ],
  },
  {
    albumTitle: "Chocomel Daze",
    albumArt: chocomel,
    releaseDate: "2012",
    actions: [
      {
        label: "Buy",
        variant: "primary",
        icon: "shopping-bag",
        url: "#",
      },
      {
        label: "Listen",
        variant: "primary",
        icon: "headphones",
        url: "#",
      },
    ],
  },
  {
    albumTitle: "I Bet on Sky",
    albumArt: betOnSky,
    releaseDate: "2012",
    actions: [
      {
        label: "Buy",
        variant: "primary",
        icon: "shopping-bag",
        url: "#",
      },
      {
        label: "Listen",
        variant: "primary",
        icon: "headphones",
        url: "#",
      },
    ],
  },
  {
    albumTitle: "Farm",
    albumArt: farm,
    releaseDate: "2009",
    actions: [
      {
        label: "Buy",
        variant: "primary",
        icon: "shopping-bag",
        url: "#",
      },
      {
        label: "Listen",
        variant: "primary",
        icon: "headphones",
        url: "#",
      },
    ],
  },
  {
    albumTitle: "Beyond",
    albumArt: beyond,
    releaseDate: "2007",
    actions: [
      {
        label: "Buy",
        variant: "primary",
        icon: "shopping-bag",
        url: "#",
      },
      {
        label: "Listen",
        variant: "primary",
        icon: "headphones",
        url: "#",
      },
    ],
  },
  {
    albumTitle: "Hand It Over",
    albumArt: handItOver,
    releaseDate: "1997",
    actions: [
      {
        label: "Buy",
        variant: "primary",
        icon: "shopping-bag",
        url: "#",
      },
      {
        label: "Listen",
        variant: "primary",
        icon: "headphones",
        url: "#",
      },
    ],
  },
  {
    albumTitle: "Without a Sound",
    albumArt: withoutaSound,
    releaseDate: "1994",
    actions: [
      {
        label: "Buy",
        variant: "primary",
        icon: "shopping-bag",
        url: "#",
      },
      {
        label: "Listen",
        variant: "primary",
        icon: "headphones",
        url: "#",
      },
    ],
  },
  {
    albumTitle: "Where You Been",
    albumArt: whereYouBeen,
    releaseDate: "1993",
    actions: [
      {
        label: "Buy",
        variant: "primary",
        icon: "shopping-bag",
        url: "#",
      },
      {
        label: "Listen",
        variant: "primary",
        icon: "headphones",
        url: "#",
      },
    ],
  },
  {
    albumTitle: "Green Mind",
    albumArt: greenMind,
    releaseDate: "1991",
    actions: [
      {
        label: "Buy",
        variant: "primary",
        icon: "shopping-bag",
        url: "#",
      },
      {
        label: "Listen",
        variant: "primary",
        icon: "headphones",
        url: "#",
      },
    ],
  },
  {
    albumTitle: "Bug",
    albumArt: bug,
    releaseDate: "1988",
    actions: [
      {
        label: "Buy",
        variant: "primary",
        icon: "shopping-bag",
        url: "#",
      },
      {
        label: "Listen",
        variant: "primary",
        icon: "headphones",
        url: "#",
      },
    ],
  },
  {
    albumTitle: "You're Living All Over Me",
    albumArt: livingAllOver,
    releaseDate: "1987",
    actions: [
      {
        label: "Buy",
        variant: "primary",
        icon: "shopping-bag",
        url: "#",
      },
      {
        label: "Listen",
        variant: "primary",
        icon: "headphones",
        url: "#",
      },
    ],
  },
  {
    albumTitle: "Dinosaur",
    albumArt: dinosaur,
    releaseDate: "1985",
    actions: [
      {
        label: "Buy",
        variant: "primary",
        icon: "shopping-bag",
        url: "#",
      },
      {
        label: "Listen",
        variant: "primary",
        icon: "headphones",
        url: "#",
      },
    ],
  },
];

/* CARD GROUP */

const cardGroupVariants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

/* CARD */

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.96,
  },

  visible: {
    opacity: 1,
    y: 0,
    scale: 1,

    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },

  hover: {
    y: -6,
    scale: 1.015,

    transition: {
      type: "tween",
      duration: 0.2,
    },
  },
};

/* IMAGE OVERLAY */

const overlayVariants = {
  hidden: {
    opacity: 0,
  },

  visible: {
    opacity: 1,

    transition: {
      duration: 1,
      ease: "easeOut",
    },
  },

  hover: {
    opacity: 0.8,

    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

/* CARD HEADING */

const headingVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },

  visible: {
    opacity: 1,
    y: 50,
  },

  hover: {
    y: -5,

    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

/* CARD SUBHEADING */

const subheadingVariants = {
  hidden: {
    opacity: 0,
    y: 15,
  },

  visible: {
    opacity: 1,
    y: 50,

    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },

  hover: {
    y: -2,

    transition: {
      duration: 0.25,
      ease: "easeOut",
    },
  },
};

/* CARD CONTENT */

const contentVariants = {
  hidden: {
    opacity: 0,
    y: 15,
  },

  visible: {
    opacity: 1,
    y: 50,
  },

  hover: {
    y: -5,

    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};


/* CARD ACTIONS */

const actionsVariants = {
  hidden: {
    opacity: 0,
    y: 10,
  },

  visible: {
    opacity: 0,
    y: 10,
  },

  hover: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

/* SHARED CARD MOTION */

const cardMotionVariants = {
  overlay: overlayVariants,
  heading: headingVariants,
  subheading: subheadingVariants,
  content: contentVariants,
  actions: actionsVariants,
};

const Music = () => {
  return (
    <Container maxWidth="xl">
      {/* SECTION HEADING */}

      <motion.div
        className={styles.musicHeading}

        id="discography"
        initial={{
          opacity: 0,
          color: "var(--primary-dark-color)",
          x: -50,
        }}
        whileInView={{
          opacity: 1,
          color: "var(--secondary-color)",
          x: 0,
        }}
        viewport={{
          amount: 0.5,
        }}
        transition={{
          type: "tween",
          duration: 1.2,
          ease: "easeInOut",
        }}
      >

      <Icons
name="headphones"
color="secondary"
size="lg"
/>
        <Typography
          variant="h1"
          color="inherit"
        >
          Discography
        </Typography>
      </motion.div>

      {/* DISCOGRAPHY */}

      <motion.div
        variants={cardGroupVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.1,
        }}
      >
        <Box
  display="flex"
  direction="row"
  gap="lg"
  wrap
  className={styles.discography}
>
  {discography.map((album) => (
    <motion.div
      key={album.albumTitle}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      whileHover="hover"
      viewport={{
        amount: 0.5,
      }}
      className={styles.album}
    >
      <Card
  variant="image"
  image={album.albumArt}
  heading={album.albumTitle}
  content={album.releaseDate}
  motionVariants={cardMotionVariants}
  actions={(album.actions || []).map((action) => ({
    // size: "sm",
    label: action.label,
    variant: action.variant,
    icon: action.icon,
    iconPosition: action.iconPosition,

    onClick: () => {
      window.open(
        action.url,
        "_blank",
        "noopener,noreferrer"
      );
    },
  }))}
/>
    </motion.div>
  ))}
</Box>
      </motion.div>
    </Container>
  );
};

export default Music;
