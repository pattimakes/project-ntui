import styles from "./docs.module.css";

import Box from "/src/components/Box/Box.jsx";
import Card from "/src/components/Card/Card.jsx";
import Typography from "/src/components/Typography/Typography.jsx";
import Codeblock from "/src/components/Codeblock/Codeblock.jsx";
import Divider from "/src/components/Divider/Divider.jsx";

import exampleImage from "/src/images/example-img.png";


const importSnippet = `import Card from "/src/components/Card/Card.jsx";`;

const textSnippet = `<Card
  heading="Simple card"
  subheading="Text variant"
  content="Use a text card to present concise information without additional visual content."
/>`;

const imageSnippet = `<Card
  variant="image"
  image={exampleImage}
  heading="Image card"
  subheading="Background image"
  content="The image fills the card background while the content is positioned over it."
/>`;

const iconSnippet = `<Card
  variant="icon"
  icon="settings"
  heading="Settings"
  subheading="Icon variant"
  content="Use icon cards for features, categories or services."
/>`;

const actionsSnippet = `<Card
  heading="Card with actions"
  subheading="Multiple actions"
  content="Actions are supplied as an array and rendered using the Button component."
  actions={[
    {
      label: "Continue",
      variant: "primary",
      onClick: handleContinue,
    },
    {
      label: "Cancel",
      variant: "outlined",
      onClick: handleCancel,
    },
  ]}
/>`;

const imageActionsSnippet = `<Card
  variant="image"
  image={exampleImage}
  heading="Featured release"
  subheading="August 28"
  content="Image cards can also contain one or more actions."
  actions={[
    {
      label: "Explore",
      variant: "primary",
      onClick: handleExplore,
    },
    {
      label: "More",
      variant: "outlined",
      onClick: handleMore,
    },
  ]}
/>`;


const apiRows = [
  {
    prop: "variant",
    type: '"text" | "image" | "icon"',
    defaultValue: '"text"',
    description:
      "Controls the card layout. Invalid values fall back to text.",
  },
  {
    prop: "heading",
    type: "React node",
    defaultValue: "—",
    description: "Displays the primary card heading.",
  },
  {
    prop: "subheading",
    type: "React node",
    defaultValue: "—",
    description: "Displays supporting text beneath the heading.",
  },
  {
    prop: "content",
    type: "string | React node",
    defaultValue: "—",
    description:
      "Displays the main card content. Strings are rendered using Typography.",
  },
  {
    prop: "image",
    type: "string",
    defaultValue: "—",
    description:
      "Sets the background image when the image variant is selected.",
  },
  {
    prop: "icon",
    type: "string",
    defaultValue: "—",
    description:
      "Displays an icon from the icon library when the icon variant is selected.",
  },
  {
    prop: "actions",
    type: "array",
    defaultValue: "[]",
    description:
      "Supplies one or more Button actions displayed at the bottom of the card.",
  },
  {
    prop: "className",
    type: "string",
    defaultValue: '""',
    description: "Adds a custom class to the outer card element.",
  },
];


const actionRows = [
  {
    prop: "label",
    type: "React node",
    defaultValue: "—",
    description: "Content displayed inside the action Button.",
  },
  {
    prop: "variant",
    type: "string",
    defaultValue: '"primary"',
    description: "Sets the Button variant for the action.",
  },
  {
    prop: "onClick",
    type: "function",
    defaultValue: "—",
    description: "Runs when the action is selected.",
  },
  {
    prop: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the action Button.",
  },
];


const usageNotes = [
  "Use the text variant when the card does not require a strong visual identifier.",
  "Use the image variant when an image is an important part of the card presentation.",
  "Use the icon variant for features, categories or short groups of related information.",
  "Keep headings and card content concise so cards remain easy to scan.",
  "Use actions only when the card requires a clear user interaction.",
  "Avoid placing essential information only within a decorative background image.",
];

const DocsCard = () => {
  const handleAction = (action) => {
    console.log(`${action} selected`);
  };

  return (
    <Box
      display="flex"
      direction="column"
      gap="lg"
      className={styles.docsPage}
    >

      <header className={styles.docsHeader}>
        <Typography variant="h2">
          Card
        </Typography>

        <Typography variant="subtitle">
          The Card component groups related content into a reusable container
          with text, image and icon variants and optional actions.
        </Typography>
      </header>

      <Divider variant="light" decorative />

      <Box className={styles.docsSection}>
        <Typography variant="h4">
          Import
        </Typography>

        <Codeblock snippet={importSnippet} />
      </Box>


      <Box className={styles.docsSection}>
        <Typography variant="h4">
          Text card
        </Typography>

        <Typography variant="body">
          The <code className={styles.inlineCode}>text</code> variant is the
          default and provides a simple container for headings and content.
        </Typography>

        <Box className={styles.demoSurface}>
          <Card
            heading="Simple card"
            subheading="Text variant"
            content="Use a text card to present concise information without additional visual content."
          />
        </Box>

        <Codeblock
          snippet={textSnippet}
          expandable
        />
      </Box>


      <Box className={styles.docsSection}>
        <Typography variant="h4">
          Image card
        </Typography>

        <Typography variant="body">
          The <code className={styles.inlineCode}>image</code> variant uses the
          supplied image as the background of the entire card. Card content is
          displayed over the image using the light Typography colour.
        </Typography>

        <Box className={styles.demoSurface}>
          <Card
            variant="image"
            image={exampleImage}
            heading="Image card"
            subheading="Background image"
            content="The image fills the card background while the content is positioned over it."
          />
        </Box>

        <Codeblock
          snippet={imageSnippet}
          expandable
        />
      </Box>


      <Box className={styles.docsSection}>
        <Typography variant="h4">
          Icon card
        </Typography>

        <Typography variant="body">
          The <code className={styles.inlineCode}>icon</code> variant displays
          an icon from the shared Icons library above the card content.
        </Typography>

        <Box className={styles.demoSurface}>
          <Card
            variant="icon"
            icon="settings"
            heading="Settings"
            subheading="Icon variant"
            content="Use icon cards for features, categories or services."
          />
        </Box>

        <Codeblock
          snippet={iconSnippet}
          expandable
        />
      </Box>


      <Box className={styles.docsSection}>
        <Typography variant="h4">
          Actions
        </Typography>

        <Typography variant="body">
          Supply an <code className={styles.inlineCode}>actions</code> array to
          display one or more Button components at the bottom of the card.
        </Typography>

        <Box className={styles.demoSurface}>
          <Card
            heading="Card with actions"
            subheading="Multiple actions"
            content="Actions are supplied as an array and rendered using the Button component."
            actions={[
              {
                label: "Continue",
                variant: "primary",
                onClick: () => handleAction("Continue"),
              },
              {
                label: "Cancel",
                variant: "outlined",
                onClick: () => handleAction("Cancel"),
              },
            ]}
          />
        </Box>

        <Codeblock
          snippet={actionsSnippet}
          expandable
        />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">
          Image card with actions
        </Typography>

        <Typography variant="body">
          Image cards support the same action API as the other variants. The
          actions remain grouped with the card content over the background
          image.
        </Typography>

        <Box className={styles.demoSurface}>
          <Card
            variant="image"
            image={exampleImage}
            heading="Featured release"
            subheading="August 28"
            content="Image cards can also contain one or more actions."
            actions={[
              {
                label: "Explore",
                variant: "primary",
                onClick: () => handleAction("Explore"),
              },
              {
                label: "More",
                variant: "outlined",
                onClick: () => handleAction("More"),
              },
            ]}
          />
        </Box>

        <Codeblock
          snippet={imageActionsSnippet}
          expandable
        />
      </Box>

      <Divider variant="light" decorative />


      <Box className={styles.docsSection}>
        <Typography variant="h4">
          Card API
        </Typography>

        <Typography variant="body">
          The Card component accepts the following properties.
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
                    {row.defaultValue === "—" ? (
                      "—"
                    ) : (
                      <code>{row.defaultValue}</code>
                    )}
                  </td>

                  <td>{row.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">
          Action API
        </Typography>

        <Typography variant="body">
          Each object supplied to the{" "}
          <code className={styles.inlineCode}>actions</code> array accepts the
          following properties.
        </Typography>

        <div className={styles.tableWrapper}>
          <table className={styles.propsTable}>
            <thead>
              <tr>
                <th>Property</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>

            <tbody>
              {actionRows.map((row) => (
                <tr key={row.prop}>
                  <td>
                    <code>{row.prop}</code>
                  </td>

                  <td>
                    <code>{row.type}</code>
                  </td>

                  <td>
                    {row.defaultValue === "—" ? (
                      "—"
                    ) : (
                      <code>{row.defaultValue}</code>
                    )}
                  </td>

                  <td>{row.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">
          Usage notes
        </Typography>

        <ul className={styles.docsList}>
          {usageNotes.map((note) => (
            <li key={note}>
              <Typography variant="body">
                {note}
              </Typography>
            </li>
          ))}
        </ul>
      </Box>
    </Box>
  );
};

export default DocsCard;
