import styles from "./docs.module.css";

import Box from "/src/components/Box/Box.jsx";
import Divider from "/src/components/Divider/Divider.jsx";
import Typography from "/src/components/Typography/Typography.jsx";
import Codeblock from "/src/components/Codeblock/Codeblock.jsx";

/* CODE EXAMPLES */

const importSnippet = `import Divider from "@ntui/Divider";`;

const basicSnippet = `<Divider />`;

const variantsSnippet = `<Divider variant="light" />

<Divider variant="dark" />`;

const decorativeSnippet = `<Divider decorative />`;

const customClassSnippet = `<Divider
  variant="dark"
  className={styles.customDivider}
/>`;

const apiRows = [
  {
    prop: "variant",
    type: '"light" | "dark"',
    defaultValue: '"light"',
    description:
      "Controls the divider colour. Invalid values fall back to light.",
  },
  {
    prop: "decorative",
    type: "boolean",
    defaultValue: "false",
    description:
      "Hides the divider from assistive technologies when it is purely decorative.",
  },
  {
    prop: "className",
    type: "string",
    defaultValue: '""',
    description: "Adds a custom class to the divider element.",
  },
];

const usageNotes = [
  "Use a divider to separate related sections of content.",
  "Use the light variant on dark backgrounds and the dark variant on light backgrounds.",
  "Set decorative when the divider does not communicate a meaningful change in content.",
  "Avoid using too many dividers where spacing alone can establish hierarchy.",
];

const DocsDivider = () => {
  return (
    <Box display="flex" direction="column" gap="lg" className={styles.docsPage}>
      <header className={styles.docsHeader}>
        <Typography variant="h2">Divider</Typography>

        <Typography variant="subtitle">
          The Divider component separates sections of content using a horizontal
          rule with light and dark visual variants.
        </Typography>
      </header>

      <Divider variant="light" decorative />

      <Box className={styles.docsSection}>
        <Typography variant="h4">Import</Typography>

        <Codeblock snippet={importSnippet} />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Basic usage</Typography>

        <Typography variant="body">
          Divider renders a semantic{" "}
          <code className={styles.inlineCode}>hr</code> element. The light
          variant is used by default.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box display="flex" direction="column" gap="md">
            <Typography variant="body">Content above the divider</Typography>

            <Divider />

            <Typography variant="body">Content below the divider</Typography>
          </Box>
        </Box>

        <Codeblock snippet={basicSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Variants</Typography>

        <Typography variant="body">
          Use the <code className={styles.inlineCode}>variant</code> prop to
          select a light or dark divider based on the surrounding background.
        </Typography>

        <Box display="flex" direction="column" gap="md">
          <Box className={styles.demoSurface}>
            <Typography variant="caption">Light divider</Typography>

            <Divider variant="light" />
          </Box>

          <Box
            className={[styles.demoSurface, styles.dividerDarkDemo]
              .filter(Boolean)
              .join(" ")}
          >
            <Typography variant="caption" color="light">
              Dark divider
            </Typography>

            <Divider variant="dark" />
          </Box>
        </Box>

        <Codeblock snippet={variantsSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Decorative divider</Typography>

        <Typography variant="body">
          Set <code className={styles.inlineCode}>decorative</code> when the
          divider is used only as a visual separator. This applies{" "}
          <code className={styles.inlineCode}>aria-hidden="true"</code> to the
          horizontal rule.
        </Typography>

        <Box className={styles.demoSurface}>
          <Divider decorative />
        </Box>

        <Codeblock snippet={decorativeSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Custom styling</Typography>

        <Typography variant="body">
          Use <code className={styles.inlineCode}>className</code> to apply
          additional spacing or styling without changing the Divider component.
        </Typography>

        <Box className={styles.demoSurface}>
          <Divider variant="dark" className={styles.customDivider} />
        </Box>

        <Codeblock snippet={customClassSnippet} expandable />
      </Box>

      <Divider variant="light" decorative />

      <Box className={styles.docsSection}>
        <Typography variant="h4">Divider API</Typography>

        <Typography variant="body">
          The Divider component accepts the following properties.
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
              {apiRows.map((row) => (
                <tr key={row.prop}>
                  <td>
                    <code>{row.prop}</code>
                  </td>

                  <td>
                    <code>{row.type}</code>
                  </td>

                  <td>
                    <code>{row.defaultValue}</code>
                  </td>

                  <td>{row.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Usage notes</Typography>

        <ul className={styles.docsList}>
          {usageNotes.map((note) => (
            <li key={note}>
              <Typography variant="body">{note}</Typography>
            </li>
          ))}
        </ul>
      </Box>
    </Box>
  );
};

export default DocsDivider;
