import { useEffect } from "react";
import { PRODUCT } from "../../config/site";

/** Sets the browser tab title for a page: "<title> — <product name>". */
const usePageTitle = (title) => {
  useEffect(() => {
    const previous = document.title;
    document.title = title ? `${title} — ${PRODUCT.name}` : previous;
    return () => {
      document.title = previous;
    };
  }, [title]);
};

export default usePageTitle;
