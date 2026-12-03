import { useState } from "react";

import styles from "./docs.module.css";

import Box from "/src/components/Box/Box.jsx";
import Select from "/src/components/Select/Select.jsx";
import Typography from "/src/components/Typography/Typography.jsx";
import Codeblock from "/src/components/Codeblock/Codeblock.jsx";
import Divider from "/src/components/Divider/Divider.jsx";

const DocsSelect = () => {
  const [selectedSize, setSelectedSize] = useState("");

  const importSnippet = `import Select from "@ntui/Select";`;

  const basicSnippet = `<Select
  label="Size"
  options={["Small", "Medium", "Large"]}
/>`;

  const stringOptionsSnippet = `<Select
  label="Country"
  options={[
    "Australia",
    "New Zealand",
    "Canada",
  ]}
/>`;

  const objectOptionsSnippet = `<Select
  label="Size"
  options={[
    { label: "Small", value: "sm" },
    { label: "Medium", value: "md" },
    { label: "Large", value: "lg" },
  ]}
/>`;

  const placeholderSnippet = `<Select
  label="Component"
  placeholder="Choose a component"
  options={[
    { label: "Button", value: "button" },
    { label: "Input", value: "input" },
    { label: "Select", value: "select" },
  ]}
/>`;

  const controlledSnippet = `import { useState } from "react";

const Example = () => {
  const [size, setSize] = useState("");

  return (
    <Select
      label="Size"
      value={size}
      onChange={(event) => {
        setSize(event.target.value);
      }}
      options={[
        { label: "Small", value: "sm" },
        { label: "Medium", value: "md" },
        { label: "Large", value: "lg" },
      ]}
    />
  );
};`;

  const defaultValueSnippet = `<Select
  label="Default size"
  defaultValue="md"
  options={[
    { label: "Small", value: "sm" },
    { label: "Medium", value: "md" },
    { label: "Large", value: "lg" },
  ]}
/>`;

  const disabledOptionsSnippet = `<Select
  label="Component"
  options={[
    { label: "Button", value: "button" },
    {
      label: "Calendar — Coming soon",
      value: "calendar",
      disabled: true,
    },
    { label: "Input", value: "input" },
  ]}
/>`;

  const disabledSelectSnippet = `<Select
  label="Unavailable option"
  disabled
  options={[
    { label: "Small", value: "sm" },
    { label: "Medium", value: "md" },
    { label: "Large", value: "lg" },
  ]}
/>`;

  const requiredSnippet = `<Select
  label="Preferred size"
  name="preferred-size"
  required
  options={[
    { label: "Small", value: "sm" },
    { label: "Medium", value: "md" },
    { label: "Large", value: "lg" },
  ]}
/>`;

  const customClassSnippet = `<Select
  label="Custom select"
  className={styles.customSelect}
  options={[
    { label: "Option one", value: "one" },
    { label: "Option two", value: "two" },
  ]}
/>`;

  return (
    <Box display="flex" direction="column" gap="lg" className={styles.docsPage}>

      <header className={styles.docsHeader}>
        <Typography variant="h2" component="h2">
          Select
        </Typography>

        <Typography variant="subtitle" component="p">
          A consistent dropdown control for
          choosing one value from a list of options. It supports string or
          object-based options, controlled and uncontrolled values, placeholder
          text, required fields, disabled states and individual disabled
          options.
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
          Pass an array to the{" "}
          <code className={styles.inlineCode}>options</code> prop. A simple
          array of strings can be used when each visible label can also act as
          the submitted value.
        </Typography>

        <Box className={styles.demoSurface}>
          <Select label="Size" options={["Small", "Medium", "Large"]} />
        </Box>

        <Codeblock snippet={basicSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          String options
        </Typography>

        <Typography variant="body" component="p">
          String options are suitable for simple lists where the displayed label
          and stored value can be identical.
        </Typography>

        <Box className={styles.demoSurface}>
          <Select
            label="Country"
            options={["Australia", "New Zealand", "Canada"]}
          />
        </Box>

        <Codeblock snippet={stringOptionsSnippet} expandable />
      </Box>


      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Label and value options
        </Typography>

        <Typography variant="body" component="p">
          Use objects when the visible label should differ from the value used
          by application state or form submission. Each object requires a{" "}
          <code className={styles.inlineCode}>label</code> and{" "}
          <code className={styles.inlineCode}>value</code>.
        </Typography>

        <Box className={styles.demoSurface}>
          <Select
            label="Size"
            options={[
              { label: "Small", value: "sm" },
              { label: "Medium", value: "md" },
              { label: "Large", value: "lg" },
            ]}
          />
        </Box>

        <Codeblock snippet={objectOptionsSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Placeholder
        </Typography>

        <Typography variant="body" component="p">
          The <code className={styles.inlineCode}>placeholder</code> prop
          displays a disabled introductory option before the user makes a
          selection.
        </Typography>

        <Box className={styles.demoSurface}>
          <Select
            label="Component"
            placeholder="Choose a component"
            options={[
              { label: "Button", value: "button" },
              { label: "Input", value: "input" },
              { label: "Select", value: "select" },
            ]}
          />
        </Box>

        <Codeblock snippet={placeholderSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Controlled select
        </Typography>

        <Typography variant="body" component="p">
          Use <code className={styles.inlineCode}>value</code> and{" "}
          <code className={styles.inlineCode}>onChange</code> when React state
          should control the current selection.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box display="flex" direction="column" gap="sm">
            <Select
              label="Size"
              value={selectedSize}
              onChange={(event) => {
                setSelectedSize(event.target.value);
              }}
              options={[
                { label: "Small", value: "sm" },
                { label: "Medium", value: "md" },
                { label: "Large", value: "lg" },
              ]}
            />

            <Typography variant="body" component="p">
              Selected value: {selectedSize || "No size selected"}
            </Typography>
          </Box>
        </Box>

        <Codeblock snippet={controlledSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Default value
        </Typography>

        <Typography variant="body" component="p">
          Use <code className={styles.inlineCode}>defaultValue</code> to set the
          initial selection when the component does not need to be controlled
          through React state.
        </Typography>

        <Box className={styles.demoSurface}>
          <Select
            label="Default size"
            defaultValue="md"
            options={[
              { label: "Small", value: "sm" },
              { label: "Medium", value: "md" },
              { label: "Large", value: "lg" },
            ]}
          />
        </Box>

        <Codeblock snippet={defaultValueSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Disabled options
        </Typography>

        <Typography variant="body" component="p">
          Object options can include{" "}
          <code className={styles.inlineCode}>disabled: true</code> when an
          individual choice should remain visible but unavailable.
        </Typography>

        <Box className={styles.demoSurface}>
          <Select
            label="Component"
            options={[
              { label: "Button", value: "button" },
              {
                label: "Calendar — Coming soon",
                value: "calendar",
                disabled: true,
              },
              { label: "Input", value: "input" },
            ]}
          />
        </Box>

        <Codeblock snippet={disabledOptionsSnippet} expandable />
      </Box>


      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Disabled state
        </Typography>

        <Typography variant="body" component="p">
          Set <code className={styles.inlineCode}>disabled</code> when the
          entire dropdown should be unavailable and excluded from normal
          interaction.
        </Typography>

        <Box className={styles.demoSurface}>
          <Select
            label="Unavailable option"
            disabled
            options={[
              { label: "Small", value: "sm" },
              { label: "Medium", value: "md" },
              { label: "Large", value: "lg" },
            ]}
          />
        </Box>

        <Codeblock snippet={disabledSelectSnippet} expandable />
      </Box>


      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Required select
        </Typography>

        <Typography variant="body" component="p">
          Set <code className={styles.inlineCode}>required</code> when a user
          must select an option before submitting the surrounding form. The
          component displays an asterisk beside the label and applies the native
          required attribute.
        </Typography>

        <Box className={styles.demoSurface}>
          <Select
            label="Preferred size"
            name="preferred-size"
            required
            options={[
              { label: "Small", value: "sm" },
              { label: "Medium", value: "md" },
              { label: "Large", value: "lg" },
            ]}
          />
        </Box>

        <Codeblock snippet={requiredSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Customisation
        </Typography>

        <Typography variant="body" component="p">
          Use the <code className={styles.inlineCode}>className</code> prop to
          add additional styling to the outer Select wrapper.
        </Typography>

        <Codeblock snippet={customClassSnippet} expandable />
      </Box>

      <Divider variant="light" decorative />

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Select API
        </Typography>

        <Typography variant="body" component="p">
          The current minimal Select component accepts the following properties.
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
                  <code>label</code>
                </td>
                <td>React node</td>
                <td>—</td>
                <td>
                  Displays a visible label associated with the select element.
                </td>
              </tr>

              <tr>
                <td>
                  <code>options</code>
                </td>
                <td>array</td>
                <td>
                  <code>[]</code>
                </td>
                <td>
                  Supplies string options or objects containing label, value and
                  an optional disabled state.
                </td>
              </tr>

              <tr>
                <td>
                  <code>placeholder</code>
                </td>
                <td>string</td>
                <td>
                  <code>Select an option</code>
                </td>
                <td>
                  Displays a disabled introductory option before a selection is
                  made.
                </td>
              </tr>

              <tr>
                <td>
                  <code>id</code>
                </td>
                <td>string</td>
                <td>Generated ID</td>
                <td>
                  Sets the native select ID. A unique ID is generated when
                  omitted.
                </td>
              </tr>

              <tr>
                <td>
                  <code>name</code>
                </td>
                <td>string</td>
                <td>—</td>
                <td>Sets the field name used when submitting a native form.</td>
              </tr>

              <tr>
                <td>
                  <code>value</code>
                </td>
                <td>string | number</td>
                <td>—</td>
                <td>
                  Sets the current value when using the Select as a controlled
                  component.
                </td>
              </tr>

              <tr>
                <td>
                  <code>defaultValue</code>
                </td>
                <td>string | number</td>
                <td>—</td>
                <td>Sets the initial value of an uncontrolled Select.</td>
              </tr>

              <tr>
                <td>
                  <code>disabled</code>
                </td>
                <td>boolean</td>
                <td>
                  <code>false</code>
                </td>
                <td>Disables the complete Select control.</td>
              </tr>

              <tr>
                <td>
                  <code>required</code>
                </td>
                <td>boolean</td>
                <td>
                  <code>false</code>
                </td>
                <td>
                  Marks the field as required and displays an asterisk beside
                  its label.
                </td>
              </tr>

              <tr>
                <td>
                  <code>onChange</code>
                </td>
                <td>function</td>
                <td>—</td>
                <td>Runs whenever the selected value changes.</td>
              </tr>

              <tr>
                <td>
                  <code>className</code>
                </td>
                <td>string</td>
                <td>
                  <code>""</code>
                </td>
                <td>Adds a custom class to the outer Select wrapper.</td>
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
              Use a Select when users must choose one value from a predefined
              list.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Avoid using both value and defaultValue on the same Select.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Keep option labels short, specific and easy to distinguish.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Use disabled options sparingly and provide enough context for
              users to understand why a choice is unavailable.
            </Typography>
          </li>
        </ul>
      </Box>
    </Box>
  );
};

export default DocsSelect;
