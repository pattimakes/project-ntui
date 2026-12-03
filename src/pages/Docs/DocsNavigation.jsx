import { useState } from "react";

import styles from "./docs.module.css";

import Box from "/src/components/Box/Box.jsx";
import Navigation from "/src/components/Navigation/Navigation.jsx";
import Typography from "/src/components/Typography/Typography.jsx";
import Codeblock from "/src/components/Codeblock/Codeblock.jsx";
import Divider from "/src/components/Divider/Divider.jsx";

import logo from "/src/images/ntui-logo.svg";

const DocsNavigation = () => {
  const [searchValue, setSearchValue] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");

  const navItems = [
    {
      id: "home",
      label: "Home",
      to: "#",
      icon: "home",
      end: true,
    },
    {
      id: "calendar",
      label: "Calendar",
      to: "#",
      icon: "calendar-star",
    },
    {
      id: "about",
      label: "About",
      to: "#",
      icon: "query-speech",
    },
  ];

  const importSnippet = `import Navigation from "@ntui/Navigation";`;

  const basicSnippet = `const navItems = [
  {
    id: "home",
    label: "Home",
    to: "/",
    icon: "home",
    end: true,
  },
  {
    id: "docs",
    label: "Docs",
    to: "/docs",
    icon: "article",
  },
];

<Navigation
  logoSrc={logo}
  logoAriaLabel="NTUI home"
  navItems={navItems}
/>`;

  const navItemsSnippet = `const navItems = [
  {
    id: "home",
    label: "Home",
    to: "/",
    icon: "home",
    end: true,
  },
  {
    id: "docs",
    label: "Docs",
    to: "/docs",
    icon: "article",
  },
  {
    id: "settings",
    label: "Settings",
    to: "/settings",
    icon: "settings",
    ariaLabel: "Application settings",
  },
];`;

  const searchSnippet = `const [searchValue, setSearchValue] =
  useState("");

const handleSearchChange = (event) => {
  setSearchValue(event.target.value);
};

const handleSearchClear = () => {
  setSearchValue("");
};

const handleSearchSubmit = (query) => {
  console.log("Submitted search:", query);
  setSearchValue("");
};

<Navigation
  logoSrc={logo}
  navItems={navItems}
  showSearch
  searchValue={searchValue}
  searchPlaceholder="Search"
  searchAriaLabel="Search documentation"
  onSearchChange={handleSearchChange}
  onSearchSubmit={handleSearchSubmit}
  onSearchClear={handleSearchClear}
/>`;

  const logoSnippet = `<Navigation
  logoSrc={logo}
  logoTo="/"
  logoAlt=""
  logoAriaLabel="NTUI home"
  logoHeight="30px"
  navItems={navItems}
/>`;

  const maxWidthSnippet = `<Navigation
  logoSrc={logo}
  navItems={navItems}
  maxWidth="lg"
/>`;

  const handleSearchChange = (event) => {
    setSearchValue(event.target.value);
  };

  const handleSearchClear = () => {
    setSearchValue("");
    setSubmittedSearch("");
  };

  const handleSearchSubmit = (query) => {
    setSubmittedSearch(query);
    setSearchValue("");
  };

  return (
    <Box display="flex" direction="column" gap="lg" className={styles.docsPage}>
      <header className={styles.docsHeader}>
        <Typography variant="h2">Navigation</Typography>

        <Typography variant="subtitle">
          A reusable responsive navigation header containing a logo, route-aware
          navigation links and an optional search control. Navigation items and
          search behaviour are supplied by the application using the component.
        </Typography>
      </header>

      <Divider variant="light" decorative />

      <Box className={styles.docsSection}>
        <Typography variant="h4">Import</Typography>

        <Codeblock snippet={importSnippet} />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Responsive app bar with icons</Typography>

        <Typography variant="body">
          Supply a logo and an array of navigation items. Each item creates a
          React Router navigation link with an optional icon.
        </Typography>

        <Typography variant="h5">Logo</Typography>

        <Typography variant="body">
          Supply an imported image or SVG through{" "}
          <code className={styles.inlineCode}>logoSrc</code>. The logo is
          rendered through the Media component and wrapped in a React Router
          link.
        </Typography>

        <Typography variant="body">
          When the logo link has an accessible label, use an empty logo alt
          value to prevent assistive technologies from announcing the same
          information twice.
        </Typography>

        <Box className={styles.demoSurface}>
          <Navigation
            logoSrc={logo}
            logoAriaLabel="NTUI home"
            logoHeight="30px"
            navItems={navItems}
            className={styles.navigationDemo}
          />
        </Box>

        <Codeblock snippet={basicSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Active navigation</Typography>

        <Typography variant="body">
          Navigation uses React Router's{" "}
          <code className={styles.inlineCode}>NavLink</code> component to
          determine which navigation item matches the current route. The active
          item automatically receives the Navbar's active CSS class.
        </Typography>

        <Typography variant="body">
          Add <code className={styles.inlineCode}>end: true</code> to routes
          such as Home that should only be active on an exact path. Without it,
          the Docs item remains active on nested routes such as{" "}
          <code className={styles.inlineCode}>/docs/button</code>.
        </Typography>
        <Typography variant="h5">Navigation items</Typography>

        <Typography variant="body">
          Navigation links are supplied through the{" "}
          <code className={styles.inlineCode}>navItems</code> array. Each item
          can define a stable ID, label, route, icon, accessible label and exact
          route matching.
        </Typography>

        <div className={styles.tableWrapper}>
          <table className={styles.propsTable}>
            <thead>
              <tr>
                <th>Property</th>
                <th>Required</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>
                  <code>id</code>
                </td>
                <td>No</td>
                <td>
                  Stable, unique item identifier used as the React key. Defaults
                  to the destination; provide an ID when items share a
                  destination or use a destination object.
                </td>
              </tr>

              <tr>
                <td>
                  <code>label</code>
                </td>
                <td>Yes</td>
                <td>Visible navigation text displayed on desktop.</td>
              </tr>

              <tr>
                <td>
                  <code>to</code>
                </td>
                <td>Yes</td>
                <td>React Router destination for the navigation item.</td>
              </tr>

              <tr>
                <td>
                  <code>icon</code>
                </td>
                <td>No</td>
                <td>Kebab-case icon name from the Icons library.</td>
              </tr>

              <tr>
                <td>
                  <code>end</code>
                </td>
                <td>No</td>
                <td>
                  Requires an exact route match before the item is active.
                </td>
              </tr>

              <tr>
                <td>
                  <code>ariaLabel</code>
                </td>
                <td>No</td>
                <td>
                  Provides a custom accessible name. The visible label is used
                  when this property is omitted.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <Codeblock snippet={navItemsSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Responsive app bar with search</Typography>

        <Typography variant="body">
          Set <code className={styles.inlineCode}>showSearch</code> to display
          the Search component. The parent application owns the current value
          and provides the change, submit and clear functions.
        </Typography>
        <Typography variant="h5">Implementing search behaviour</Typography>

        <Typography variant="body">
          Navbar does not determine how a search should be processed. The parent
          can search documentation pages, products, users or any other data
          source and then perform the required action.
        </Typography>

        <Box className={styles.demoSurface}>
          <Navigation
            logoSrc={logo}
            logoAriaLabel="NTUI home"
            logoHeight="30px"
            navItems={navItems}
            showSearch
            searchValue={searchValue}
            searchPlaceholder="Search"
            searchAriaLabel="Search demonstration"
            onSearchChange={handleSearchChange}
            onSearchSubmit={handleSearchSubmit}
            onSearchClear={handleSearchClear}
            className={styles.navigationDemo}
          />

          {submittedSearch && (
            <Box className={styles.navigationDemoResult}>
              <Typography variant="body">
                Submitted search: {submittedSearch}
              </Typography>
            </Box>
          )}
        </Box>

        <Codeblock snippet={searchSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Codeblock snippet={logoSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Responsive behaviour</Typography>

        <Typography variant="body">
          On mobile screens, navigation labels are visually hidden and the
          navigation items display as icon-only links. Each link retains an
          accessible name through its label or ariaLabel value.
        </Typography>

        <Typography variant="body">
          The Search component collapses into a single search icon and expands
          across the navigation area when selected.
        </Typography>

        <Box className={styles.demoSurface}>
          <Typography variant="caption">
            Resize the browser window to preview the responsive navigation.
          </Typography>

          <Navigation
            logoSrc={logo}
            logoAriaLabel="NTUI home"
            logoHeight="30px"
            navItems={navItems}
            showSearch
            searchValue={searchValue}
            onSearchChange={handleSearchChange}
            onSearchSubmit={handleSearchSubmit}
            onSearchClear={handleSearchClear}
            className={styles.navigationDemo}
          />
        </Box>
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Maximum width</Typography>

        <Typography variant="body">
          Use <code className={styles.inlineCode}>maxWidth</code> to select the
          internal Container width. The navigation background remains full-width
          while its content is constrained and centred.
        </Typography>

        <Codeblock snippet={maxWidthSnippet} expandable />
      </Box>

      <Divider variant="light" decorative />

      <Box className={styles.docsSection}>
        <Typography variant="h4">Navigation API</Typography>

        <Typography variant="body">
          The reusable Navbar component accepts the following properties.
        </Typography>

        <div className={styles.tableWrapper}>
          <table className={styles.propsTable}>
            <thead>
              <tr>
                <th>Prop</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>
                  <code>logoSrc</code>
                </td>
                <td>string</td>
                <td>—</td>
                <td>
                  Imported image or SVG source displayed as the navigation logo.
                </td>
              </tr>

              <tr>
                <td>
                  <code>logoTo</code>
                </td>
                <td>string</td>
                <td>
                  <code>/</code>
                </td>
                <td>React Router destination used by the logo link.</td>
              </tr>

              <tr>
                <td>
                  <code>logoAlt</code>
                </td>
                <td>string</td>
                <td>
                  <code>""</code>
                </td>
                <td>Alternative text passed to the logo Media component.</td>
              </tr>

              <tr>
                <td>
                  <code>logoAriaLabel</code>
                </td>
                <td>string</td>
                <td>
                  <code>Home</code>
                </td>
                <td>Accessible name applied to the logo link.</td>
              </tr>

              <tr>
                <td>
                  <code>logoHeight</code>
                </td>
                <td>string | number</td>
                <td>
                  <code>30px</code>
                </td>
                <td>Controls the displayed logo height.</td>
              </tr>

              <tr>
                <td>
                  <code>navItems</code>
                </td>
                <td>array</td>
                <td>
                  <code>[]</code>
                </td>
                <td>
                  Supplies the routes, labels and icons displayed by the
                  navigation.
                </td>
              </tr>

              <tr>
                <td>
                  <code>showSearch</code>
                </td>
                <td>boolean</td>
                <td>
                  <code>false</code>
                </td>
                <td>Shows or hides the Search component.</td>
              </tr>

              <tr>
                <td>
                  <code>searchValue</code>
                </td>
                <td>string</td>
                <td>
                  <code>""</code>
                </td>
                <td>Current controlled search value.</td>
              </tr>

              <tr>
                <td>
                  <code>searchPlaceholder</code>
                </td>
                <td>string</td>
                <td>
                  <code>Search</code>
                </td>
                <td>Placeholder displayed in the Search input.</td>
              </tr>

              <tr>
                <td>
                  <code>searchAriaLabel</code>
                </td>
                <td>string</td>
                <td>
                  <code>Search</code>
                </td>
                <td>Accessible name for the Search input.</td>
              </tr>

              <tr>
                <td>
                  <code>searchDisabled</code>
                </td>
                <td>boolean</td>
                <td>
                  <code>false</code>
                </td>
                <td>Disables the Search input and its controls.</td>
              </tr>

              <tr>
                <td>
                  <code>onSearchChange</code>
                </td>
                <td>function</td>
                <td>—</td>
                <td>Runs when the Search input value changes.</td>
              </tr>

              <tr>
                <td>
                  <code>onSearchSubmit</code>
                </td>
                <td>function</td>
                <td>—</td>
                <td>Receives the submitted search string.</td>
              </tr>

              <tr>
                <td>
                  <code>onSearchClear</code>
                </td>
                <td>function</td>
                <td>—</td>
                <td>Runs when the Search clear control is selected.</td>
              </tr>

              <tr>
                <td>
                  <code>maxWidth</code>
                </td>
                <td>
                  <code>sm</code> | <code>md</code> | <code>lg</code> |{" "}
                  <code>xl</code>
                </td>
                <td>
                  <code>xl</code>
                </td>
                <td>Sets the internal Container maximum width.</td>
              </tr>

              <tr>
                <td>
                  <code>className</code>
                </td>
                <td>string</td>
                <td>
                  <code>""</code>
                </td>
                <td>Adds a custom class to the outer navigation Container.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Box>

      {/* Usage notes */}
      <Box className={styles.docsSection}>
        <Typography variant="h4">Usage notes</Typography>

        <ul className={styles.docsList}>
          <li>
            <Typography variant="body">
              Best implemented with navigation items are minimal and concise
            </Typography>
          </li>

          <li>
            <Typography variant="body">
              Provide an icon for each navigation item when labels are hidden on
              mobile.
            </Typography>
          </li>

          <li>
            <Typography variant="body">
              Keep search state and matching logic outside the generic
              Navigation component.
            </Typography>
          </li>

          <li>
            <Typography variant="body">
              Use exact route matching for Home and other routes that should not
              remain active on child paths.
            </Typography>
          </li>

          <li>
            <Typography variant="body">
              The Navigation component depends on React Router and should be
              rendered inside a Router provider.
            </Typography>
          </li>
        </ul>
      </Box>
    </Box>
  );
};

export default DocsNavigation;
