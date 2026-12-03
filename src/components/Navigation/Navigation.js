import styles from "./navigation.module.css";

import Container from "/src/components/Container/Container.js";
import Box from "/src/components/Box/Box.js";
import Search from "/src/components/Search/Search.js";
import Media from "/src/components/Media/Media.js";
import Icons from "/src/components/Icons/Icons.js";

import { NavLink } from "react-router-dom";

const Navigation = ({
  logoSrc,
  logoTo = "/",
  logoAlt = "",
  logoAriaLabel = "Home",
  logoHeight = "30px",

  navItems = [],

  showSearch = false,
  searchValue = "",
  searchPlaceholder = "Search",
  searchAriaLabel = "Search",
  searchDisabled = false,
  onSearchChange,
  onSearchSubmit,
  onSearchClear,

  maxWidth = "xl",
  className = "",
}) => {
  const navbarClasses = [styles.fixed, className].filter(Boolean).join(" ");

  const getNavLinkClass = ({ isActive }) =>
    [styles.navLink, isActive ? styles.active : ""].filter(Boolean).join(" ");

  return (
    <Container
      fluid
      component="nav"
      className={navbarClasses}
      aria-label="Primary navigation"
    >
      <Container maxWidth={maxWidth}>
        <Box
          display="flex"
          direction="row"
          align="center"
          justify="between"
          gap="md"
          className={styles.navbar}
        >
          {/* Logo */}
          {logoSrc && (
            <NavLink
              className={styles.logoLink}
              to={logoTo}
              end={logoTo === "/"}
              aria-label={logoAriaLabel}
            >
              <Media
                src={logoSrc}
                alt={logoAlt}
                width="auto"
                height={logoHeight}
                fit="contain"
                className={styles.logoMedia}
              />
            </NavLink>
          )}

          {/* Navigation links and search */}
          <Box
            display="flex"
            direction="row"
            align="center"
            gap="sm"
            className={styles.navLinks}
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                className={getNavLinkClass}
                to={item.to}
                end={item.end}
                aria-label={item.ariaLabel || item.label}
              >
                <span className={styles.navLabel}>{item.label}</span>

                {item.icon && (
                  <span className={styles.navIcon}>
                    <Icons
                      name={item.icon}
                      size="sm"
                      color="inherit"
                      decorative
                    />
                  </span>
                )}
              </NavLink>
            ))}

            {showSearch && (
              <Box className={styles.searchArea}>
                <Search
                  value={searchValue}
                  onChange={onSearchChange}
                  onSubmit={onSearchSubmit}
                  onClear={onSearchClear}
                  placeholder={searchPlaceholder}
                  ariaLabel={searchAriaLabel}
                  disabled={searchDisabled}
                />
              </Box>
            )}
          </Box>
        </Box>
      </Container>
    </Container>
  );
};

export default Navigation;
