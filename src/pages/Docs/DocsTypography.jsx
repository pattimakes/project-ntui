import styles from "./docs.module.css";

import Box from "/src/components/Box/Box.jsx";
import Typography from "/src/components/Typography/Typography.jsx";
import Codeblock from "/src/components/Codeblock/Codeblock.jsx";
import Divider from "/src/components/Divider/Divider.jsx";

const DocsTypography = () => {
  const importSnippet = `import Typography from "@ntuiTypography";`;

  const basicSnippet = `<Typography variant="body">
  This is body text.
</Typography>`;

  const headingSnippet = `<Typography variant="h1">
  Heading one
</Typography>

<Typography variant="h2">
  Heading two
</Typography>

<Typography variant="h3">
  Heading three
</Typography>

<Typography variant="h4">
  Heading four
</Typography>

<Typography variant="h5">
  Heading five
</Typography>

<Typography variant="h6">
  Heading six
</Typography>`;

  const supportingSnippet = `<Typography variant="subtitle">
  Subtitle text
</Typography>

<Typography variant="body">
  Body text
</Typography>

<Typography variant="caption">
  Caption text
</Typography>

<Typography variant="p">
  Paragraph text
</Typography>`;

  const colourSnippet = `<Typography
  variant="body"
  color="primary"
>
  Primary
</Typography>

<Typography
  variant="body"
  color="secondary"
>
  Secondary
</Typography>

<Typography
  variant="body"
  color="accent"
>
  Accent
</Typography>

<Typography
  variant="body"
  color="light"
>
  Light
</Typography>

<Typography
  variant="body"
  color="success"
>
  Success
</Typography>


<Typography
  variant="body"
  color="error"
>
  Error
</Typography>`;

  const fallbackSnippet = `<Typography>
  This renders as a paragraph using variant_p.
</Typography>

<Typography variant="unsupported">
  This also falls back to a paragraph.
</Typography>`;

  const semanticSnippet = `const variantMapping = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  subtitle: "h6",
  body: "p",
  caption: "p",
  p: "p",
};`;

  const headingVariants = [
    { variant: "h1", label: "Heading one" },
    { variant: "h2", label: "Heading two" },
    { variant: "h3", label: "Heading three" },
    { variant: "h4", label: "Heading four" },
    { variant: "h5", label: "Heading five" },
    { variant: "h6", label: "Heading six" },
  ];

  const supportingVariants = [
    {
      variant: "subtitle",
      label: "Subtitle",
      example: "Supporting subtitle text",
    },
    {
      variant: "body",
      label: "Body",
      example:
        "Body text is used for the main written content throughout an interface.",
    },
    {
      variant: "caption",
      label: "Caption",
      example: "Caption or supporting information",
    },
    {
      variant: "p",
      label: "Paragraph",
      example: "A standard paragraph of text.",
    },
  ];

  const colourExamples = [
    "primary",
    "secondary",
    "accent",
    "light",
    "success",
    "error",
  ];

  const variantMappingRows = [
    { variant: "h1", element: "h1" },
    { variant: "h2", element: "h2" },
    { variant: "h3", element: "h3" },
    { variant: "h4", element: "h4" },
    { variant: "h5", element: "h5" },
    { variant: "h6", element: "h6" },
    { variant: "subtitle", element: "h6" },
    { variant: "body", element: "p" },
    { variant: "caption", element: "p" },
    { variant: "p", element: "p" },
  ];

  return (
    <Box display="flex" direction="column" gap="lg" className={styles.docsPage}>
      <header className={styles.docsHeader}>
        <Typography variant="h2">Typography</Typography>

        <Typography variant="subtitle">
          A consistent system for displaying headings, subtitles, body copy,
          captions and paragraph text. The selected variant controls both the
          rendered HTML element and the CSS class applied to it.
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
          Use the <code className={styles.inlineCode}>variant</code> prop to
          select the appropriate text style and semantic HTML element.
        </Typography>

        <Box className={styles.demoSurface}>
          <Typography variant="body">This is body text.</Typography>
        </Box>

        <Codeblock snippet={basicSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Heading scale</Typography>

        <Typography variant="body">
          Heading variants provide a hierarchy ranging from{" "}
          <code className={styles.inlineCode}>h1</code> through to{" "}
          <code className={styles.inlineCode}>h6</code>. Choose the heading
          level based on the structure of the page, rather than its visual size
          alone.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box display="flex" direction="column" gap="md">
            {headingVariants.map((item) => (
              <Box
                key={item.variant}
                display="flex"
                direction="column"
                gap="xs"
              >
                <code className={styles.inlineCode}>{item.variant}</code>

                <Typography variant={item.variant}>{item.label}</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Codeblock snippet={headingSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Supporting text variants</Typography>

        <Typography variant="body">
          Use subtitle, body, caption and paragraph variants for supporting
          interface copy and longer written content.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box display="flex" direction="column" gap="md">
            {supportingVariants.map((item) => (
              <Box
                key={item.variant}
                display="flex"
                direction="column"
                gap="xs"
              >
                <code className={styles.inlineCode}>{item.label}</code>

                <Typography variant={item.variant}>{item.example}</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Codeblock snippet={supportingSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Colours</Typography>

        <Typography variant="body">
          Use the <code className={styles.inlineCode}>color</code> prop to apply
          a colour class from the typography stylesheet. When no colour is
          provided, the component uses{" "}
          <code className={styles.inlineCode}>primary</code>.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box display="flex" direction="row" gap="md" wrap>
            {colourExamples.map((colour) => (
              <Box key={colour} className={styles.demoItem}>
                <Typography variant="body" color={colour}>
                  {colour}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Codeblock snippet={colourSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Semantic mapping</Typography>

        <Typography variant="body">
          Each variant maps to a specific native HTML element. This preserves
          semantic document structure while allowing each element to use a
          consistent design-system style.
        </Typography>

        <div className={styles.tableWrapper}>
          <table className={styles.propsTable}>
            <thead>
              <tr>
                <th>Variant</th>
                <th>Rendered element</th>
                <th>Generated CSS class</th>
              </tr>
            </thead>

            <tbody>
              {variantMappingRows.map((item) => (
                <tr key={item.variant}>
                  <td>
                    <code>{item.variant}</code>
                  </td>

                  <td>
                    <code>{`<${item.element}>`}</code>
                  </td>

                  <td>
                    <code>{`variant_${item.variant}`}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Codeblock snippet={semanticSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Fallback behaviour</Typography>

        <Typography variant="body">
          When the variant is omitted or does not match the supported mapping,
          Typography renders a <code className={styles.inlineCode}>p</code>{" "}
          element and applies the{" "}
          <code className={styles.inlineCode}>variant_p</code> class.
        </Typography>

        <Box className={styles.demoSurface}>
          <Typography>
            This example uses the fallback paragraph variant.
          </Typography>
        </Box>

        <Codeblock snippet={fallbackSnippet} expandable />
      </Box>

      <Divider variant="light" decorative />

      <Box className={styles.docsSection}>
        <Typography variant="h4">Typography API</Typography>

        <Typography variant="body">
          The Typography component accepts the following properties.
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
                  <code>variant</code>
                </td>

                <td>
                  <code>h1</code> | <code>h2</code> | <code>h3</code> |{" "}
                  <code>h4</code> | <code>h5</code> | <code>h6</code> |{" "}
                  <code>subtitle</code> | <code>body</code> |{" "}
                  <code>caption</code> | <code>p</code>
                </td>

                <td>
                  <code>p</code> fallback
                </td>

                <td>
                  Controls the rendered HTML element and typography style.
                  Unsupported values fall back to a paragraph.
                </td>
              </tr>

              <tr>
                <td>
                  <code>color</code>
                </td>

                <td>
                  <code>primary</code> | <code>secondary</code> |{" "}
                  <code>accent</code> | <code>light</code> |{" "}
                  <code>success</code> | <code>error</code> |{" "}
                </td>

                <td>
                  <code>primary</code>
                </td>

                <td>
                  Applies the matching <code>color_[value]</code> class from the
                  typography stylesheet.
                </td>
              </tr>

              <tr>
                <td>
                  <code>id</code>
                </td>

                <td>string</td>

                <td>—</td>

                <td>
                  Sets the HTML element ID for anchors and accessible labels
                  such as <code>aria-labelledby</code>.
                </td>
              </tr>

              <tr>
                <td>
                  <code>children</code>
                </td>

                <td>React node</td>

                <td>—</td>

                <td>
                  Content displayed inside the generated typography element.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Usage notes</Typography>

        <ul className={styles.docsList}>
          <li>
            <Typography variant="body">
              Use a single h1 heading to identify the main subject of a page.
            </Typography>
          </li>

          <li>
            <Typography variant="body">
              Follow heading levels in a logical order and avoid selecting a
              heading solely because of its visual size.
            </Typography>
          </li>

          <li>
            <Typography variant="body">
              Use body text for most written content and caption text for short
              supporting information.
            </Typography>
          </li>

          <li>
            <Typography variant="body">
              Ensure that custom colour values have a corresponding{" "}
              <code className={styles.inlineCode}>color_[value]</code> class in
              the Typography stylesheet.
            </Typography>
          </li>

          <li>
            <Typography variant="body">
              Maintain sufficient colour contrast between text and its
              background.
            </Typography>
          </li>

          <li>
            <Typography variant="body">
              The Typography component automatically inserts a{" "}
              <code className={styles.inlineCode}>&lt;br /&gt;</code> after its
              children
            </Typography>
          </li>
        </ul>
      </Box>
    </Box>
  );
};

export default DocsTypography;
