import { useRef } from "react";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  motion,
  useScroll,
  useTransform,
} from "motion/react";

import Container from "/src/components/Container/Container.jsx";
import Box from "/src/components/Box/Box.jsx";
import Typography from "/src/components/Typography/Typography.jsx";
import Button from "/src/components/Button/Button.jsx";
import Link from "/src/components/Link/Link.jsx";

import styles from "./footer.module.css";

const Footer = () => {
  const footerRef = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();

  /* CHECK CURRENT SECTION */

  const isDocsPage =
    location.pathname.startsWith("/docs");

  /* FOOTER REVEAL */

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: [
      "start end",
      "end end",
    ],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.4, 1],
    [0, 0.4, 1]
  );

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [60, 0]
  );

  /* FOOTER NAVIGATION */

  const handleNavigation = () => {
    const destination = isDocsPage
      ? "/"
      : "/docs/overview";

    navigate(destination);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* FOOTER ANCHOR */}

      <div
        id="footer"
        className={styles.footerAnchor}
        aria-hidden="true"
      />

      {/* FOOTER */}

      <footer
        ref={footerRef}
        className={styles.footer}
      >
        <motion.div
          className={styles.footerContent}
          style={{
            opacity,
            y,
          }}
        >
          <Container maxWidth="xl">
            <Box
              display="flex"
              direction="column"
              align="center"
              gap="sm"
            >
              <Typography
                variant="h5"
                color="light"
              >
                designed and developed by:
              </Typography>

              <Typography
                variant="h1"
                color="light"
              >
                Gabrielle Oliffe
              </Typography>

              <Typography
                variant="h2"
                color="light"
              >
                for: CLD300&emsp;/&emsp;Assessment 3
              </Typography>


              <Typography
                variant="body"
                color="light"
              >
                Resuable component library inspired by Dinosaur Jr.
              </Typography>
              <Typography
                variant="body"
                color="light"
              >
                All artwork from dinosaurjr.com
              </Typography>

              {/* CONTEXT NAVIGATION */}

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
                    duration: 0.2,
                  }}
              >

<Button
                variant="primary"
                size="lg"
                onClick={handleNavigation}
              >
                {isDocsPage
                  ? "Return Home"
                  : "View Docs"}
              </Button>
              </motion.div>

            </Box>
          </Container>
        </motion.div>
      </footer>
    </>
  );
};

export default Footer;
