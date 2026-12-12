import { useMemo, useState } from "react";
import Link from "../../components/common/SmartLink";
import { PRODUCT, START_URL } from "../../config/site";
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
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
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

      return matchesCategory && matchesSearch;
    });

    if (sortBy === "name") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "one-column" || sortBy === "two-column") {
      result = [...result].sort((a, b) => Number(b.layout === sortBy) - Number(a.layout === sortBy));
    }

    return result;
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-blue-100 bg-gradient-to-br from-[#F0F7FF] via-white to-[#ECFAFC] px-4 pb-14 pt-20 sm:pb-16 sm:pt-24">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-cyan-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
            <Sparkles size={15} />
            {PRODUCT.resumeTemplates} professionally designed templates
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

      {/* Sticky Search Bar - outside the hero */}
      <div className="sticky top-20 z-40 border-b border-slate-200 bg-white/95 px-4 py-3 shadow-sm backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl items-center gap-3 rounded-xl border border-slate-200 bg-white p-2 transition focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-50">
          <Search className="ml-2 shrink-0 text-slate-400" size={19} />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search resume templates..."
            aria-label="Search resume templates"
            className="min-w-0 flex-1 bg-transparent py-2 text-sm text-slate-700 outline-none placeholder:text-slate-400"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X size={17} />
            </button>
          )}

          <span className="hidden rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white sm:inline-flex">
            Search
          </span>
        </div>
      </div>

      {/* Template Gallery */}
      <section className="px-4 py-16 sm:py-20">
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
                onClick={() => setActiveCategory(category)}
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

          <div className="mb-5 flex items-center justify-between">
            <p className="text-sm text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-900">
                {filteredTemplates.length}
              </span>{" "}
              {filteredTemplates.length === 1 ? "template" : "templates"}
            </p>

            {(activeCategory !== "All" || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
                className="text-sm font-semibold text-blue-600 hover:text-blue-700"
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
                Try another search term or choose a different category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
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
