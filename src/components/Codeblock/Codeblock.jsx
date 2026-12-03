import "prismjs/themes/prism.css";

import Prism from "prismjs";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";

import Button from "/src/components/Button/Button";
import Icons from "/src/components/Icons/Icons.jsx";
import CopyMorphIcon from "/src/components/Codeblock/CopyMorphIcon.jsx";

import styles from "./codeblock.module.css";

const Codeblock = ({
  snippet,
  language = "js",
  expandable = false,
  defaultExpanded = false,
  className = "",
}) => {
  const [expanded, setExpanded] = useState(expandable ? defaultExpanded : true);

  const [copied, setCopied] = useState(false);

  const codeRef = useRef(null);
  const copyTimerRef = useRef(null);

  const codeAreaId = useId();

  // STANDARD BLOCKS ARE ALWAYS SHOWN.
  // EXPANDABLE BLOCKS ARE ONLY SHOWN WHEN EXPANDED.

  const showCode = !expandable || expanded;

  useEffect(() => {
    if (showCode && codeRef.current) {
      Prism.highlightElement(codeRef.current);
    }
  }, [snippet, language, showCode]);

  useEffect(() => {
    return () => {
      clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);

      setCopied(true);

      clearTimeout(copyTimerRef.current);

      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Unable to copy code:", error);
    }
  };

  const handleToggle = () => {
    setExpanded((current) => !current);
  };

  const codeblockClasses = [styles.codeblock, className]
    .filter(Boolean)
    .join(" ");

  // ANIMATED COPY / CHECK ICON.

  return (
    <div className={codeblockClasses}>
      {/* TOOLBAR */}

      <div className={styles.toolbar}>
        {expandable ? (
          <Button
            variant="outlined"
            size="sm"
            onClick={handleToggle}
            aria-expanded={expanded}
            aria-controls={codeAreaId}
            className={styles.codeblockBtn}
            disableMovement
          >
            {expanded ? "Hide code" : "Show code"}
          </Button>
        ) : (
          <span className={styles.language}>{language}</span>
        )}

        {/* COPY BUTTON */}

        <Button
          variant="outlined"
          size="sm"
          icon={<CopyMorphIcon copied={copied} size={18} />}
          iconOnly
          onClick={handleCopy}
          ariaLabel={
            copied ? "Code copied to clipboard" : "Copy code to clipboard"
          }
          title={copied ? "Copied" : "Copy code"}
          className={styles.codeblockBtn}
          disableMovement
        />
      </div>

      {/* CODE */}

      {showCode && (
        <div id={codeAreaId} className={styles.codeArea}>
          <pre className={styles.pre}>
            <code ref={codeRef} className={`language-${language}`}>
              {snippet}
            </code>
          </pre>
        </div>
      )}
    </div>
  );
};

export default Codeblock;
