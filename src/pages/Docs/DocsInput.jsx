import styles from "./docs.module.css";

import Box from "/src/components/Box/Box.jsx";
import Input from "/src/components/Input/Input.jsx";
import Typography from "/src/components/Typography/Typography.jsx";
import Codeblock from "/src/components/Codeblock/Codeblock.jsx";
import Divider from "/src/components/Divider/Divider.jsx";

const importSnippet = `import Input from "@ntui/Input";`;

const basicSnippet = `<Input
  label="First name"
  placeholder="Enter your first name"
/>`;

const sizesSnippet = `<Input
  label="Small input"
  size="sm"
  placeholder="Small"
/>

<Input
  label="Medium input"
  size="md"
  placeholder="Medium"
/>

<Input
  label="Large input"
  size="lg"
  placeholder="Large"
/>`;

const iconSnippet = `<Input
  label="Search"
  icon="search"
  placeholder="Search components..."
/>

<Input
  label="Location"
  icon="location"
  iconPosition="right"
  placeholder="Enter a location"
/>`;

const helperTextSnippet = `<Input
  label="Username"
  helperText="Use between 4 and 20 characters."
  placeholder="Enter a username"
/>`;

const errorSnippet = `<Input
  label="Email address"
  type="email"
  defaultValue="incorrect-email"
  error
  errorMessage="Enter a valid email address."
/>`;

const requiredSnippet = `<Input
  label="Email address"
  type="email"
  required
  placeholder="name@example.com"
/>`;

const disabledSnippet = `<Input
  label="Account number"
  value="123456"
  disabled
  readOnly
/>`;

const fullWidthSnippet = `<Input
  label="Street address"
  placeholder="Enter your street address"
  fullWidth
/>`;

const typesSnippet = `<Input
  label="Email"
  type="email"
/>

<Input
  label="Password"
  type="password"
/>

<Input
  label="Quantity"
  type="number"
  min={1}
  max={10}
/>

<Input
  label="Date"
  type="date"
/>`;

const sizeExamples = [
  {
    label: "Small input",
    size: "sm",
    placeholder: "Small",
  },
  {
    label: "Medium input",
    size: "md",
    placeholder: "Medium",
  },
  {
    label: "Large input",
    size: "lg",
    placeholder: "Large",
  },
];

const inputTypeExamples = [
  {
    label: "Email",
    type: "email",
    placeholder: "name@example.com",
  },
  {
    label: "Password",
    type: "password",
    placeholder: "Enter a password",
  },
  {
    label: "Quantity",
    type: "number",
    min: 1,
    max: 10,
    defaultValue: 1,
  },
  {
    label: "Date",
    type: "date",
  },
];

/* API DATA */

const apiRows = [
  {
    prop: "label",
    type: "React node",
    defaultValue: "—",
    description: "Displays a visible label associated with the input.",
  },
  {
    prop: "helperText",
    type: "React node",
    defaultValue: "—",
    description: "Displays supporting text below the input.",
  },
  {
    prop: "error",
    type: "boolean",
    defaultValue: "false",
    description: "Applies the visual and accessible error state.",
  },
  {
    prop: "errorMessage",
    type: "React node",
    defaultValue: "—",
    description: "Displays an error message when error is true.",
  },
  {
    prop: "variant",
    type: '"styled" | "clear"',
    defaultValue: '"styled"',
    description: "Controls whether the input is decorated or transparent.",
  },
  {
    prop: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the input height, padding and font size.",
  },
  {
    prop: "icon",
    type: "string",
    defaultValue: "—",
    description: "Displays an icon registered in the icon library.",
  },
  {
    prop: "iconPosition",
    type: '"left" | "right"',
    defaultValue: '"left"',
    description: "Positions the icon before or after the input value.",
  },
  {
    prop: "fullWidth",
    type: "boolean",
    defaultValue: "false",
    description: "Makes the input field fill its parent width.",
  },
  {
    prop: "id",
    type: "string",
    defaultValue: "Generated ID",
    description: "Sets the input ID. A unique ID is generated when omitted.",
  },
  {
    prop: "name",
    type: "string",
    defaultValue: "—",
    description: "Sets the native field name used in form submission.",
  },
  {
    prop: "type",
    type: "string",
    defaultValue: '"text"',
    description: "Sets the native HTML input type.",
  },
  {
    prop: "placeholder",
    type: "string",
    defaultValue: "—",
    description: "Displays placeholder text while the input is empty.",
  },
  {
    prop: "autoComplete",
    type: "string",
    defaultValue: "—",
    description: "Provides a browser autocomplete hint.",
  },
  {
    prop: "value",
    type: "string | number",
    defaultValue: "—",
    description: "Sets the value of a controlled input.",
  },
  {
    prop: "defaultValue",
    type: "string | number",
    defaultValue: "—",
    description: "Sets the initial value of an uncontrolled input.",
  },
  {
    prop: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables interaction with the input.",
  },
  {
    prop: "readOnly",
    type: "boolean",
    defaultValue: "false",
    description: "Prevents editing while keeping the input focusable.",
  },
  {
    prop: "required",
    type: "boolean",
    defaultValue: "false",
    description: "Marks the field as required and displays an asterisk.",
  },
  {
    prop: "onChange",
    type: "function",
    defaultValue: "—",
    description: "Runs when the input value changes.",
  },
  {
    prop: "ariaLabel",
    type: "string",
    defaultValue: "—",
    description:
      "Provides an accessible name when no visible label is displayed.",
  },
  {
    prop: "className",
    type: "string",
    defaultValue: '""',
    description: "Adds a class to the outer input field.",
  },
];

const usageNotes = [
  "Use a visible label wherever possible rather than relying on placeholder text alone.",
  "Use helper text for instructions and error messages for specific validation feedback.",
  "Use controlled inputs when React state must remain synchronised with the entered value.",
  "Use readOnly when users should be able to focus and copy the value, and disabled when the field should be unavailable.",
  "Avoid using icons as the only way to communicate an input's purpose.",
];

const DocsInput = () => {
  return (
    <Box display="flex" direction="column" gap="lg" className={styles.docsPage}>
      <header className={styles.docsHeader}>
        <Typography variant="h2">Input</Typography>

        <Typography variant="subtitle">
          The Input component provides a consistent text-entry control with
          labels, supporting text, validation states, icons, predefined sizes
          and common native input behaviours.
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
          Input renders as a medium-sized text field by default. Use the{" "}
          <code className={styles.inlineCode}>label</code> prop to associate a
          visible label with the native input.
        </Typography>

        <Box className={styles.demoSurface}>
          <Input label="First name" placeholder="Enter your first name" />
        </Box>

        <Codeblock snippet={basicSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Sizes</Typography>

        <Typography variant="body">
          The <code className={styles.inlineCode}>size</code> prop controls the
          input height, padding and font size.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box
            display="flex"
            direction="row"
            mobileDirection="column"
            align="end"
            gap="md"
            wrap
          >
            {sizeExamples.map((example) => (
              <Input
                key={example.size}
                label={example.label}
                size={example.size}
                placeholder={example.placeholder}
              />
            ))}
          </Box>
        </Box>

        <Codeblock snippet={sizesSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Inputs with icons</Typography>

        <Typography variant="body">
          Use the <code className={styles.inlineCode}>icon</code> prop to
          display an icon from the icon library. Icons can appear on either side
          of the input.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box
            display="flex"
            direction="row"
            mobileDirection="column"
            gap="md"
            wrap
          >
            <Input
              label="Search"
              icon="search"
              placeholder="Search components..."
            />

            <Input
              label="Location"
              icon="location"
              iconPosition="right"
              placeholder="Enter a location"
            />
          </Box>
        </Box>

        <Codeblock snippet={iconSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Helper text</Typography>

        <Typography variant="body">
          Use <code className={styles.inlineCode}>helperText</code> to provide
          instructions or additional context below the input.
        </Typography>

        <Box className={styles.demoSurface}>
          <Input
            label="Username"
            helperText="Use between 4 and 20 characters."
            placeholder="Enter a username"
          />
        </Box>

        <Codeblock snippet={helperTextSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Error state</Typography>

        <Typography variant="body">
          Set <code className={styles.inlineCode}>error</code> and provide an{" "}
          <code className={styles.inlineCode}>errorMessage</code> when the
          current value is invalid.
        </Typography>

        <Box className={styles.demoSurface}>
          <Input
            label="Email address"
            type="email"
            defaultValue="incorrect-email"
            error
            errorMessage="Enter a valid email address."
          />
        </Box>

        <Codeblock snippet={errorSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Required input</Typography>

        <Typography variant="body">
          Set <code className={styles.inlineCode}>required</code> when the field
          must be completed. The component displays an asterisk and applies the
          native required attribute.
        </Typography>

        <Box className={styles.demoSurface}>
          <Input
            label="Email address"
            type="email"
            required
            placeholder="name@example.com"
          />
        </Box>

        <Codeblock snippet={requiredSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Disabled state</Typography>

        <Typography variant="body">
          Use <code className={styles.inlineCode}>disabled</code> when the field
          is unavailable and should not be edited or focused.
        </Typography>

        <Box className={styles.demoSurface}>
          <Input label="Account number" value="123456" disabled readOnly />
        </Box>

        <Codeblock snippet={disabledSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Full-width input</Typography>

        <Typography variant="body">
          Set <code className={styles.inlineCode}>fullWidth</code> to make the
          input fill the available width of its parent.
        </Typography>

        <Box className={styles.demoSurface}>
          <Input
            label="Street address"
            placeholder="Enter your street address"
            fullWidth
          />
        </Box>

        <Codeblock snippet={fullWidthSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4">Input types</Typography>

        <Typography variant="body">
          The <code className={styles.inlineCode}>type</code> prop controls the
          native input type. Common options include text, email, password,
          number and date.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box display="grid" gap="md" className={styles.demoGrid}>
            {inputTypeExamples.map((example) => (
              <Input
                key={example.type}
                label={example.label}
                type={example.type}
                placeholder={example.placeholder}
                defaultValue={example.defaultValue}
              />
            ))}
          </Box>
        </Box>

        <Codeblock snippet={typesSnippet} expandable />
      </Box>

      <Divider variant="light" decorative />

      <Box className={styles.docsSection}>
        <Typography variant="h4">Input API</Typography>

        <Typography variant="body">
          The Input component accepts the following properties.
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

export default DocsInput;
