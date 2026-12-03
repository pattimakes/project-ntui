import { Outlet, useLocation, useNavigate } from "react-router-dom";

import Link from "/src/components/Link/Link";
import Container from "/src/components/Container/Container.jsx";
import Box from "/src/components/Box/Box.jsx";
import Select from "/src/components/Select/Select.jsx";

import styles from "./docs.module.css";

export const docsPages = [
  { label: "Getting Started", path: "overview" },
  { label: "Box", path: "box" },
  { label: "Button", path: "button" },
  { label: "Card", path: "card" },
  { label: "Container", path: "container" },
  { label: "Divider", path: "divider" },
  { label: "Icons", path: "icons" },
  { label: "Input", path: "input" },
  { label: "Media", path: "media" },
  { label: "Navigation", path: "navigation" },
  { label: "Select", path: "select" },
  { label: "Typography", path: "typography" },
];

const Docs = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // MATCH CURRENT URL TO A DOCS PAGE
  const activePage =
    docsPages.find((page) => location.pathname.endsWith(`/${page.path}`))
      ?.path ?? "overview";

  const handlePageChange = (event) => {
    const selectedPath = event.target.value;

    const selectedPage = docsPages.find((page) => page.path === selectedPath);

    // PREVENT NAVIGATION IF SELECTED PAGE IS NOT FOUND
    if (!selectedPage) {
      return;
    }

    navigate(selectedPage.path, {
      relative: "route",
    });
  };

  const mobileNavigationOptions = docsPages.map((page) => ({
    label: page.label,
    value: page.path,
  }));

  return (
    <Container maxWidth="xl">
      <Box
        display="flex"
        direction="row"
        mobileDirection="column"
        gap="sm"
        className={styles.docsLayout}
      >

        <Box
          component="nav"
          className={styles.left}
          aria-label="Documentation pages"
        >
          {docsPages.map((page) => (
            <Link key={page.path} to={page.path}>
              {page.label}
            </Link>
          ))}
        </Box>
        <Box className={styles.mobileNav}>
          <Select
            label="Documentation page"
            value={activePage}
            onChange={handlePageChange}
            options={mobileNavigationOptions}
            className={styles.mobileSelect}
          />
        </Box>
        <Box component="main" className={styles.main}>

          <Outlet />
        </Box>
      </Box>
    </Container>
  );
};

export default Docs;
