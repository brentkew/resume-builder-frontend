import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import BackToTop from "../common/BackToTop";
import ScrollManager from "../common/ScrollManager";
import { CookieProvider } from "../cookies/CookieControls";

const MainLayout = () => {
  return (
    <CookieProvider>
      <div className="flex min-h-screen flex-col bg-white">
        <ScrollManager />
        <Navbar />

        <main className="relative min-w-0 flex-1">
          <Outlet />
        </main>

        <Footer />

        <BackToTop />
      </div>
    </CookieProvider>
  );
};

export default MainLayout;
