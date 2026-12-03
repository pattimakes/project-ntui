import { Routes, Route, Navigate } from "react-router-dom";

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
