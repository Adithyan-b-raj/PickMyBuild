import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useCursorHover } from "../../hooks/useCustomCursor";
import { useLenis } from "../../hooks/useLenis";

export function Nav() {
  const cursor = useCursorHover();
  const lenis = useLenis();
  const navigate = useNavigate();
  const location = useLocation();

  function scrollToSection(id: string) {
    if (location.pathname !== "/") {
      navigate("/");
      // wait for home page to mount before scrolling
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) lenis?.scrollTo(el);
      }, 100);
      return;
    }
    const el = document.getElementById(id);
    if (el) lenis?.scrollTo(el);
  }

  return (
    <header className="fixed top-0 left-0 z-50 flex w-full items-center justify-between px-6 py-5 md:px-12">
      <Link
        to="/"
        onMouseEnter={cursor.onMouseEnter}
        onMouseLeave={cursor.onMouseLeave}
        className="font-display text-xl tracking-widest text-offwhite uppercase"
      >
        PickMy<span className="text-crimson">Build</span>
      </Link>

      <nav className="hidden items-center gap-28 font-display text-sm uppercase tracking-widest text-chrome md:flex">
        <NavLink
          to="/builds"
          onMouseEnter={cursor.onMouseEnter}
          onMouseLeave={cursor.onMouseLeave}
          className={({ isActive }) =>
            `transition-colors hover:text-crimson ${isActive ? "text-crimson" : ""}`
          }
        >
          All Builds
        </NavLink>
        <button
          onClick={() => scrollToSection("collections")}
          onMouseEnter={cursor.onMouseEnter}
          onMouseLeave={cursor.onMouseLeave}
          className="transition-colors hover:text-crimson"
        >
          Collections
        </button>
        <NavLink
          to="/contact"
          onMouseEnter={cursor.onMouseEnter}
          onMouseLeave={cursor.onMouseLeave}
          className={({ isActive }) =>
            `transition-colors hover:text-crimson ${isActive ? "text-crimson" : ""}`
          }
        >
          Contact
        </NavLink>
      </nav>
    </header>
  );
}
