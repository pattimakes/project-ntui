import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home/Home.js";
import Docs from "./pages/Docs/Docs.js";
import DocsOverview from "./pages/Docs/DocsOverview.js";
import DocsBox from "./pages/Docs/DocsBox.js";
import DocsButton from "./pages/Docs/DocsButton.js";
import DocsCard from "./pages/Docs/DocsCard.js";
import DocsContainer from "./pages/Docs/DocsContainer.js";
import DocsDivider from "./pages/Docs/DocsDivider.js";
import DocsIcons from "./pages/Docs/DocsIcons.js";
import DocsInput from "./pages/Docs/DocsInput.js";
import DocsMedia from "./pages/Docs/DocsMedia.js";
import DocsNavigation from "./pages/Docs/DocsNavigation.js";
import DocsSearch from "./pages/Docs/DocsSearch.js";
import DocsSelect from "./pages/Docs/DocsSelect.js";
import DocsTypography from "./pages/Docs/DocsTypography.js";

const Router = () => {
  return (
    <Routes>
      <Route index element={<Home />} />

      <Route path="docs" element={<Docs />}>
        <Route index element={<Navigate to="overview" />} />
        <Route path="overview" element={<DocsOverview />} />
        <Route path="box" element={<DocsBox />} />
        <Route path="button" element={<DocsButton />} />
        <Route path="card" element={<DocsCard />} />
        <Route path="container" element={<DocsContainer />} />
        <Route path="divider" element={<DocsDivider />} />
        <Route path="icons" element={<DocsIcons />} />
        <Route path="input" element={<DocsInput />} />
        <Route path="media" element={<DocsMedia />} />
        <Route path="navigation" element={<DocsNavigation />} />
        <Route path="search" element={<DocsSearch />} />
        <Route path="select" element={<DocsSelect />} />
        <Route path="typography" element={<DocsTypography />} />
      </Route>
    </Routes>
  );
};

export default Router;
