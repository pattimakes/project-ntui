import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { docsPages } from "../../docsPages.mjs";

import Link from "/src/components/Link/Link";
import Container from "/src/components/Container/Container.jsx";
import Box from "/src/components/Box/Box.jsx";
import Select from "/src/components/Select/Select.jsx";

import styles from "./docs.module.css";

const navigationPages = docsPages.filter((page) => !page.hidden);

const Docs = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // MATCH CURRENT URL TO A DOCS PAGE
  const pathname = location.pathname.replace(/\/+$/, "");
  const activePage =
    navigationPages.find((page) => pathname.endsWith(`/${page.path}`))
      ?.path ?? "overview";

  const handlePageChange = (event) => {
    const selectedPath = event.target.value;

    const selectedPage = navigationPages.find((page) => page.path === selectedPath);

    // PREVENT NAVIGATION IF SELECTED PAGE IS NOT FOUND
    if (!selectedPage) {
      return;
    }

    navigate(selectedPage.path, {
      relative: "route",
    });
  };

  const mobileNavigationOptions = navigationPages.map((page) => ({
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
          {navigationPages.map((page) => (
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
