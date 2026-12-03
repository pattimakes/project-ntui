import { useState } from "react";

import styles from "./docs.module.css";

import Codeblock from "/src/components/Codeblock/Codeblock.jsx";

import Search from "/src/components/Search/Search.jsx";

const DocsSearch = () => {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");

  const handleClear = () => {
    setQuery("");
    setSubmittedQuery("");
  };

  const snippet = `const [query, setQuery] = useState("");
const [submittedQuery, setSubmittedQuery] = useState("");

const handleClear = () => {
  setQuery("");
  setSubmittedQuery("");
};

<>
  <Search
    value={query}
    ariaLabel="Search demonstration"
    onChange={(event) => setQuery(event.target.value)}
    onSubmit={setSubmittedQuery}
    onClear={handleClear}
  />
  {submittedQuery && (
    <p role="status">Submitted search: {submittedQuery}</p>
  )}
</>`;

  return (
    <>
      <h4>Search</h4>

      <p>
        Search is a controlled component. Provide its current value and change,
        submit and clear handlers from the parent component.
      </p>

      <hr />

      <p>Type a query, submit it with Enter or the search button, or clear it.</p>

      <div className={styles.example}>
        <Search
          value={query}
          ariaLabel="Search demonstration"
          onChange={(event) => setQuery(event.target.value)}
          onSubmit={setSubmittedQuery}
          onClear={handleClear}
        />
        {submittedQuery && (
          <p role="status">Submitted search: {submittedQuery}</p>
        )}
      </div>

      <p>Controlled search example</p>

      <Codeblock snippet={snippet} />
    </>
  );
};

export default DocsSearch;
