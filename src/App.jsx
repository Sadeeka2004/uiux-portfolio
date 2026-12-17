import { useEffect } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import PortfolioHome from "./PortfolioHome";
import CaseStudy from "./pages/CaseStudy";

// Opens every case study (and the home route) from the very top.
// Section links such as #work are left alone so in-page navigation still works.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname === "/" || pathname.startsWith("/project/")) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/project/:slug" element={<CaseStudy />} />
        <Route path="*" element={<PortfolioHome />} />
      </Routes>
    </HashRouter>
  );
}
