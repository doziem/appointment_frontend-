import { useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { SITE_NAME } from "../lib/format.js";
import { useEffect } from "react";
import Logo from "./Logo.jsx";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [menu, setMenu] = useState({ pathname, open: false });
  const open = menu.pathname === pathname && menu.open;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const toggleMenu = () =>
    setMenu({ pathname, open: !open });
  const closeMenu = () => setMenu({ pathname, open: false });

  const link = ({ isActive }) =>
    `rounded-md px-3 py-2 text-sm font-medium ${isActive ? "text-brand-700" : "text-stone-600 hover:text-stone-900"}`;

  const doLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 border-b border-sand-200 bg-sand-50/90 backdrop-blur">
        <div className="mx-auto flex w-[90%] items-center justify-between px-3 py-3 sm:w-[85%] sm:px-4 min-[770px]:max-[976px]:!w-[90%] min-[977px]:w-[85%] lg:w-[70%]">
          <Logo />
          <button
            className="rounded-md p-2 lg:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={toggleMenu}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path
                d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
              />
            </svg>
          </button>
          <nav
            className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-1 border-b border-sand-200 bg-sand-50 px-4 py-3 lg:static lg:flex lg:flex-row lg:items-center lg:border-0 lg:bg-transparent lg:p-0`}
          >
            <NavLink to="/providers" className={link} onClick={closeMenu}>
              Find a professional
            </NavLink>
            {user ? (
              <>
                <NavLink
                  to="/dashboard"
                  className={link}
                  onClick={closeMenu}
                >
                  {user.role === "provider" ? "My business" : "My bookings"}
                </NavLink>
                <span className="hidden px-2 text-sm text-stone-500 lg:inline">
                  Hi, {user.name.split(" ")[0]}
                </span>
                <button
                  onClick={doLogout}
                  className="btn-secondary btn-sm md:ml-2"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={link} onClick={closeMenu}>
                  Log in
                </NavLink>
                <Link to="/register" className="btn-primary btn-sm md:ml-1">
                  Sign up
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-[90%] flex-1 px-3 py-6 sm:w-[85%] sm:px-4 sm:py-8 min-[770px]:max-[976px]:!w-[90%] min-[977px]:w-[85%] lg:w-[70%]">
        <Outlet />
      </main>
      <footer className="border-t border-sand-200 py-6 text-center text-sm text-stone-500">
        © {new Date().getFullYear()} {SITE_NAME}. Book trusted professionals in
        minutes.
      </footer>
    </div>
  );
}
