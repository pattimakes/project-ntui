import { useEffect, useState } from "react";
import {
  NavLink,
  useLocation,
} from "react-router-dom";

import styles from "./navbar.module.css";

import Container from "/src/components/Container/Container.jsx";
import Box from "/src/components/Box/Box.jsx";
import Media from "/src/components/Media/Media.jsx";
import Icons from "/src/components/Icons/Icons.jsx";

import bandLogo from "/src/images/logos_dj-white-logo.png";
import docsLogo from "/src/images/ntui-logo.svg";

/* BAND NAVIGATION */

const bandNavItems = [
  {
    name: "home",
    label: "Home",
    href: "#top",
    ariaLabel: "Home",
    icon: "home",
  },
  {
    name: "music",
    label: "Music",
    href: "#discography",
    ariaLabel: "Discography",
    icon: "headphones",
  },
  {
    name: "tour",
    label: "Tour",
    href: "#tour",
    ariaLabel: "Tour dates",
    icon: "calendar",
  },
];

const Navbar = () => {
  const location = useLocation();

  const [activeLink, setActiveLink] =
    useState("home");

  /* CHECK CURRENT SECTION */

  const isDocsPage =
    location.pathname.startsWith("/docs");

  /* RESET BAND NAVIGATION */

  useEffect(() => {
    if (!isDocsPage) {
      setActiveLink("home");
    }
  }, [isDocsPage]);

  /* CLASS HELPERS */

  const getDocsLinkClass = ({ isActive }) =>
    [
      styles.navLink,
      isActive ? styles.active : "",
    ]
      .filter(Boolean)
      .join(" ");

  const getBandLinkClass = (
    name,
    baseClass = styles.navLink
  ) =>
    [
      baseClass,
      activeLink === name
        ? styles.active
        : "",
    ]
      .filter(Boolean)
      .join(" ");

  /* SCROLL TO TOP */

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* BAND SECTION */

  const handleSectionClick = (name) => {
    setActiveLink(name);
  };

  /* FOOTER */

  const handleFooterClick = (event) => {
    event.preventDefault();

    setActiveLink("footer");

    window.scrollTo({
      top:
        document.documentElement
          .scrollHeight,
      behavior: "smooth",
    });
  };

  return (
    <Container
      fluid
      component="nav"
      className={styles.fixed}
      aria-label="Primary navigation"
    >
      <Container maxWidth="xl">
        <Box
          display="flex"
          direction="row"
          align="center"
          justify="between"
          gap="md"
          className={styles.navbar}
        >
          {/* LOGO */}

          {isDocsPage ? (
            <NavLink
              to="/docs/overview"
              className={styles.logoLink}
              aria-label="NTUI documentation home"
              onClick={handleScrollTop}
            >
              <Media
                src={docsLogo}
                alt=""
                width="auto"
                height="30px"
                fit="contain"
                className={styles.logoMedia}
              />
            </NavLink>
          ) : (
            <a
              href="#top"
              className={styles.logoLink}
              aria-label="Home"
              onClick={() =>
                handleSectionClick("home")
              }
            >
              <Media
                src={bandLogo}
                alt=""
                width="auto"
                height="30px"
                fit="contain"
                className={styles.logoMedia}
              />
            </a>
          )}

          {/* NAVIGATION */}

          <Box
            display="flex"
            direction="row"
            align="center"
            gap="sm"
            className={styles.navLinks}
          >
            {isDocsPage ? (
              <>
                {/* DOCS HOME */}

                <NavLink
                  to="/docs/overview"
                  className={getDocsLinkClass}
                  aria-label="Documentation home"
                  onClick={handleScrollTop}
                >
                  <span className={styles.navLabel}>
                    Docs Home
                  </span>

                  <span className={styles.navIcon}>
                    <Icons
                      name="article"
                      size="sm"
                      color="inherit"
                      decorative
                    />
                  </span>
                </NavLink>

                {/* BACK TO BAND SITE */}

                <NavLink
                  to="/"
                  className={styles.navLinkIconOnly}
                  aria-label="Back to band homepage"
                  onClick={handleScrollTop}
                >
                  <span className={styles.navIcon}>
                    <Icons
                      name="close"
                      size="sm"
                      color="inherit"
                      decorative
                    />
                  </span>
                </NavLink>
              </>
            ) : (
              <>
                {/* BAND LINKS */}

                {bandNavItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className={getBandLinkClass(
                      item.name
                    )}
                    aria-label={item.ariaLabel}
                    aria-current={
                      activeLink === item.name
                        ? "location"
                        : undefined
                    }
                    onClick={() =>
                      handleSectionClick(
                        item.name
                      )
                    }
                  >
                    <span
                      className={
                        styles.navLabel
                      }
                    >
                      {item.label}
                    </span>

                    <span
                      className={
                        styles.navIcon
                      }
                    >
                      <Icons
                        name={item.icon}
                        size="sm"
                        color="inherit"
                        decorative
                      />
                    </span>
                  </a>
                ))}

                {/* FOOTER */}

                <a
                  href="#footer"
                  className={getBandLinkClass(
                    "footer",
                    styles.navLinkIconOnly
                  )}
                  aria-label="More information"
                  aria-current={
                    activeLink === "footer"
                      ? "location"
                      : undefined
                  }
                  onClick={handleFooterClick}
                >
                  <span className={styles.navIcon}>
                    <Icons
                      name="query-circle"
                      size="sm"
                      color="inherit"
                      decorative
                    />
                  </span>
                </a>
              </>
            )}
          </Box>
        </Box>
      </Container>
    </Container>
  );
};

export default Navbar;
