import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import cv from "../data/cv.json";

const filled = (v) => (Array.isArray(v) ? v.length > 0 : !!v);

const navItems = [
  { id: "about", label: "About", show: filled(cv.general.profile) },
  { id: "experience", label: "Experience", show: filled(cv.experience) },
  { id: "education", label: "Education", show: filled(cv.education) },
  { id: "publications", label: "Publications", show: filled(cv.publications) },
  { id: "conferences", label: "Conferences", show: filled(cv.conferences) },
  { id: "projects", label: "Projects", show: filled(cv.projects) },
  { id: "awards", label: "Awards", show: filled(cv.awards) },
  { id: "certifications", label: "Certifications", show: filled(cv.certifications) },
  { id: "skills", label: "Skills", show: Object.keys(cv.skills || {}).length > 0 },
].filter((i) => i.show);

export default function Nav() {
  const { pathname } = useRouter();
  const onHome = pathname === "/";
  const onBlog = pathname.startsWith("/blog");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    setOpen(false);
    if (!onHome) {
      setActive("");
      return;
    }
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    navItems.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [pathname, onHome]);

  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link href="/" className="brand">{cv.general.name}</Link>

        <button
          className="nav-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>

        <ul className={`nav-links ${open ? "open" : ""}`}>
          {navItems.map((i) => (
            <li key={i.id}>
              <Link
                href={`/#${i.id}`}
                className={active === i.id ? "active" : ""}
                onClick={() => setOpen(false)}
              >
                {i.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/blog/" className={`nav-blog ${onBlog ? "active" : ""}`}>
              Blog
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
