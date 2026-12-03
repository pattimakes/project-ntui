import styles from "./tour.module.css";

import { motion } from "motion/react";

import Container from "/src/components/Container/Container.jsx";
import Box from "/src/components/Box/Box.jsx";
import Typography from "/src/components/Typography/Typography.jsx";
import Button from "/src/components/Button/Button.jsx";
import Icons from "/src/components/Icons/Icons.jsx";

/* TOUR DATES */

const tourDates = [
  {
    day: "27",
    month: "AUG",
    year: "2026",
    venue: "Lucinda's",
    location: "New York, NY",
    ticketUrl: "#",
  },
  {
    day: "28",
    month: "AUG",
    year: "2026",
    venue: "Skinny Dennis",
    location: "New York, NY",
    ticketUrl: "#",
  },
  {
    day: "29",
    month: "AUG",
    year: "2026",
    venue: "Maria Hernandez Park",
    location: "New York, NY",
    ticketUrl: "#",
  },
  {
    day: "29",
    month: "AUG",
    year: "2026",
    venue: "Baby's All Right",
    location: "Brooklyn, NY",
    ticketUrl: "#",
  },
  {
    day: "12",
    month: "SEP",
    year: "2026",
    venue: "Oceanfront Concert Series",
    location: "Virginia Beach, VA",
    ticketUrl: "#",
  },
  {
    day: "09",
    month: "OCT",
    year: "2026",
    venue: "Brooklyn Bowl Las Vegas",
    location: "Las Vegas, NV",
    ticketUrl: "#",
  },
  {
    day: "10",
    month: "OCT",
    year: "2026",
    venue: "Marquee Theatre",
    location: "Tempe, AZ",
    ticketUrl: "#",
  },
];

/* TOUR ROW */

const rowVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.5,
      ease: "easeOut",
      staggerChildren: 0.08,
    },
  },

  hover: {

    transition: {
      duration: 0.2,
      ease: "easeOut",
    },
  },
};

/* TOUR ROW CONTENT */

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 10,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },

  hover: {
    // x: 4,

    transition: {
      duration: 0.2,
      ease: "easeOut",
    },
  },
};

/* ACTION */

const actionVariants = {
  hidden: {
    opacity: 0,
    y: 10,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },

  hover: {

    transition: {
      duration: 0.2,
      ease: "easeOut",
    },
  },
};

const Tour = () => {

  return (
    <Container maxWidth="xl">
      {/* SECTION HEADING */}

      <motion.div
        className={styles.tourHeading}

        id="tour"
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
name="calendar"
color="secondary"
size="lg"
/>
        <Typography
          variant="h1"
          color="inherit"
        >
          Tour Dates
        </Typography>
      </motion.div>

      {/* TOUR DATES */}

      <Box
        display="flex"
        direction="column"
        gap="lg"
        className={styles.tourDates}
      >
        {tourDates.map((tour) => (
          <motion.div
            key={`${tour.day}-${tour.month}-${tour.venue}`}
            className={styles.tourCard}
            variants={rowVariants}
            initial="hidden"
            whileInView="visible"
            whileHover="hover"
            viewport={{
              once: true,
              amount: "some",
            }}
          >
            {/* DATE */}

            <motion.div
              className={styles.date}
              variants={itemVariants}
            >
              <Typography variant="h1">
                {tour.day}
              </Typography>

              <Typography variant="h2">
                {tour.month}
              </Typography>

              <Typography variant="subtitle">
                {tour.year}
              </Typography>
            </motion.div>

            {/* VENUE */}

            <motion.div
              className={styles.venue}
              variants={itemVariants}
            >
              <Typography variant="h2" color="light">
                {tour.venue}
              </Typography>

              <Typography variant="h4" color="secondary">
                {tour.location}
              </Typography>
            </motion.div>

            {/* ACTION */}

            <motion.div
              className={styles.action}
              variants={actionVariants}
            >
                <motion.div
                  whileHover={{
                    scale: 1.03,
                    y: -4,
                  }}
                  transition={{
                    duration: 0.3,
                  }}
                  whileTap={{
                    scale: 1.01,
                    y: -2,
                  }}
                  transition={{
                    duration: 0.1,
                  }}
              >
              <Button
                variant="primary"
                size="lg"
                className={styles.ticketButton}
              >
                Tickets
              </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        ))}
      </Box>
    </Container>
  );
};

export default Tour;
