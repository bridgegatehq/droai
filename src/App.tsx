import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Expertise } from "@/sections/Expertise";
import { Experience } from "@/sections/Experience";
import { Safeguards } from "@/sections/Safeguards";
import { Field } from "@/sections/Field";
import { Research } from "@/sections/Research";
import { Books } from "@/sections/Books";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import { CvPage } from "@/pages/CvPage";
import { BookPage } from "@/pages/BookPage";

/* ------------------------------- Routing ---------------------------------- */

const lightSections = ["about", "expertise", "experience", "field", "books"];

/** Read the current path, supporting both pathname routes and #/hash routes. */
function readPath(): string {
  const hash = window.location.hash;
  if (hash.startsWith("#/")) return hash.slice(1);
  const p = window.location.pathname.replace(/\/index\.html?$/, "/").replace(/\.html?$/, "");
  return p === "" || p === "/" ? "/" : p;
}

function useRoute() {
  const [path, setPath] = useState(readPath());

  useEffect(() => {
    const sync = () => setPath(readPath());
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  return path;
}

/**
 * Intercepts same-origin internal links so the preserved routes
 * (`/`, `/cv`, `/books/climate-adaptation-for-kids`) work from one bundle.
 */
function useLinkHandler() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest?.("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("http") || href.startsWith("mailto:") || anchor.target === "_blank") return;

      // In-page anchors on the portfolio route, e.g. "/#about"
      if (href.startsWith("/#")) {
        e.preventDefault();
        const id = href.slice(2);
        if (readPath() !== "/") {
          window.history.pushState({}, "", "/");
          window.dispatchEvent(new PopStateEvent("popstate"));
          window.setTimeout(() => {
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 60);
        } else {
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }

      if (href === "/" || href === "/cv" || href.startsWith("/books")) {
        e.preventDefault();
        window.history.pushState({}, "", href);
        window.dispatchEvent(new PopStateEvent("popstate"));
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}

/* --------------------------- Header tone on scroll -------------------------- */

function useHeaderTone() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    const onScroll = () => {
      let isDark = true;
      for (const id of lightSections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= 84 && r.bottom > 84) {
          isDark = false;
          break;
        }
      }
      setDark(isDark);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return dark;
}

/* -------------------------------- Pages ----------------------------------- */

function Home() {
  const dark = useHeaderTone();
  return (
    <>
      <Header isDark={dark} />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Experience />
        <Safeguards />
        <Field />
        <Research />
        <Books />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}

export function App() {
  const path = useRoute();
  useLinkHandler();

  if (path.startsWith("/cv")) {
    return (
      <>
        <Header isDark={false} />
        <main className="bg-bone">
          <CvPage />
        </main>
        <Footer />
      </>
    );
  }

  if (path.startsWith("/books")) {
    return (
      <>
        <Header isDark={false} />
        <main className="bg-bone">
          <BookPage />
        </main>
        <Footer />
      </>
    );
  }

  return <Home />;
}
