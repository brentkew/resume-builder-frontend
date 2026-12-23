
import { useEffect } from "react";
import { Link, Routes, Route } from "react-router-dom";

import MainLayout from "../components/layout/MainLayout";

import Home from "../pages/Home/Home";
import Templates from "../pages/Templates/Templates";
import About from "../pages/About/About";
import Features from "../pages/Features/Features";
import ResumeBuilderPage from "../pages/Product/ResumeBuilderPage";
import ATSCheckerPage from "../pages/Product/ATSCheckerPage";
import CareerPathPage from "../pages/Product/CareerPathPage";
import CoverLettersPage from "../pages/Product/CoverLettersPage";
import CareerToolsPage from "../pages/Product/CareerToolsPage";
import PricingPage from "../pages/Product/PricingPage";
import TermsPage from "../pages/Legal/TermsPage";
import PrivacyPage from "../pages/Legal/PrivacyPage";
import CookiesPage from "../pages/Legal/CookiesPage";
import WithdrawalPage from "../pages/Legal/WithdrawalPage";
import CancelPage from "../pages/Legal/CancelPage";

// const About = () => (
//   <div className="p-20 text-center">About page coming soon.</div>
// );

import { APP_LINKS, START_URL } from "../config/site";

// The contact form lives in the app (public page, no account needed): /contact forwards there.
const Contact = () => {
  useEffect(() => {
    window.location.replace(APP_LINKS.contact);
  }, []);
  return <div className="p-20 text-center text-slate-500">Opening the contact page…</div>;
};

const NotFound = () => (
  <section className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-24 text-center">
    <p className="text-sm font-bold uppercase tracking-widest text-blue-600">404</p>
    <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">This page doesn't exist.</h1>
    <p className="mt-3 max-w-md text-slate-500">It may have moved. Start from the home page or open the app.</p>
    <div className="mt-8 flex flex-wrap justify-center gap-3">
      <Link to="/" className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50">
        Go to home
      </Link>
      <a href={START_URL} className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white">
        Build my resume
      </a>
    </div>
  </section>
);

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/features" element={<Features />} />
        <Route path="/resume-builder" element={<ResumeBuilderPage />} />
        <Route path="/ats-checker" element={<ATSCheckerPage />} />
        <Route path="/cover-letters" element={<CoverLettersPage />} />
        <Route path="/career-tools" element={<CareerToolsPage />} />
        <Route path="/career-path" element={<CareerPathPage />} />
        <Route path="/pricing" element={<PricingPage />} />

        {/* Legal (public). Company details come from the API: see config/legal.js */}
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/cookies" element={<CookiesPage />} />
        <Route path="/withdrawal" element={<WithdrawalPage />} />
        <Route path="/cancel" element={<CancelPage />} />

        <Route path="*" element={<NotFound />} />

      </Route>
    </Routes>
  );
};

export default AppRoutes;
