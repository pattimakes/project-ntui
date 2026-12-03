import styles from "./docs.module.css";

import Box from "/src/components/Box/Box.jsx";
import Typography from "/src/components/Typography/Typography.jsx";
import Codeblock from "/src/components/Codeblock/Codeblock.jsx";
import Divider from "/src/components/Divider/Divider.jsx";

const DocsBox = () => {
  const importSnippet = `import Box from "@ntui/Box";`;

  const basicSnippet = `<Box>
  Basic box content
</Box>`;

  const flexSnippet = `<Box
  display="flex"
  direction="row"
  gap="md"
>
  <div>Item one</div>
  <div>Item two</div>
  <div>Item three</div>
</Box>`;

  const responsiveSnippet = `<Box
  display="flex"
  direction="row"
  mobileDirection="column"
  gap="md"
>
  <div>First item</div>
  <div>Second item</div>
  <div>Third item</div>
</Box>`;

  const alignmentSnippet = `<Box
  display="flex"
  direction="row"
  align="center"
  justify="between"
  gap="sm"
>
  <div>Left</div>
  <div>Centre</div>
  <div>Right</div>
</Box>`;

  const wrapSnippet = `<Box
  display="flex"
  direction="row"
  gap="sm"
  wrap
>
  <div>Item one</div>
  <div>Item two</div>
  <div>Item three</div>
  <div>Item four</div>
</Box>`;

  const gridSnippet = `<Box
  display="grid"
  gap="md"
  className={styles.customGrid}
>
  <div>Item one</div>
  <div>Item two</div>
  <div>Item three</div>
</Box>`;

  const semanticSnippet = `<Box
  component="Box"
  className={styles.customSection}
  aria-labelledby="example-heading"
>
  <h2 id="example-heading">
    Section heading
  </h2>

  <p>Section content</p>
</Box>`;

  return (
    <Box display="flex" direction="column" gap="lg" className={styles.docsPage}>
      <Typography variant="h2" component="h2">
        Box
      </Typography>

      <Typography variant="subtitle" component="p">
        The Box component is a general-purpose content wrapper for controlling
        display, alignment, flow, wrapping and semantic HTML output in smaller
        sections of page content
      </Typography>

      <Divider variant="light" decorative />

      <Box component="Box" className={styles.docsSection}>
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
          By default, Box renders as a block-level{" "}
          <code className={styles.inlineCode}>div</code> element.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box className={styles.demoItem}>
            <Typography variant="body" component="span">
              Basic box content
            </Typography>
          </Box>
        </Box>

        <Codeblock snippet={basicSnippet} expandable defaultExpanded />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Flex layout
        </Typography>

        <Typography variant="body" component="p">
          Set <code className={styles.inlineCode}>display="flex"</code> to
          enable flex direction, alignment, justification and wrapping.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box display="flex" direction="row" gap="md">
            <div className={styles.demoItem}>Item one</div>
            <div className={styles.demoItem}>Item two</div>
            <div className={styles.demoItem}>Item three</div>
          </Box>
        </Box>

        <Codeblock snippet={flexSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Responsive direction
        </Typography>

        <Typography variant="body" component="p">
          Use <code className={styles.inlineCode}>mobileDirection</code> to
          override the flex direction at the mobile breakpoint.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box display="flex" direction="row" mobileDirection="column" gap="md">
            <div className={styles.demoItem}>First item</div>
            <div className={styles.demoItem}>Second item</div>
            <div className={styles.demoItem}>Third item</div>
          </Box>
        </Box>

        <Codeblock snippet={responsiveSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Alignment and justification
        </Typography>

        <Typography variant="body" component="p">
          The <code className={styles.inlineCode}>align</code> prop controls the
          cross axis, while <code className={styles.inlineCode}>justify</code>{" "}
          controls the main axis.
        </Typography>

        <Box className={`${styles.demoSurface} ${styles.demoSurfaceTall}`}>
          <Box
            display="flex"
            direction="row"
            align="center"
            justify="between"
            gap="sm"
            className={styles.demoFillHeight}
          >
            <div className={styles.demoItem}>Left</div>
            <div className={styles.demoItem}>Centre</div>
            <div className={styles.demoItem}>Right</div>
          </Box>
        </Box>

        <Codeblock snippet={alignmentSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Wrapping
        </Typography>

        <Typography variant="body" component="p">
          Set <code className={styles.inlineCode}>wrap</code> when flex items
          should move onto another line when space is limited.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box display="flex" direction="row" gap="sm" wrap>
            <div className={styles.demoItemWide}>Item one</div>
            <div className={styles.demoItemWide}>Item two</div>
            <div className={styles.demoItemWide}>Item three</div>
            <div className={styles.demoItemWide}>Item four</div>
          </Box>
        </Box>

        <Codeblock snippet={wrapSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Grid layout
        </Typography>

        <Typography variant="body" component="p">
          The grid display option applies{" "}
          <code className={styles.inlineCode}>display: grid</code>. Use a custom
          class to define columns or rows.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box display="grid" gap="md" className={styles.demoGrid}>
            <div className={styles.demoItem}>Item one</div>
            <div className={styles.demoItem}>Item two</div>
            <div className={styles.demoItem}>Item three</div>
          </Box>
        </Box>

        <Codeblock snippet={gridSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Semantic elements and customisation
        </Typography>

        <Typography variant="body" component="p">
          Use the <code className={styles.inlineCode}>component</code> prop to
          change the rendered HTML element. Additional classes and native HTML
          attributes are passed through to that element.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box
            component="Box"
            className={styles.demoCustomSection}
            aria-labelledby="box-example-heading"
          >
            <Typography id="box-example-heading" variant="h3" component="h3">
              Section heading
            </Typography>

            <Typography variant="body" component="p">
              This Box is rendered as a semantic Box element.
            </Typography>
          </Box>
        </Box>

        <Codeblock snippet={semanticSnippet} expandable />
      </Box>

      <Divider variant="light" decorative />

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Box API
        </Typography>

        <Typography variant="body" component="p">
          The Box component accepts the following properties:
        </Typography>

        <Box className={styles.tableWrapper}>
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
                  <code>display</code>
                </td>
                <td>
                  <code>block</code> | <code>flex</code> | <code>grid</code>
                </td>
                <td>
                  <code>block</code>
                </td>
                <td>Sets the CSS display mode.</td>
              </tr>

              <tr>
                <td>
                  <code>direction</code>
                </td>
                <td>
                  <code>row</code> | <code>column</code>
                </td>
                <td>
                  <code>row</code>
                </td>
                <td>Sets the flex direction.</td>
              </tr>

              <tr>
                <td>
                  <code>mobileDirection</code>
                </td>
                <td>
                  <code>row</code> | <code>column</code>
                </td>
                <td>—</td>
                <td>Overrides the direction at the mobile breakpoint.</td>
              </tr>

              <tr>
                <td>
                  <code>align</code>
                </td>
                <td>
                  <code>start</code> | <code>center</code> | <code>end</code> |{" "}
                  <code>stretch</code>
                </td>
                <td>
                  <code>stretch</code>
                </td>
                <td>Controls flex cross-axis alignment.</td>
              </tr>

              <tr>
                <td>
                  <code>justify</code>
                </td>
                <td>
                  <code>start</code> | <code>center</code> | <code>end</code> |{" "}
                  <code>between</code> | <code>around</code>
                </td>
                <td>
                  <code>start</code>
                </td>
                <td>Controls flex main-axis alignment.</td>
              </tr>

              <tr>
                <td>
                  <code>gap</code>
                </td>
                <td>
                  <code>none</code> | <code>xs</code> | <code>sm</code> |{" "}
                  <code>md</code> | <code>lg</code>
                </td>
                <td>
                  <code>none</code>
                </td>
                <td>Sets spacing between children.</td>
              </tr>

              <tr>
                <td>
                  <code>wrap</code>
                </td>
                <td>boolean</td>
                <td>
                  <code>false</code>
                </td>
                <td>Enables flex wrapping.</td>
              </tr>

              <tr>
                <td>
                  <code>component</code>
                </td>
                <td>HTML element or React component</td>
                <td>
                  <code>div</code>
                </td>
                <td>Changes the rendered element.</td>
              </tr>

              <tr>
                <td>
                  <code>className</code>
                </td>
                <td>string</td>
                <td>
                  <code>""</code>
                </td>
                <td>Adds a custom CSS class.</td>
              </tr>
            </tbody>
          </table>
        </Box>
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Usage notes
        </Typography>

        <ul className={styles.docsList}>
          <li>
            <Typography variant="body" component="span">
              Use Container for page width and outer gutters, and Box for
              smaller layout groups.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Direction, alignment, justification and wrapping only affect flex
              layouts.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Grid columns and rows should be configured with a custom CSS
              class.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Use the component prop to select meaningful semantic HTML where
              appropriate.
            </Typography>
          </li>
        </ul>
      </Box>
    </Box>
  );
};

export default DocsBox;
