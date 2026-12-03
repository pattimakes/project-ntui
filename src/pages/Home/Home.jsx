import styles from "./home.module.css";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

import Box from "/src/components/Box/Box.jsx";
import Container from "/src/components/Container/Container.jsx";
import Divider from "/src/components/Divider/Divider.jsx";
import Typography from "/src/components/Typography/Typography.jsx";
import Media from "/src/components/Media/Media.jsx";

import Music from "/src/components/Music/Music.jsx";
import Tour from "/src/components/Tour/Tour.jsx";

import logo from "/src/images/logos_dj-white-logo.png";
import album from "/src/images/logos_dj-white-album.png";

/* PARALLAX SPRING */

const springOptions = {
  stiffness: 100,
  damping: 30,
  mass: 0.5,
};

/* HERO TRANSITIONS */

const logoTransition = {
  type: "tween",
  duration: 3,
  ease: "easeOut",
};

const contentTransition = {
  type: "tween",
  duration: 4,
  ease: "easeOut",
};

const backgroundTransition = {
  type: "tween",
  duration: 6,
  ease: "easeOut",
};

/* PARALLAX HOOK */

const useParallax = (
  scrollProgress,
  distance
) => {
  const y = useTransform(
    scrollProgress,
    [0, 1],
    [0, distance]
  );

  return useSpring(y, springOptions);
};

const Home = () => {
  const shouldReduceMotion =
    useReducedMotion();

  /* PAGE SCROLL */

  const { scrollYProgress } = useScroll({
    trackContentSize: true,
  });

  /* PARALLAX */

  const logoY = useParallax(
    scrollYProgress,
    -60
  );

  const albumY = useParallax(
    scrollYProgress,
    -120
  );

  const dateY = useParallax(
    scrollYProgress,
    -180
  );

  return (
    <>
      {/* SCROLL INDICATOR */}

      <motion.div
        className={styles.scrollIndicator}
        style={{
          scaleX: scrollYProgress,
        }}
      />

      {/* HOME */}

      <Container
        fluid
        component="main"
        className={styles.home}
      >
        {/* HERO */}

        <section
          id="top"
          className={styles.hero}
        >
          <motion.div
            className={styles.heroContent}
            initial={{
              backgroundColor:
                "rgba(0, 0, 0, 1)",
            }}
            animate={{
              backgroundColor:
                "rgba(0, 0, 0, 0)",
            }}
            transition={
              backgroundTransition
            }
          >
            {/* LOGO */}

            <motion.div
              style={{
                y: shouldReduceMotion
                  ? 0
                  : logoY,
              }}
            >
              <motion.div
                initial={{
                  y: 30,
                  opacity: 0,
                  scale: 0.8,
                }}
                animate={{
                  y: 0,
                  opacity: 1,
                  scale: 1,
                }}
                transition={
                  logoTransition
                }
              >
                <Media
                  src={logo}
                  width="90%"
                  className={styles.test}
                />
              </motion.div>
            </motion.div>

            {/* ALBUM */}

            <motion.div
              style={{
                y: shouldReduceMotion
                  ? 0
                  : albumY,
              }}
            >
              <motion.div
                initial={{
                  y: 20,
                  opacity: 0,
                  scale: 0.8,
                }}
                animate={{
                  y: 0,
                  opacity: 1,
                  scale: 1,
                }}
                transition={
                  contentTransition
                }
              >
                <Media
                  src={album}
                  width="50%"
                  className={styles.test}
                />
              </motion.div>
            </motion.div>

            {/* RELEASE DATE */}

            <motion.div
              style={{
                y: shouldReduceMotion
                  ? 0
                  : dateY,
              }}
            >
              <motion.div
                initial={{
                  y: 20,
                  opacity: 0,
                  scale: 0.8,
                }}
                animate={{
                  y: 0,
                  opacity: 1,
                  scale: 1,
                }}
                transition={
                  contentTransition
                }
              >
                <Typography
                  variant="h1"
                  color="accent"
                >
                  out august 28
                </Typography>
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* PAGE CONTENT */}

        <Box>
          <Music />

          <Box className={styles.break}>
            <Divider
              variant="light"
              decorative
            />
          </Box>

          <Tour />
        </Box>
      </Container>
    </>
  );
};

export default Home;
