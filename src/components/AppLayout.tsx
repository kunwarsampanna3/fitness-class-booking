import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import ErrorBoundary from "./ErrorBoundary";
import Footer from "./Footer";
import Navbar from "./Navbar";
import Notice from "./Notice";

export default function AppLayout() {
  const mainRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <button type="button" className="skip-link" onClick={() => mainRef.current?.focus()}>
        Skip to main content
      </button>
      <Navbar />
      <main ref={mainRef} tabIndex={-1} className="container py-4 page-shell">
        <ErrorBoundary key={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Notice />
      <Footer />
    </>
  );
}
