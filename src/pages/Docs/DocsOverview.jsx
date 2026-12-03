import styles from "./docs.module.css";

import { motion, useReducedMotion } from "motion/react";

import Box from "/src/components/Box/Box.jsx";
import Link from "/src/components/Link/Link.jsx";
import Typography from "/src/components/Typography/Typography.jsx";
import Codeblock from "/src/components/Codeblock/Codeblock.jsx";
import Divider from "/src/components/Divider/Divider.jsx";
import Media from "/src/components/Media/Media.jsx";

import thereNear from "/src/images/albums/therenear.jpg";

/* CODE EXAMPLES */

const importSnippet = `import Box from "@ntui/Box";
import Button from "@ntui/Button";
import Typography from "@ntui/Typography";`;

const basicSnippet = `<Box
  display="flex"
  direction="column"
  gap="md"
>
  <Typography variant="h3">
    Welcome
  </Typography>

  <Typography variant="body">
    Build interfaces by composing small,
    reusable components.
  </Typography>

  <Button variant="primary">
    Get started
  </Button>
</Box>`;

const pageSnippet = `import Container from "@ntui/Container";
import Box from "@ntui/Box";
import Typography from "@ntui/Typography";

const ExamplePage = () => {
  return (
    <Container maxWidth="lg">
      <Box
        display="flex"
        direction="column"
        gap="lg"
      >
        <Typography variant="h1">
          Page title
        </Typography>

        <Typography variant="body">
          Page content
        </Typography>
      </Box>
    </Container>
  );
};

export default ExamplePage;`;

const componentGroups = [
  {
    title: "Layout",
    description:
      "Structure pages, control spacing and separate sections of content.",
    components: [
      { label: "Box", path: "box" },
      { label: "Container", path: "container" },
      { label: "Divider", path: "divider" },
    ],
  },
  {
    title: "Actions and forms",
    description: "Collect user input and provide clear interactive controls.",
    components: [
      { label: "Button", path: "button" },
      { label: "Input", path: "input" },
      { label: "Select", path: "select" },
    ],
  },
  {
    title: "Content",
    description: "Present text, imagery and grouped information consistently.",
    components: [
      { label: "Card", path: "card" },
      { label: "Media", path: "media" },
      { label: "Typography", path: "typography" },
    ],
  },
  {
    title: "Navigation and interface",
    description:
      "Help users move through the application and understand available actions.",
    components: [
      { label: "Navigation", path: "navigation" },
      { label: "Icons", path: "icons" },
    ],
  },
];

/* DESIGN PRINCIPLES */

const designPrinciples = [
  {
    title: "Composable",
    description:
      "Components are designed to work together without controlling the structure of the entire page.",
  },
  {
    title: "Consistent",
    description:
      "Shared design tokens maintain consistent spacing, sizing, colour and interaction states.",
  },
  {
    title: "Accessible",
    description:
      "Semantic HTML, visible labels and keyboard-friendly controls are used wherever possible.",
  },
  {
    title: "Responsive",
    description:
      "Components adapt to different screen sizes while retaining their intended behaviour.",
  },
];

const DocsOverview = () => {

  const shouldReduceMotion = useReducedMotion();

  return (
    <Box display="flex" direction="column" gap="lg" className={styles.docsPage}>
      <header className={styles.docsHeader}>
      <motion.div  className={styles.ntuiHeader}
              style={{
                y: shouldReduceMotion ? 0 : 0,
              }}
            >
              <motion.div
                initial={{
                  y: 20,
                  opacity: 0,
                  scale: 0.95,
                }}
                animate={{
                  y: 0,
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  duration: 1.2,
                  type: "tween",
                  ease: "linear",
                }}
              >
              <Typography variant="h1" color="light">near there ui</Typography>
              </motion.div>
            </motion.div>

        <Typography variant="h2">Getting started</Typography>

        <Typography variant="subtitle">
          This component library provides reusable layout, content, form and
          navigation components for building consistent React interfaces.
        </Typography>
      </header>

      <Divider variant="light" decorative />

      <Box className={styles.docsSection}>
        <Typography variant="h4">About the library</Typography>

        <Typography variant="body">
          Components are intentionally focused and can be combined to create
          more complex interfaces. Application-specific data, routing and
          business logic should generally remain outside the reusable
          components.
        </Typography>

        <Typography variant="body">
          Each documentation page includes examples, supported properties and
          usage guidance for the selected component.
        </Typography>
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Importing components</Typography>

        <Typography variant="body">
          Import each component directly from its component folder.
        </Typography>

        <Codeblock snippet={importSnippet} />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Building components</Typography>

        <Typography variant="body">
          Use layout components such as{" "}
          <code className={styles.inlineCode}>Box</code> to arrange content,
          then add specialised components inside the layout.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box display="flex" direction="column" gap="md">
            <Typography variant="h3">Welcome</Typography>

            <Typography variant="body">
              Build interfaces by composing small, reusable components.
            </Typography>
          </Box>
        </Box>

        <Codeblock snippet={basicSnippet} expandable defaultExpanded />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Creating a page</Typography>

        <Typography variant="body">
          A typical page uses{" "}
          <code className={styles.inlineCode}>Container</code> to control the
          content width and <code className={styles.inlineCode}>Box</code> to
          manage its internal layout and spacing.
        </Typography>

        <Codeblock snippet={pageSnippet} expandable defaultExpanded />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Design principles</Typography>

        <Box display="grid" gap="md" className={styles.overviewGrid}>
          {designPrinciples.map((principle) => (
            <Box
              key={principle.title}
              display="flex"
              direction="column"
              gap="xs"
              className={styles.overviewGroup}
            >
              <Typography variant="h5">{principle.title}</Typography>

              <Typography variant="body">{principle.description}</Typography>
            </Box>
          ))}
        </Box>
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Development guidelines</Typography>

        <ul className={styles.docsList}>
          <li>
            <Typography variant="body">
              Use existing components before creating a new component with
              overlapping behaviour.
            </Typography>
          </li>

          <li>
            <Typography variant="body">
              Use shared CSS variables for colours, spacing, dimensions and
              transitions.
            </Typography>
          </li>

          <li>
            <Typography variant="body">
              Prefer semantic HTML and provide accessible labels for interactive
              controls.
            </Typography>
          </li>
        </ul>
      </Box>
    </Box>
  );
};

export default DocsOverview;
