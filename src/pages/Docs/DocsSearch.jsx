import styles from "./docs.module.css";

import Codeblock from "/src/components/Codeblock/Codeblock.jsx";

import Search from "/src/components/Search/Search.jsx";

const DocsSearch = () => {
  const snippet = `
    <Template />
  `;

  return (
    <>
      <h4>Search</h4>

      <p>Some Info about the component</p>

      <hr />

      <p>Some Examples of the component</p>

      <div className={styles.example}>
        <Search />
      </div>

      <p>A Snippet of Component code</p>

      <Codeblock snippet={snippet} />
    </>
  );
};

export default DocsSearch;
