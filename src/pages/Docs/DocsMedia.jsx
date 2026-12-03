import styles from "./docs.module.css";

import Box from "/src/components/Box/Box.jsx";
import Media from "/src/components/Media/Media.jsx";
import Typography from "/src/components/Typography/Typography.jsx";
import Codeblock from "/src/components/Codeblock/Codeblock.jsx";
import Divider from "/src/components/Divider/Divider.jsx";

import exampleImg from "/src/images/example-img.png";
import exampleVideo from "/src/images/example-video.mp4";

const DocsMedia = () => {
  const importSnippet = `import Media from "@ntui/Media";`;

  const basicSnippet = `<Media
  src={exampleImg}
  alt="Example component layout"
/>`;

  const imageTypesSnippet = `<Media
  src={exampleImg}
  alt="PNG example"
/>`;

  const videoSnippet = `<Media
  src={exampleVideo}
  ariaLabel="Component demonstration video"
  controls
/>`;

  const videoOptionsSnippet = `<Media
  src={exampleVideo}
  ariaLabel="Animated component demonstration"
  autoPlay
  muted
  loop
  controls={false}
/>`;

  const linkedSnippet = `<Media
  src={exampleImg}
  alt="Open the component documentation"
  href="/docs"
  linkLabel="Open the documentation"
/>`;

  const externalLinkSnippet = `<Media
  src={exampleImg}
  alt="Visit the project website"
  href="https://example.com"
  target="_blank"
  linkLabel="Visit the project website"
/>`;

  const dimensionsSnippet = `<Media
  src={exampleImg}
  alt="Landscape example"
  width="100%"
  height="240px"
  fit="cover"
/>

<Media
  src={exampleImg}
  alt="Contained image example"
  width="100%"
  height="240px"
  fit="contain"
/>`;

  const captionSnippet = `<Media
  src={exampleImg}
  alt="Component library interface"
  caption="Example of the documentation layout."
/>`;

  const roundedSnippet = `<Media
  src={exampleImg}
  alt="Rounded media example"
  rounded
/>`;

  const typeOverrideSnippet = `<Media
  src={mediaSource}
  type="video"
  ariaLabel="Demonstration video"
/>`;

  return (
    <Box display="flex" direction="column" gap="lg" className={styles.docsPage}>
      <header className={styles.docsHeader}>
        <Typography variant="h2" component="h2">
          Media
        </Typography>

        <Typography variant="subtitle" component="p">
          A consistent way to display common image and video files. It supports
          PNG, JPG, JPEG, SVG and MP4 files, automatic media-type detection,
          optional links, captions, responsive dimensions and object-fit
          controls.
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
          Pass an imported media file to the{" "}
          <code className={styles.inlineCode}>src</code> prop. The component
          automatically determines whether to render an image or video from the
          file extension.
        </Typography>

        <Box className={styles.demoSurface}>
          <Media src={exampleImg} alt="Example component layout" />
        </Box>

        <Codeblock snippet={basicSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Image formats
        </Typography>

        <Typography variant="body" component="p">
          The component supports <code className={styles.inlineCode}>png</code>,{" "}
          <code className={styles.inlineCode}>jpg</code>,{" "}
          <code className={styles.inlineCode}>jpeg</code> and{" "}
          <code className={styles.inlineCode}>svg</code> image files.
        </Typography>

        <Box className={styles.demoSurface}>
          <Box display="grid" gap="md" className={styles.demoGrid}>
            <Media
              src={exampleImg}
              alt="PNG media example"
              height="180px"
              fit="cover"
              caption="PNG"
            />
          </Box>
        </Box>

        <Codeblock snippet={imageTypesSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Video
        </Typography>

        <Typography variant="body" component="p">
          MP4 files render as native HTML video elements. Video controls are
          displayed by default.
        </Typography>

        <Typography variant="h5" component="h5">
          Playback options
        </Typography>

        <Typography variant="body" component="p">
          Videos can be configured to play automatically, remain muted, loop
          continuously or hide the native controls.
        </Typography>

        <Typography variant="body" component="p">
          Automatically playing videos should normally use{" "}
          <code className={styles.inlineCode}>muted</code>, because browsers
          commonly block autoplay when audio is enabled.
        </Typography>

        <Box className={styles.demoSurface}>
          <Media
            src={exampleVideo}
            ariaLabel="Component demonstration video"
            controls
          />
        </Box>

        <Codeblock snippet={videoSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Linked media
        </Typography>

        <Typography variant="body" component="p">
          Provide an <code className={styles.inlineCode}>href</code> to wrap the
          media in a link. Use{" "}
          <code className={styles.inlineCode}>linkLabel</code> to clearly
          describe the link destination or action.
        </Typography>

        <Typography variant="h5" component="h5">
          External links
        </Typography>

        <Typography variant="body" component="p">
          Set <code className={styles.inlineCode}>target="_blank"</code> to open
          linked media in a new browser tab. The component automatically applies
          the appropriate relationship attributes for security.
        </Typography>

        <Box className={styles.demoSurface}>
          <Media
            src={exampleImg}
            alt="Open the component documentation"
            href="#"
            linkLabel="Open the link"
            height="220px"
            fit="cover"
          />
        </Box>

        <Codeblock snippet={linkedSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h5" component="h5">
          Dimensions and fit
        </Typography>

        <Typography variant="body" component="p">
          Use the <code className={styles.inlineCode}>width</code> and{" "}
          <code className={styles.inlineCode}>height</code> props to control the
          media dimensions. The <code className={styles.inlineCode}>fit</code>{" "}
          prop determines how the media is positioned within those dimensions.
        </Typography>

        <Typography variant="h4" component="h4">
          Fit options
        </Typography>

        <Typography variant="body" component="p">
          The Media component accepts the standard CSS object-fit values:
        </Typography>

        <ul className={styles.docsList}>
          <li>
            <Typography variant="body" component="span">
              <code className={styles.inlineCode}>cover</code> fills the area
              and may crop the media.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              <code className={styles.inlineCode}>contain</code> displays the
              complete media without cropping.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              <code className={styles.inlineCode}>fill</code> stretches the
              media to fill the dimensions.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              <code className={styles.inlineCode}>none</code> preserves the
              media's original dimensions.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              <code className={styles.inlineCode}>scale-down</code> selects the
              smaller result between none and contain.
            </Typography>
          </li>
        </ul>

        <Box className={styles.demoSurface}>
          <Box display="grid" gap="md" className={styles.demoGrid}>
            <Media
              src={exampleImg}
              alt="Cover fit example"
              width="100%"
              height="240px"
              fit="cover"
              caption="Cover"
            />

            <Media
              src={exampleImg}
              alt="Contain fit example"
              width="100%"
              height="240px"
              fit="contain"
              caption="Contain"
            />
          </Box>
        </Box>

        <Codeblock snippet={dimensionsSnippet} expandable />
      </Box>

      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Captions
        </Typography>

        <Typography variant="body" component="p">
          Use the <code className={styles.inlineCode}>caption</code> prop to
          display supporting text below the media. Captions render inside a
          semantic <code className={styles.inlineCode}>figcaption</code>{" "}
          element.
        </Typography>

        <Box className={styles.demoSurface}>
          <Media
            src={exampleImg}
            alt="Component library interface"
            caption="Example of the documentation layout."
            height="240px"
            fit="cover"
          />
        </Box>

        <Codeblock snippet={captionSnippet} expandable />
      </Box>

      <Divider variant="light" decorative />

      {/* API */}
      <Box className={styles.docsSection}>
        <Typography variant="h4" component="h4">
          Media API
        </Typography>

        <Typography variant="body" component="p">
          The Media component accepts the following properties.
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
                  <code>src</code>
                </td>
                <td>string</td>
                <td>—</td>
                <td>The imported file or URL rendered by the component.</td>
              </tr>

              <tr>
                <td>
                  <code>type</code>
                </td>
                <td>
                  <code>auto</code> | <code>image</code> | <code>video</code>
                </td>
                <td>
                  <code>auto</code>
                </td>
                <td>
                  Controls media detection. Auto determines the type from the
                  file extension.
                </td>
              </tr>

              <tr>
                <td>
                  <code>alt</code>
                </td>
                <td>string</td>
                <td>
                  <code>""</code>
                </td>
                <td>
                  Provides alternative text for images. Use an empty value for
                  decorative images.
                </td>
              </tr>

              <tr>
                <td>
                  <code>ariaLabel</code>
                </td>
                <td>string</td>
                <td>—</td>
                <td>Provides an accessible label for video content.</td>
              </tr>

              <tr>
                <td>
                  <code>width</code>
                </td>
                <td>string | number</td>
                <td>
                  <code>100%</code>
                </td>
                <td>Sets the media width.</td>
              </tr>

              <tr>
                <td>
                  <code>height</code>
                </td>
                <td>string | number</td>
                <td>
                  <code>auto</code>
                </td>
                <td>Sets the media height.</td>
              </tr>

              <tr>
                <td>
                  <code>fit</code>
                </td>
                <td>
                  <code>cover</code> | <code>contain</code> | <code>fill</code>{" "}
                  | <code>none</code> | <code>scale-down</code>
                </td>
                <td>
                  <code>cover</code>
                </td>
                <td>Controls how the media fits within its dimensions.</td>
              </tr>

              <tr>
                <td>
                  <code>controls</code>
                </td>
                <td>boolean</td>
                <td>
                  <code>true</code>
                </td>
                <td>Shows or hides the native video controls.</td>
              </tr>

              <tr>
                <td>
                  <code>autoPlay</code>
                </td>
                <td>boolean</td>
                <td>
                  <code>false</code>
                </td>
                <td>Starts video playback automatically.</td>
              </tr>

              <tr>
                <td>
                  <code>muted</code>
                </td>
                <td>boolean</td>
                <td>
                  <code>false</code>
                </td>
                <td>Mutes video audio.</td>
              </tr>

              <tr>
                <td>
                  <code>loop</code>
                </td>
                <td>boolean</td>
                <td>
                  <code>false</code>
                </td>
                <td>Restarts the video when playback finishes.</td>
              </tr>

              <tr>
                <td>
                  <code>href</code>
                </td>
                <td>string</td>
                <td>—</td>
                <td>Wraps the media in a native anchor link.</td>
              </tr>

              <tr>
                <td>
                  <code>target</code>
                </td>
                <td>
                  <code>_self</code> | <code>_blank</code>
                </td>
                <td>
                  <code>_self</code>
                </td>
                <td>Controls where a linked media destination opens.</td>
              </tr>

              <tr>
                <td>
                  <code>linkLabel</code>
                </td>
                <td>string</td>
                <td>—</td>
                <td>Provides an accessible label for the media link.</td>
              </tr>

              <tr>
                <td>
                  <code>caption</code>
                </td>
                <td>React node</td>
                <td>—</td>
                <td>Displays a caption beneath the media.</td>
              </tr>

              <tr>
                <td>
                  <code>className</code>
                </td>
                <td>string</td>
                <td>
                  <code>""</code>
                </td>
                <td>Adds a custom class to the figure wrapper.</td>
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
              For accessibility, provide useful alternative text for images that
              communicate meaningful information.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Use an empty alt value for decorative images that do not add
              information.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Provide an ariaLabel for videos so their purpose is available to
              assistive technologies.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Use captions for additional context rather than repeating the
              image's alternative text.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Avoid wrapping videos with controls in links.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Use contain for logos, icons and diagrams, and cover for
              photographs or media intended to fill a fixed area.
            </Typography>
          </li>

          <li>
            <Typography variant="body" component="span">
              Keep auto play videos muted and avoid autoplay when motion may
              distract from the page content.
            </Typography>
          </li>
        </ul>
      </Box>
    </Box>
  );
};

export default DocsMedia;
