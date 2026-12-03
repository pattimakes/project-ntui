import styles from "./docs.module.css";

import { Link } from "react-router-dom";

import Box from "/src/components/Box/Box.jsx";
import Icons, { iconNames } from "/src/components/Icons/Icons.jsx";
import Typography from "/src/components/Typography/Typography.jsx";
import Codeblock from "/src/components/Codeblock/Codeblock.jsx";
import Divider from "/src/components/Divider/Divider.jsx";
import Card from "/src/components/Card/Card.jsx";

const DocsIcons = () => {
  const importSnippet = `import Icons from "@ntui/Icons";`;

  const basicSnippet = `<Icons
  name="home"
/>`;

  const sizeSnippet = `<Icons
  name="settings"
  size="sm"
/>

<Icons
  name="settings"
  size="md"
/>

<Icons
  name="settings"
  size="lg"
/>`;

  const colourSnippet = `<Icons name="check-circle" color="primary" />
<Icons name="check-circle" color="secondary" />
<Icons name="check-circle" color="accent" />
<Icons name="check-circle" color="light" />
<Icons name="check-circle" color="dark" />
<Icons name="check-circle" color="success" />
<Icons name="check-circle" color="warning" />
<Icons name="check-circle" color="danger" />`;

  const inheritSnippet = `<button className={styles.customButton}>
  <Icons
    name="plus-circle"
    color="inherit"
    decorative
  />

  Add item
</button>`;

  const decorativeSnippet = `<button aria-label="Close dialog">
  <Icons
    name="close"
    decorative
  />
</button>`;

  const accessibleSnippet = `<Icons
  name="warning-circle"
  alt="Warning"
  color="warning"
/>`;

  const librarySnippet = `import Icons, {
  iconNames,
} from "/src/components/Icons/Icons";

const IconLibrary = () => {
  return (
    <div className={styles.iconLibraryGrid}>
      {iconNames.map((iconName) => (
        <div key={iconName}>
          <Icons
            name={iconName}
            size="lg"
            decorative
          />

          <span>{iconName}</span>
        </div>
      ))}
    </div>
  );
};`;

  const customClassSnippet = `<Icons
  name="announcement"
  className={styles.customIcon}
  decorative
/>`;

  return (
    <Box display="flex" direction="column" gap="lg" className={styles.docsPage}>
      <header className={styles.docsHeader}>
        <Typography variant="h2" component="h2">
          Icons
        </Typography>

        <Typography variant="subtitle" component="p">
          Access to the complete NTUI SVG icon library through a single reusable
          component. Icons are selected using kebab-case names and support
          predefined sizes, design-system colours, decorative and accessible
          states, and custom classes.
        </Typography>

        <Typography variant="caption">
          ** Icons in this assessment are by <Link 
          to="https://app.envato.com/search?itemType=graphics&filter.portfolio=Mycogen" 
      target="_blank" 
      rel="noopener noreferrer">Myocogen</Link>
        </Typography>
      </header>

      <Divider variant="light" decorative />

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Import
        </Typography>

        <Codeblock snippet={importSnippet} />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Basic usage
        </Typography>

        <Typography variant="body" component="p">
          Use the <code className={styles.inlineCode}>name</code> prop to select
          an icon from the library. Icon names use kebab-case.
        </Typography>

        <Box className={styles.demoSurface}>
          <Icons name="home" size="md" color="primary" alt="Home" />
        </Box>

        <Codeblock snippet={basicSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Sizes
        </Typography>

        <Typography variant="body" component="p">
          The <code className={styles.inlineCode}>size</code> prop provides
          three predefined icon sizes. Icons use the medium size by default.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box display="flex" direction="row" align="center" gap="lg" wrap>
            <Box display="flex" direction="column" align="center" gap="sm">
              <Icons name="settings" size="sm" color="primary" decorative />

              <Typography variant="body" component="span">
                Small
              </Typography>
            </Box>

            <Box display="flex" direction="column" align="center" gap="sm">
              <Icons name="settings" size="md" color="primary" decorative />

              <Typography variant="body" component="span">
                Medium
              </Typography>
            </Box>

            <Box display="flex" direction="column" align="center" gap="sm">
              <Icons name="settings" size="lg" color="primary" decorative />

              <Typography variant="body" component="span">
                Large
              </Typography>
            </Box>
          </Box>
        </Box>

        <Codeblock snippet={sizeSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Colours
        </Typography>

        <Typography variant="body" component="p">
          Use the <code className={styles.inlineCode}>color</code> prop to apply
          a colour from the design system. The primary colour is used by
          default.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box display="flex" direction="row" align="center" gap="lg" wrap>
            <Box display="flex" direction="column" align="center" gap="sm">
              <Icons name="check-circle" size="lg" color="primary" decorative />

              <Typography variant="body" component="span">
                Primary
              </Typography>
            </Box>

            <Box display="flex" direction="column" align="center" gap="sm">
              <Icons
                name="check-circle"
                size="lg"
                color="secondary"
                decorative
              />

              <Typography variant="body" component="span">
                Secondary
              </Typography>
            </Box>

            <Box display="flex" direction="column" align="center" gap="sm">
              <Icons name="check-circle" size="lg" color="accent" decorative />

              <Typography variant="body" component="span">
                Accent
              </Typography>
            </Box>

            <Box display="flex" direction="column" align="center" gap="sm">
              <Icons name="check-circle" size="lg" color="light" decorative />

              <Typography variant="body" component="span">
                Light
              </Typography>
            </Box>

            <Box display="flex" direction="column" align="center" gap="sm">
              <Icons name="check-circle" size="lg" color="dark" decorative />

              <Typography variant="body" component="span">
                Dark
              </Typography>
            </Box>

            <Box display="flex" direction="column" align="center" gap="sm">
              <Icons name="close-circle" size="lg" color="danger" decorative />

              <Typography variant="body" component="span">
                Danger
              </Typography>
            </Box>
          </Box>
        </Box>

        <Codeblock snippet={colourSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Inherited colour
        </Typography>

        <Typography variant="body" component="p">
          Set <code className={styles.inlineCode}>color="inherit"</code> when
          the icon should use the text colour of its parent. This is useful
          inside buttons, navigation links and other interactive components.
        </Typography>

        <Codeblock snippet={inheritSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Decorative icons
        </Typography>

        <Typography variant="body" component="p">
          Use the <code className={styles.inlineCode}>decorative</code> prop
          when an icon appears alongside visible text or inside a control that
          already has an accessible label.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box display="flex" direction="row" align="center" gap="sm">
            <Icons name="search" size="sm" color="primary" decorative />

            <Typography variant="body" component="span">
              Search
            </Typography>
          </Box>
        </Box>

        <Codeblock snippet={decorativeSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Standalone accessible icons
        </Typography>

        <Typography variant="body" component="p">
          When an icon communicates meaning by itself, omit the decorative prop
          and provide a concise description through{" "}
          <code className={styles.inlineCode}>alt</code>.
        </Typography>

        <Box className={styles.demoSurface}>
          <Icons
            name="warning-circle"
            size="lg"
            color="warning"
            alt="Warning"
          />
        </Box>

        <Codeblock snippet={accessibleSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Customisation
        </Typography>

        <Typography variant="body" component="p">
          Use the <code className={styles.inlineCode}>className</code> prop to
          apply additional styling to an individual icon.
        </Typography>

        <Codeblock snippet={customClassSnippet} expandable />
      </Box>

      <Divider variant="light" decorative />

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Icon library
        </Typography>

        <Typography variant="body" component="p">
          The complete library is generated from the exported{" "}
          <code className={styles.inlineCode}>iconNames</code> array. Use the
          name shown beneath an icon as the component's{" "}
          <code className={styles.inlineCode}>name</code> value.
        </Typography>

        <Box display="grid" gap="sm" className={styles.iconLibraryGrid}>
          {iconNames.map((iconName) => (
            <Box
              key={iconName}
              display="flex"
              direction="column"
              align="center"
              justify="center"
              gap="sm"
              className={styles.iconLibraryItem}
            >
              <Icons name={iconName} size="lg" color="primary" decorative />

              <code className={styles.iconLibraryName} title={iconName}>
                {iconName}
              </code>
            </Box>
          ))}
        </Box>

        <Codeblock snippet={librarySnippet} expandable />
      </Box>

      <Divider variant="light" decorative />

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Icons API
        </Typography>

        <Typography variant="body" component="p">
          The Icons component accepts the following properties.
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
                  <code>name</code>
                </td>
                <td>string</td>
                <td>—</td>
                <td>
                  Selects an icon from the library using its kebab-case name.
                </td>
              </tr>

              <tr>
                <td>
                  <code>size</code>
                </td>
                <td>
                  <code>sm</code> | <code>md</code> | <code>lg</code>
                </td>
                <td>
                  <code>md</code>
                </td>
                <td>
                  Sets the predefined icon dimensions. Invalid values fall back
                  to md.
                </td>
              </tr>

              <tr>
                <td>
                  <code>color</code>
                </td>
                <td>
                  <code>primary</code> | <code>secondary</code> |{" "}
                  <code>accent</code> | <code>light</code> | <code>dark</code> |{" "}
                  <code>danger</code> | <code>inherit</code>
                </td>
                <td>
                  <code>primary</code>
                </td>
                <td>
                  Applies a design-system colour. Invalid values fall back to
                  primary.
                </td>
              </tr>

              <tr>
                <td>
                  <code>alt</code>
                </td>
                <td>string</td>
                <td>Generated label</td>
                <td>
                  Provides an accessible label for a meaningful standalone icon.
                </td>
              </tr>

              <tr>
                <td>
                  <code>decorative</code>
                </td>
                <td>boolean</td>
                <td>
                  <code>false</code>
                </td>
                <td>
                  Hides the icon from assistive technologies when it does not
                  provide additional meaning.
                </td>
              </tr>

              <tr>
                <td>
                  <code>className</code>
                </td>
                <td>string</td>
                <td>
                  <code>""</code>
                </td>
                <td>Adds a custom CSS class to the rendered SVG element.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Usage notes
        </Typography>

        <ul className={styles.docsList}>
          <li>
            <Typography variant="body" component="span">
              Use the exact kebab-case name displayed in the icon library.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Mark icons as decorative when adjacent text or a labelled parent
              control already communicates their meaning.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Give standalone meaningful icons a short and specific alt label.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Use inherit when the icon should automatically follow a button,
              link or parent component's colour.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Keep icon sizes consistent with the surrounding control or text.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Do not attach click behaviour directly to an icon. Place it inside
              an accessible Button, link or other interactive control.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              All icons currently receive the same global stroke width to
              maintain a consistent visual weight.
            </Typography>
          </li>
        </ul>
      </Box>
    </Box>
  );
};

export default DocsIcons;
