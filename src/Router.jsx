import { Routes, Route, Navigate } from "react-router-dom";
import { docsPages } from "./docsPages.mjs";

import Home from "./pages/Home/Home.jsx";
import Docs from "./pages/Docs/Docs.jsx";
import DocsOverview from "./pages/Docs/DocsOverview.jsx";
import DocsBox from "./pages/Docs/DocsBox.jsx";
import DocsButton from "./pages/Docs/DocsButton.jsx";
import DocsCard from "./pages/Docs/DocsCard.jsx";
import DocsContainer from "./pages/Docs/DocsContainer.jsx";
import DocsDivider from "./pages/Docs/DocsDivider.jsx";
import DocsIcons from "./pages/Docs/DocsIcons.jsx";
import DocsInput from "./pages/Docs/DocsInput.jsx";
import DocsMedia from "./pages/Docs/DocsMedia.jsx";
import DocsNavigation from "./pages/Docs/DocsNavigation.jsx";
import DocsSearch from "./pages/Docs/DocsSearch.jsx";
import DocsSelect from "./pages/Docs/DocsSelect.jsx";
import DocsTypography from "./pages/Docs/DocsTypography.jsx";

const docsComponents = {
  overview: DocsOverview,
  box: DocsBox,
  button: DocsButton,
  card: DocsCard,
  container: DocsContainer,
  divider: DocsDivider,
  icons: DocsIcons,
  input: DocsInput,
  media: DocsMedia,
  navigation: DocsNavigation,
  search: DocsSearch,
  select: DocsSelect,
  typography: DocsTypography,
};

const Router = () => {
  return (
    <Routes>
      <Route index element={<Home />} />

      <Route path="docs" element={<Docs />}>
        <Route index element={<Navigate to="overview" />} />
        {docsPages.map(({ path }) => {
          const Component = docsComponents[path];
          return <Route key={path} path={path} element={<Component />} />;
        })}
      </Route>
    </Routes>
  );
};

export default Router;
