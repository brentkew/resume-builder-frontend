import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Link from "../../components/common/SmartLink";
import { PRODUCT, START_URL } from "../../config/site";
import { LOOKS } from "../../config/templateCounts";
import { TEMPLATES } from "./templatesData";
import {
  Search,
  SlidersHorizontal,
  ArrowRight,
  Eye,
  Sparkles,
  Check,
  X,
  ChevronDown,
  FileText,
  BriefcaseBusiness,
  Columns2,
  RectangleVertical,
  Image,
  ImageOff,
} from "lucide-react";

/*
 * The real templates of the app. templatesData.js and public/resume-templates/ are generated from
 * the app by scripts/sync-templates.py — run it again after adding a template to the app.
 */
const categories = ["All", ...new Set(TEMPLATES.map((template) => template.category))];

const LAYOUT_LABELS = {
  "one-column": { label: "One column", icon: RectangleVertical },
  "two-column": { label: "Two columns", icon: Columns2 },
};

// Filters (all combine: e.g. 2 columns + photo + Timeline). Same options as the app's Templates page.
const PHOTO_OPTIONS = [
  { id: "any", label: "All" },
  { id: "with", label: "Photo", chip: "With photo", icon: Image },
  { id: "without", label: "None", chip: "No photo", icon: ImageOff },
];

const COLUMN_OPTIONS = [
  { id: "any", label: "All" },
  { id: "one-column", label: "1 col", icon: RectangleVertical },
  { id: "two-column", label: "2 col", icon: Columns2 },
];

const STYLE_TAGS = [
  { id: "timeline", label: "Timeline" },
  { id: "sidebar", label: "Colored sidebar" },
  { id: "color-header", label: "Color header" },
  { id: "ats-friendly", label: "ATS-friendly" },
  { id: "monogram", label: "Monogram" },
].filter((tag) => TEMPLATES.some((template) => template.tags?.includes(tag.id)));

const hasTag = (template, tag) => Array.isArray(template.tags) && template.tags.includes(tag);

const DEFAULT_FILTERS = { category: "All", search: "", photo: "any", columns: "any", tags: [] };

/** Small segmented toggle (Photo / Columns). */
function Toggle({ label, options, value, onChange }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex h-10 items-center rounded-xl bg-slate-100 p-1">
      <span className="px-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">{label}</span>
      {options.map((option) => {
        const active = value === option.id;
        const Icon = option.icon;
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option.id)}
            className={`inline-flex h-full items-center gap-1 whitespace-nowrap rounded-lg px-2.5 text-[13px] font-medium transition ${
              active ? "bg-white text-blue-700 shadow-sm" : "text-slate-500 hover:text-slate-900"
            }`}
          >
            {Icon && <Icon size={14} />}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

/** "Style" menu: several styles at once (a template must have all of them). */
function StyleMenu({ selected, onToggle }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (event) => ref.current && !ref.current.contains(event.target) && setOpen(false);
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className={`inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-[13px] font-medium transition ${
          selected.length
            ? "border-blue-200 bg-blue-50 text-blue-700"
            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
        }`}
      >
        <Sparkles size={15} className={selected.length ? "text-blue-600" : "text-slate-400"} />
        {selected.length ? `Style · ${selected.length}` : "Style"}
        <ChevronDown size={14} className="opacity-60" />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-30 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
          {STYLE_TAGS.map((tag) => {
            const checked = selected.includes(tag.id);
            const count = TEMPLATES.filter((template) => hasTag(template, tag.id)).length;
            return (
              <button
                key={tag.id}
                type="button"
                role="menuitemcheckbox"
                aria-checked={checked}
                onClick={() => onToggle(tag.id)}
                className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                    checked ? "border-blue-600 bg-blue-600 text-white" : "border-slate-300"
                  }`}
                >
                  {checked && <Check size={11} strokeWidth={3} />}
                </span>
                <span className="flex-1">{tag.label}</span>
                <span className="text-xs tabular-nums text-slate-400">{count}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ResumePreview({ template, eager = false }) {
  return (
    <img
      src={template.preview}
      alt={`${template.name} resume template`}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className="h-full w-full bg-slate-50 object-cover object-top"
    />
  );
}

function Templates() {
  // A link can open the page on one category: /templates?category=EuroPass#gallery
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState(() => {
    const category = searchParams.get("category");
    return categories.includes(category) ? { ...DEFAULT_FILTERS, category } : DEFAULT_FILTERS;
  });
  const [sortBy, setSortBy] = useState("featured");

  const setFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value }));
  const toggleTag = (tag) =>
    setFilters((current) => ({
      ...current,
      tags: current.tags.includes(tag) ? current.tags.filter((t) => t !== tag) : [...current.tags, tag],
    }));
  const clearFilters = () => setFilters(DEFAULT_FILTERS);

  const { category: activeCategory, search: searchQuery } = filters;
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const filteredTemplates = useMemo(() => {
    let result = TEMPLATES.filter((template) => {
      const matchesCategory =
        activeCategory === "All" ||
        template.category === activeCategory;

      const query = searchQuery.trim().toLowerCase();

      const matchesSearch =
        !query ||
        template.name.toLowerCase().includes(query) ||
        template.category.toLowerCase().includes(query) ||
        template.description.toLowerCase().includes(query);

      const withPhoto = hasTag(template, "photo");
      const matchesPhoto =
        filters.photo === "any" || (filters.photo === "with" ? withPhoto : !withPhoto);
      const matchesColumns = filters.columns === "any" || template.layout === filters.columns;
      const matchesStyles = filters.tags.every((tag) => hasTag(template, tag));

      return matchesCategory && matchesSearch && matchesPhoto && matchesColumns && matchesStyles;
    });

    if (sortBy === "name") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "one-column" || sortBy === "two-column") {
      result = [...result].sort((a, b) => Number(b.layout === sortBy) - Number(a.layout === sortBy));
    }

    return result;
  }, [filters, activeCategory, searchQuery, sortBy]);

  // Filters in use, as chips next to the count (category + search show in their own controls).
  const chips = [
    filters.photo !== "any" && {
      key: "photo",
      group: "Photo",
      label: PHOTO_OPTIONS.find((o) => o.id === filters.photo)?.chip,
      onRemove: () => setFilter("photo", "any"),
    },
    filters.columns !== "any" && {
      key: "columns",
      group: "Columns",
      label: COLUMN_OPTIONS.find((o) => o.id === filters.columns)?.label,
      onRemove: () => setFilter("columns", "any"),
    },
    ...filters.tags.map((tag) => ({
      key: `tag-${tag}`,
      group: "Style",
      label: STYLE_TAGS.find((t) => t.id === tag)?.label || tag,
      onRemove: () => toggleTag(tag),
    })),
  ].filter(Boolean);

  const hasFilters = chips.length > 0 || activeCategory !== "All" || searchQuery.trim() !== "";

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-br from-[#F0F7FF] via-white to-[#ECFAFC] px-4 pb-14 pt-20 sm:pb-16 sm:pt-24">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-cyan-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
            <Sparkles size={15} />
            {LOOKS.resume} templates from {PRODUCT.resumeTemplates} professional designs
          </div>

          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Find the perfect resume
            <span className="block bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              for your next opportunity
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Every template here is live in the editor. Pick a design, change
            fonts, colours and layout anytime, and switch templates without
            losing a single word.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-sm text-slate-600">
            <span className="flex items-center gap-2">
              <Check size={16} className="text-blue-600" />
              ATS-friendly layouts
            </span>
            <span className="flex items-center gap-2">
              <Check size={16} className="text-blue-600" />
              Easy customization
            </span>
            <span className="flex items-center gap-2">
              <Check size={16} className="text-blue-600" />
              Professional designs
            </span>
          </div>
        </div>
      </section>

      {/* Template Gallery */}
      <section id="gallery" className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
                <FileText size={16} />
                TEMPLATE COLLECTION
              </span>

              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Explore resume templates
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
                Choose a layout that matches your experience, industry,
                and personal style.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-3 py-2.5 sm:self-auto">
              <SlidersHorizontal size={16} className="text-slate-500" />

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort templates"
                className="cursor-pointer bg-transparent text-sm font-medium text-slate-700 outline-none"
              >
                <option value="featured">Featured</option>
                <option value="name">Name: A–Z</option>
                <option value="one-column">One column first</option>
                <option value="two-column">Two columns first</option>
              </select>

              <ChevronDown size={15} className="text-slate-400" />
            </div>
          </div>

          {/* Categories */}
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setFilter("category", category)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  activeCategory === category
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/15"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Filters: search + Photo / Columns / Style — they all combine */}
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <label className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setFilter("search", e.target.value)}
                placeholder="Search templates"
                aria-label="Search resume templates"
                className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
              />
            </label>

            <Toggle label="Photo" options={PHOTO_OPTIONS} value={filters.photo} onChange={(value) => setFilter("photo", value)} />
            <Toggle label="Columns" options={COLUMN_OPTIONS} value={filters.columns} onChange={(value) => setFilter("columns", value)} />
            <StyleMenu selected={filters.tags} onToggle={toggleTag} />
          </div>

          <div className="mb-5 flex min-h-8 flex-wrap items-center gap-x-3 gap-y-2">
            <p aria-live="polite" className="text-sm text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-900">
                {filteredTemplates.length}
              </span>{" "}
              {filteredTemplates.length === 1 ? "template" : "templates"}
            </p>

            {chips.length > 0 && (
              <div aria-label="Filters in use" className="flex flex-wrap items-center gap-1.5">
                {chips.map((chip) => (
                  <span
                    key={chip.key}
                    title={`${chip.group}: ${chip.label}`}
                    className="inline-flex items-center gap-0.5 rounded-full bg-blue-50 py-0.5 pl-2.5 pr-0.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200"
                  >
                    {chip.label}
                    <button
                      type="button"
                      onClick={chip.onRemove}
                      aria-label={`Remove ${chip.group} filter: ${chip.label}`}
                      className="flex h-5 w-5 items-center justify-center rounded-full text-blue-400 transition hover:bg-blue-200 hover:text-blue-700"
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="ml-auto text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Clear filters
              </button>
            )}
          </div>

          {/* Cards */}
          {filteredTemplates.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredTemplates.map((template) => (
                <article
                  key={template.id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/10"
                >
                  <div className="relative aspect-[210/297] overflow-hidden border-b border-slate-100">
                    <ResumePreview template={template} />

                    <div className="absolute inset-0 flex items-center justify-center bg-slate-950/0 opacity-0 transition duration-300 group-hover:bg-slate-950/35 group-hover:opacity-100">
                      <button
                        type="button"
                        onClick={() => setSelectedTemplate(template)}
                        className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-lg transition hover:bg-blue-50"
                      >
                        <Eye size={17} />
                        Preview template
                      </button>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <h3 className="font-bold text-slate-900">
                        {template.name}
                      </h3>

                      {LAYOUT_LABELS[template.layout] && (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                          {(() => {
                            const LayoutIcon = LAYOUT_LABELS[template.layout].icon;
                            return <LayoutIcon size={12} />;
                          })()}
                          {LAYOUT_LABELS[template.layout].label}
                        </span>
                      )}
                    </div>

                    <p className="mb-4 line-clamp-2 text-sm leading-5 text-slate-500">
                      {template.description}
                    </p>

                    <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="text-xs font-medium text-slate-500">
                        {template.category}
                      </span>

                      <Link
                        to={START_URL}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition hover:gap-2.5 hover:text-blue-700"
                      >
                        Use template
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Search size={25} />
              </div>

              <h3 className="text-lg font-bold text-slate-900">
                No templates found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Try another search term, or remove a filter.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0F172A] via-[#172554] to-[#164E63] px-4 py-16 sm:py-20">
        <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-cyan-300">
            <BriefcaseBusiness size={26} />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to build your next resume?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-blue-100/75 sm:text-base">
            Choose your favorite template and let AI help you create a
            professional resume that gets noticed.
          </p>

          <Link
            to={START_URL}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-blue-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
          >
            Build my resume
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* Preview Modal */}
      {selectedTemplate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedTemplate(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedTemplate.name} preview`}
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedTemplate(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X size={20} />
            </button>

            <div className="mb-5 pr-10">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Template preview
              </span>

              <h3 className="mt-1 text-xl font-bold text-slate-900">
                {selectedTemplate.name}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {selectedTemplate.description}
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200">
              <img
                src={selectedTemplate.preview}
                alt={`${selectedTemplate.name} resume template, full page`}
                className="h-auto w-full"
              />
            </div>

            <Link
              to={START_URL}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Use this template
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Templates;
