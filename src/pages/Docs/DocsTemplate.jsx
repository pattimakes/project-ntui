import styles from "./docs.module.css";

import Box from "/src/components/Box/Box.jsx";
import Container from "/src/components/Container/Container.jsx";
import Typography from "/src/components/Typography/Typography.jsx";
import Codeblock from "/src/components/Codeblock/Codeblock.jsx";
import Divider from "/src/components/Divider/Divider.jsx";

const DocsTemplate = () => {
  const importSnippet = `import Container from "/src/components/Container/Container";`;

  const basicSnippet = `<Container>
  <h1>Page heading</h1>
  <p>Page content</p>
</Container>`;

  const widthSnippet = `<Container maxWidth="sm">
  Small container
</Container>

<Container maxWidth="md">
  Medium container
</Container>

<Container maxWidth="lg">
  Large container
</Container>

<Container maxWidth="xl">
  Extra-large container
</Container>`;

  const fluidSnippet = `<Container fluid>
  This container fills the available width.
</Container>`;

  const semanticSnippet = `<Container
  component="main"
  maxWidth="lg"
>
  <h1>Page heading</h1>
  <p>Main page content</p>
</Container>`;

  const customClassSnippet = `<Container
  maxWidth="md"
  className={styles.customContainer}
>
  Custom container content
</Container>`;

  return (
    <Box display="flex" direction="column" gap="lg" className={styles.docsPage}>
      {/* Page introduction */}
      <header className={styles.docsHeader}>
        <Typography variant="h2" component="h2">
          Heading
        </Typography>

        <Typography variant="subtitle" component="p">
          The Container component provides a consistent page-width wrapper for
          centring content and applying responsive horizontal padding. It
          supports predefined maximum widths, fluid layouts, semantic HTML
          elements and custom styling.
        </Typography>
      </header>

      <Divider variant="light" decorative />

      {/* Import */}
      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Import
        </Typography>

        <Codeblock snippet={importSnippet} />
      </Box>

      {/* Basic usage */}
      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Basic usage
        </Typography>

        <Typography variant="body" component="p">
          By default, Container renders as a{" "}
          <code className={styles.inlineCode}>div</code> with a maximum width of{" "}
          <code className={styles.inlineCode}>lg</code>.
        </Typography>

        <div className={styles.demoSurface}>
          <Container>
            <div className={styles.demoItem}>
              <Typography variant="body" component="span">
                Default large container
              </Typography>
            </div>
          </Container>
        </div>

        <Codeblock snippet={basicSnippet} expandable />
      </Box>

      {/* Maximum widths */}
      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Maximum widths
        </Typography>

        <Typography variant="body" component="p">
          Use the <code className={styles.inlineCode}>maxWidth</code> prop to
          control how wide the Container can grow. Each Container remains
          centred within its parent.
        </Typography>

        <Box display="flex" direction="column" gap="sm">
          <Box className={styles.demoSurface}>
            <Container maxWidth="sm">
              <div className={styles.demoItem}>
                <Typography variant="body" component="span">
                  Small — sm
                </Typography>
              </div>
            </Container>
          </Box>

          <Box className={styles.demoSurface}>
            <Container maxWidth="md">
              <div className={styles.demoItem}>
                <Typography variant="body" component="span">
                  Medium — md
                </Typography>
              </div>
            </Container>
          </Box>

          <Box className={styles.demoSurface}>
            <Container maxWidth="lg">
              <div className={styles.demoItem}>
                <Typography variant="body" component="span">
                  Large — lg
                </Typography>
              </div>
            </Container>
          </Box>

          <Box className={styles.demoSurface}>
            <Container maxWidth="xl">
              <div className={styles.demoItem}>
                <Typography variant="body" component="span">
                  Extra large — xl
                </Typography>
              </div>
            </Container>
          </Box>
        </Box>

        <Codeblock snippet={widthSnippet} expandable />
      </Box>

      {/* Fluid layout */}
      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Fluid layout
        </Typography>

        <Typography variant="body" component="p">
          Set <code className={styles.inlineCode}>fluid</code> to remove the
          maximum width. The Container fills its parent while retaining its
          responsive horizontal padding.
        </Typography>

        <div className={styles.demoSurface}>
          <Container fluid>
            <div className={styles.demoItem}>
              <Typography variant="body" component="span">
                Fluid container
              </Typography>
            </div>
          </Container>
        </div>

        <Codeblock snippet={fluidSnippet} expandable />
      </Box>

      {/* Responsive gutters */}
      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Responsive gutters
        </Typography>

        <Typography variant="body" component="p">
          Container applies responsive horizontal padding to prevent content
          from touching the edges of the viewport. The current spacing increases
          at the 600px and 900px breakpoints.
        </Typography>

        <div className={styles.demoSurface}>
          <Container fluid>
            <Box
              display="flex"
              direction="row"
              mobileDirection="column"
              gap="sm"
            >
              <div className={styles.demoItem}>Responsive padding</div>
              <div className={styles.demoItem}>Resize the viewport</div>
            </Box>
          </Container>
        </div>
      </Box>

      {/* Semantic elements */}
      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Semantic elements
        </Typography>

        <Typography variant="body" component="p">
          Use the <code className={styles.inlineCode}>component</code> prop to
          change the HTML element rendered by Container. This is useful when the
          Container represents a main content area, section, header, footer or
          navigation region.
        </Typography>

        <div className={styles.demoSurface}>
          <Container
            component="section"
            maxWidth="md"
            aria-labelledby="container-section-heading"
          >
            <div className={styles.demoCustomSection}>
              <Typography
                id="container-section-heading"
                variant="h3"
                component="h3"
              >
                Semantic section
              </Typography>

              <Typography variant="body" component="p">
                This Container is rendered as a section element.
              </Typography>
            </div>
          </Container>
        </div>

        <Codeblock snippet={semanticSnippet} expandable />
      </Box>

      {/* Custom styling */}
      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Customisation
        </Typography>

        <Typography variant="body" component="p">
          Use the <code className={styles.inlineCode}>className</code> prop to
          add page-specific styling. Additional native HTML properties are
          passed directly to the rendered element.
        </Typography>

        <div className={styles.demoSurface}>
          <Container
            maxWidth="md"
            className={styles.demoCustomSection}
            aria-label="Custom container example"
          >
            <Typography variant="body" component="p">
              This Container uses a custom documentation class and an accessible
              label.
            </Typography>
          </Container>
        </div>

        <Codeblock snippet={customClassSnippet} expandable />
      </Box>

      <Divider variant="light" decorative />

      {/* API */}
      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Container API
        </Typography>

        <Typography variant="body" component="p">
          The Container component accepts the following properties.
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
                  <code>maxWidth</code>
                </td>
                <td>
                  <code>sm</code> | <code>md</code> | <code>lg</code> |{" "}
                  <code>xl</code>
                </td>
                <td>
                  <code>lg</code>
                </td>
                <td>
                  Sets the maximum width of the Container. Invalid values fall
                  back to <code>lg</code>.
                </td>
              </tr>

              <tr>
                <td>
                  <code>fluid</code>
                </td>
                <td>boolean</td>
                <td>
                  <code>false</code>
                </td>
                <td>
                  Removes the maximum width and allows the Container to fill the
                  available width.
                </td>
              </tr>

              <tr>
                <td>
                  <code>component</code>
                </td>
                <td>HTML element or React component</td>
                <td>
                  <code>div</code>
                </td>
                <td>Changes the element rendered by Container.</td>
              </tr>

              <tr>
                <td>
                  <code>className</code>
                </td>
                <td>string</td>
                <td>
                  <code>""</code>
                </td>
                <td>Adds a custom CSS class to the Container.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Box>

      {/* Usage notes */}
      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Usage notes
        </Typography>

        <ul className={styles.docsList}>
          <li>
            <Typography variant="body" component="span">
              Use Container for overall page width, centring and responsive
              horizontal gutters.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Use Box inside Container to control flex, grid, alignment and
              spacing between smaller layout elements.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Use fluid layouts for full-width sections, navigation bars and
              documentation shells.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Select an appropriate semantic element with the component prop
              when the Container represents a meaningful page region.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Avoid nesting multiple constrained Containers unless each one
              represents a deliberately narrower content region.
            </Typography>
          </li>
        </ul>
      </Box>
    </Box>
  );
};

export default DocsTemplate;
