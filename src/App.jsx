
import { HashRouter, Routes, Route } from "react-router-dom";
import PortfolioHome from "./PortfolioHome";
import CaseStudy from "./pages/CaseStudy";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/project/:slug" element={<CaseStudy />} />
        <Route path="*" element={<PortfolioHome />} />
      </Routes>
    </HashRouter>
  );
}
