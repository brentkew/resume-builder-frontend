import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * On every page change: scroll to the "#section" in the URL if there is one, otherwise to the top.
 * (React Router does neither by itself, so links like /pricing#plans need this.)
 */
const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
      return undefined;
    }

    // Wait a frame so the new page is on screen before looking for the section.
    const id = requestAnimationFrame(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => cancelAnimationFrame(id);
  }, [pathname, hash]);

  return null;
};

export default ScrollManager;
