import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  BriefcaseBusiness,
  ChevronDown,
  FileSearch,
  FileText,
  Mail,
  Menu,
  Route,
  Search,
  Sparkles,
  UserRoundSearch,
  WandSparkles,
  X,
} from "lucide-react";

import logo from "../../assets/logo/logo.jpg";
import SmartLink from "../common/SmartLink";
import { APP_LINKS, PRODUCT, START_URL } from "../../config/site";
import { LOOKS } from "../../config/templateCounts";

const navLinks = [
  { name: "Features", path: "/features" },
  { name: "Templates", path: "/templates" },
  { name: "Pricing", path: "/pricing" },
  { name: "About", path: "/about" },
  { name: "Contact", path: APP_LINKS.contact },
];

const productGroups = [
  {
    title: "Build",
    items: [
      { name: "Resume builder", description: "Write, design and download your resume.", path: "/resume-builder", icon: Sparkles },
      { name: "Cover letters", description: `${PRODUCT.coverLetterTemplates} designs in any colour, matching your resume.`, path: "/cover-letters", icon: Mail },
      { name: "Templates", description: `${LOOKS.resume} ATS-friendly templates from ${PRODUCT.resumeTemplates} designs.`, path: "/templates", icon: FileText },
    ],
  },
  {
    title: "Get the job",
    items: [
      { name: "ATS checker", description: "Score your resume against a job ad.", path: "/ats-checker", icon: FileSearch },
      { name: "Tailor to a job", description: "AI rewrites your resume for one job.", path: "/career-tools", icon: WandSparkles },
      { name: "LinkedIn analyzer", description: "Score your profile, get clear fixes.", path: "/career-tools", icon: UserRoundSearch },
      { name: "Career Path", description: "Paths that fit your resume, plus a 6-week plan.", path: "/career-path", icon: Route },
      { name: "Job tracker", description: "Every application in one place.", path: "/career-tools", icon: BriefcaseBusiness },
      { name: "Find jobs", description: "Search jobs that fit your resume.", path: "/career-tools", icon: Search, soon: true },
    ],
  },
];

const isExternal = (path) => /^https?:/.test(path);

const linkClass = ({ isActive }) =>
  `text-[14px] font-medium transition-colors ${isActive ? "text-ink" : "text-ink-soft hover:text-ink"}`;

const ProductItem = ({ item, onClick, compact = false }) => {
  const Icon = item.icon;
  return (
    <SmartLink
      to={item.path}
      onClick={onClick}
      className={`flex gap-3 rounded-lg transition-colors hover:bg-paper ${compact ? "px-2 py-2.5" : "p-3"}`}
    >
      <Icon size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-ink-soft" />
      <span className="min-w-0">
        <span className="flex items-center gap-2 text-[14px] font-semibold text-ink">
          {item.name}
          {item.soon && <span className="text-[11px] font-medium text-ink-soft">· Coming soon</span>}
        </span>
        {!compact && <span className="mt-0.5 block text-[13px] leading-snug text-ink-soft">{item.description}</span>}
      </span>
    </SmartLink>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const productRef = useRef(null);

  const closeMenu = () => {
    setIsOpen(false);
    setProductOpen(false);
  };

  useEffect(() => {
    const onPointer = (event) => {
      if (productRef.current && !productRef.current.contains(event.target)) setProductOpen(false);
    };
    const onKey = (event) => event.key === "Escape" && closeMenu();
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <nav className="container flex h-[72px] items-center justify-between gap-6">
        <Link to="/" onClick={closeMenu} aria-label={`${PRODUCT.name} home`} className="flex h-[64px] w-[150px] shrink-0 items-center overflow-hidden">
          <img src={logo} alt={PRODUCT.name} className="block" />
        </Link>

        {/* Desktop */}
        <div className="hidden flex-1 items-center gap-8 lg:flex">
          <div
            ref={productRef}
            className="relative"
            onMouseEnter={() => setProductOpen(true)}
            onMouseLeave={() => setProductOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProductOpen((open) => !open)}
              aria-expanded={productOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1 text-[14px] font-medium transition-colors ${
                productOpen ? "text-ink" : "text-ink-soft hover:text-ink"
              }`}
            >
              Product
              <ChevronDown size={15} className={`transition-transform ${productOpen ? "rotate-180" : ""}`} />
            </button>

            <div
              className={`absolute left-0 top-full w-[640px] pt-4 transition duration-150 ${
                productOpen ? "visible opacity-100" : "invisible opacity-0"
              }`}
            >
              <div className="grid grid-cols-[1fr_1.15fr] gap-2 rounded-xl border border-line bg-white p-3 shadow-[0_16px_40px_-12px_rgba(14,26,43,0.18)]">
                {productGroups.map((group) => (
                  <div key={group.title}>
                    <p className="px-3 pb-1 pt-2 text-[12px] font-semibold uppercase tracking-wider text-ink-soft/80">
                      {group.title}
                    </p>
                    {group.items.map((item) => (
                      <ProductItem key={item.name} item={item} onClick={closeMenu} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {navLinks.map((link) =>
            isExternal(link.path) ? (
              <a key={link.name} href={link.path} className={linkClass({ isActive: false })}>
                {link.name}
              </a>
            ) : (
              <NavLink key={link.name} to={link.path} className={linkClass}>
                {link.name}
              </NavLink>
            )
          )}
        </div>

        <div className="hidden items-center gap-6 lg:flex">
          <a href={APP_LINKS.signIn} className="text-[14px] font-medium text-ink-soft transition-colors hover:text-ink">
            Sign in
          </a>
          <a
            href={START_URL}
            className="rounded-lg bg-ink px-4 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1b2a40]"
          >
            Create resume
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink lg:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile */}
      <div
        id="mobile-navigation"
        className={`grid bg-white transition-all duration-300 lg:hidden ${
          isOpen ? "grid-rows-[1fr] border-t border-line" : "pointer-events-none grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="container py-4">
            {productGroups.map((group) => (
              <div key={group.title} className="border-b border-line pb-3 pt-2">
                <p className="px-2 pb-1 text-[12px] font-semibold uppercase tracking-wider text-ink-soft/80">{group.title}</p>
                {group.items.map((item) => (
                  <ProductItem key={item.name} item={item} onClick={closeMenu} compact />
                ))}
              </div>
            ))}

            <div className="flex flex-col py-2">
              {navLinks.map((link) => (
                <SmartLink
                  key={link.name}
                  to={link.path}
                  onClick={closeMenu}
                  className="px-2 py-2.5 text-[15px] font-medium text-ink"
                >
                  {link.name}
                </SmartLink>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-line pt-4">
              <a href={APP_LINKS.signIn} className="rounded-lg border border-line px-4 py-3 text-center text-[15px] font-semibold text-ink">
                Sign in
              </a>
              <a href={START_URL} className="rounded-lg bg-ink px-4 py-3 text-center text-[15px] font-semibold text-white">
                Create resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
