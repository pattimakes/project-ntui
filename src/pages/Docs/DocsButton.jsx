import styles from "./docs.module.css";

import Box from "/src/components/Box/Box.jsx";
import Button from "/src/components/Button/Button.jsx";
import Typography from "/src/components/Typography/Typography.jsx";
import Codeblock from "/src/components/Codeblock/Codeblock.jsx";
import Divider from "/src/components/Divider/Divider.jsx";

const DocsButton = () => {
  const importSnippet = `import Button from "@ntui/Button";`;

  const basicSnippet = `<Button>
  Continue
</Button>`;

  const variantsSnippet = `<Button variant="primary">
  Primary
</Button>

<Button variant="secondary">
  Secondary
</Button>

<Button variant="outlined">
  Outlined
</Button>

<Button variant="alert">
  Alert
</Button>`;

  const sizesSnippet = `<Button size="sm">
  Small
</Button>

<Button size="md">
  Medium
</Button>

<Button size="lg">
  Large
</Button>`;

  const iconsSnippet = `<Button icon="plus-circle">
  Add item
</Button>

<Button
  icon="search"
  variant="secondary"
>
  Search
</Button>

<Button
  icon="warning-circle"
  variant="alert"
>
  Remove item
</Button>`;

  const iconPositionSnippet = `<Button
  icon="plus-circle"
  iconPosition="left"
>
  Add item
</Button>

<Button
  icon="search"
  iconPosition="right"
>
  Search
</Button>`;

  const iconOnlySnippet = `<Button
  icon="search"
  iconOnly
  aria-label="Search"
/>

<Button
  icon="close"
  iconOnly
  variant="outlined"
  aria-label="Close dialog"
/>

<Button
  icon="bin"
  iconOnly
  variant="alert"
  aria-label="Delete item"
/>`;

  const fullWidthSnippet = `<Button fullWidth>
  Continue
</Button>`;

  const disabledSnippet = `<Button disabled>
  Continue
</Button>

<Button
  variant="secondary"
  disabled
>
  Secondary
</Button>

<Button
  variant="outlined"
  disabled
>
  Outlined
</Button>`;

  const typeSnippet = `<form onSubmit={handleSubmit}>
  <Button type="submit">
    Submit form
  </Button>

  <Button
    type="reset"
    variant="outlined"
  >
    Reset
  </Button>
</form>`;

  const customisationSnippet = `<Button
  className={styles.customButton}
  onClick={handleClick}
  aria-describedby="button-help"
>
  Custom action
</Button>`;

  return (
    <Box display="flex" direction="column" gap="lg" className={styles.docsPage}>
      <Box component="header" className={styles.docsHeader}>
        <Typography variant="h2" component="h2">
          Button
        </Typography>

        <Typography variant="subtitle" component="p">
          The Button component provides a consistent control for triggering
          actions throughout the interface. It supports multiple visual
          variants, predefined sizes, optional icons, icon-only controls,
          disabled states and full-width layouts.
        </Typography>
      </Box>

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
          By default, Button renders as a medium-sized{" "}
          <code className={styles.inlineCode}>primary</code> button with a
          native type of <code className={styles.inlineCode}>button</code>.
        </Typography>

        <Box className={styles.demoSurface}>
          <Button>Continue</Button>
        </Box>

        <Codeblock snippet={basicSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Variants
        </Typography>

        <Typography variant="body" component="p">
          Use the <code className={styles.inlineCode}>variant</code> prop to
          communicate the visual emphasis and purpose of an action.
        </Typography>

        <Typography variant="h5" component="h5">
          Choosing a variant
        </Typography>

        <ul className={styles.docsList}>
          <li>
            <Typography variant="body" component="span">
              Use <code className={styles.inlineCode}>primary</code> for the
              most important action within a section or page.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Use <code className={styles.inlineCode}>secondary</code> for
              supporting actions that require less emphasis.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Use <code className={styles.inlineCode}>outlined</code> for
              alternative, cancel or lower-priority actions.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Use <code className={styles.inlineCode}>alert</code> for
              destructive, urgent or potentially irreversible actions.
            </Typography>
          </li>
        </ul>

        <Box className={styles.demoSurface}>
          <Box display="flex" direction="row" gap="sm" wrap>
            <Button variant="primary">Primary</Button>

            <Button variant="secondary">Secondary</Button>

            <Button variant="outlined">Outlined</Button>

            <Button variant="alert">Alert</Button>
          </Box>
        </Box>

        <Codeblock snippet={variantsSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Sizes
        </Typography>

        <Typography variant="body" component="p">
          The <code className={styles.inlineCode}>size</code> prop controls the
          button height, padding, text size and icon size.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box display="flex" direction="row" align="center" gap="sm" wrap>
            <Button size="sm">Small</Button>

            <Button size="md">Medium</Button>

            <Button size="lg">Large</Button>
          </Box>
        </Box>

        <Codeblock snippet={sizesSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Buttons with icons
        </Typography>

        <Typography variant="body" component="p">
          Use the <code className={styles.inlineCode}>icon</code> prop to add an
          icon from the Icons component library. The icon automatically inherits
          the button colour and selected size.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box display="flex" direction="row" gap="sm" wrap>
            <Button icon="plus-circle">Add item</Button>

            <Button icon="search" variant="secondary">
              Search
            </Button>

            <Button icon="skull" variant="outlined">
              Favourite
            </Button>

            <Button icon="warning-circle" variant="alert">
              Remove item
            </Button>
          </Box>
        </Box>

        <Codeblock snippet={iconsSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Icon position
        </Typography>

        <Typography variant="body" component="p">
          Icons appear before the button label by default. Set{" "}
          <code className={styles.inlineCode}>iconPosition="right"</code> to
          display the icon after the label.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box display="flex" direction="row" gap="sm" wrap>
            <Button icon="plus-circle" iconPosition="left">
              Add item
            </Button>

            <Button icon="search" iconPosition="right">
              Search
            </Button>
          </Box>
        </Box>

        <Codeblock snippet={iconPositionSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Icon-only buttons
        </Typography>

        <Typography variant="body" component="p">
          Set <code className={styles.inlineCode}>iconOnly</code> to render a
          square button containing only an icon. Icon-only buttons must include
          an accessible <code className={styles.inlineCode}>aria-label</code>.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box display="flex" direction="row" gap="sm" wrap>
            <Button icon="search" iconOnly aria-label="Search" />

            <Button
              icon="close"
              iconOnly
              variant="outlined"
              aria-label="Close dialog"
            />

            <Button
              icon="bin"
              iconOnly
              variant="alert"
              aria-label="Delete item"
            />
          </Box>
        </Box>

        <Codeblock snippet={iconOnlySnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Full-width button
        </Typography>

        <Typography variant="body" component="p">
          Set <code className={styles.inlineCode}>fullWidth</code> to make the
          button fill the available width of its parent.
        </Typography>

        <Box className={styles.demoSurface}>
          <Button fullWidth>Continue</Button>
        </Box>

        <Codeblock snippet={fullWidthSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Disabled state
        </Typography>

        <Typography variant="body" component="p">
          Use the native <code className={styles.inlineCode}>disabled</code>{" "}
          prop when an action is temporarily unavailable. Disabled buttons
          cannot be selected or focused.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box display="flex" direction="row" gap="sm" wrap>
            <Button disabled>Continue</Button>

            <Button variant="secondary" disabled>
              Secondary
            </Button>

            <Button variant="outlined" disabled>
              Outlined
            </Button>
          </Box>
        </Box>

        <Codeblock snippet={disabledSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Button type
        </Typography>

        <Typography variant="body" component="p">
          The component uses{" "}
          <code className={styles.inlineCode}>type="button"</code> by default,
          preventing it from accidentally submitting a form. Set the type
          explicitly when using the Button as a submit or reset control.
        </Typography>

        <Codeblock snippet={typeSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Customisation
        </Typography>

        <Typography variant="body" component="p">
          Use the <code className={styles.inlineCode}>className</code> prop to
          apply additional styling. Native button properties, event handlers and
          accessibility attributes are passed through to the underlying button
          element.
        </Typography>

        <Codeblock snippet={customisationSnippet} expandable />
      </Box>

      <Divider variant="light" decorative />

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Button API
        </Typography>

        <Typography variant="body" component="p">
          The Button component accepts the following properties:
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
                  <code>primary</code> | <code>secondary</code> |{" "}
                  <code>outlined</code> | <code>alert</code>
                </td>
                <td>
                  <code>primary</code>
                </td>
                <td>
                  Sets the visual style. Invalid values fall back to primary.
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
                  Controls the button dimensions, text size and icon size.
                  Invalid values fall back to md.
                </td>
              </tr>

              <tr>
                <td>
                  <code>icon</code>
                </td>
                <td>string</td>
                <td>—</td>
                <td>
                  Name of an icon registered in the Icons component library.
                </td>
              </tr>

              <tr>
                <td>
                  <code>iconPosition</code>
                </td>
                <td>
                  <code>left</code> | <code>right</code>
                </td>
                <td>
                  <code>left</code>
                </td>
                <td>Positions the icon before or after the button label.</td>
              </tr>

              <tr>
                <td>
                  <code>iconOnly</code>
                </td>
                <td>boolean</td>
                <td>
                  <code>false</code>
                </td>
                <td>
                  Hides the visible label and renders a square icon button.
                </td>
              </tr>

              <tr>
                <td>
                  <code>fullWidth</code>
                </td>
                <td>boolean</td>
                <td>
                  <code>false</code>
                </td>
                <td>Makes the button fill the width of its parent.</td>
              </tr>

              <tr>
                <td>
                  <code>disabled</code>
                </td>
                <td>boolean</td>
                <td>
                  <code>false</code>
                </td>
                <td>Disables interaction with the button.</td>
              </tr>

              <tr>
                <td>
                  <code>disableMovement</code>
                </td>
                <td>boolean</td>
                <td>
                  <code>false</code>
                </td>
                <td>Disables movement on hover.</td>
              </tr>
              <tr>
                <td>
                  <code>type</code>
                </td>
                <td>
                  <code>button</code> | <code>submit</code> | <code>reset</code>
                </td>
                <td>
                  <code>button</code>
                </td>
                <td>Sets the native HTML button type.</td>
              </tr>

              <tr>
                <td>
                  <code>className</code>
                </td>
                <td>string</td>
                <td>
                  <code>""</code>
                </td>
                <td>Adds a custom CSS class to the button.</td>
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
              Use one clearly prioritised primary action within a page section
              or dialog.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Use secondary and outlined buttons for supporting or alternative
              actions.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Reserve the alert variant for actions that are destructive, urgent
              or irreversible.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Add an aria-label to every icon-only button so its purpose is
              available to assistive technologies.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Keep button labels short and action-focused.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Use the disabled state only when users can understand why action
              is unavailable.
            </Typography>
          </li>
        </ul>
      </Box>
    </Box>
  );
};

export default DocsButton;
