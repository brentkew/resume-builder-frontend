import { Link } from "react-router-dom";

/**
 * One link for both kinds of targets:
 *   "/templates"              → a page of this website (React Router <Link>)
 *   "http://…" / "https://…"  → the app or another site (plain <a>, same tab)
 *   "#id"                     → an anchor on the current page
 */
const SmartLink = ({ to, children, ...props }) => {
  if (/^(https?:|mailto:|#)/.test(to)) {
    return (
      <a href={to} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link to={to} {...props}>
      {children}
    </Link>
  );
};

export default SmartLink;
