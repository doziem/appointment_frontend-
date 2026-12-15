import { useState } from "react";
import {
    Link,
    NavLink,
    Outlet,
    useLocation,
    useNavigate,
} from "react-router-dom";
import { useAuth } from "../context/AuthProvider.jsx";
import { SITE_NAME } from "../lib/format.js";
import { useEffect } from "react";
import Logo from "./Logo.jsx";



export default function Layout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const [open, setOpen] = useState(false);

    useEffect(() => {
        setOpen(false);
        window.scrollTo(0, 0);
    }, [pathname]);

    const link = ({ isActive }) =>
        `rounded-md px-3 py-2 text-sm font-medium ${isActive ? "text-brand-700" : "text-stone-600 hover:text-stone-900"}`;

    const doLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <div className="flex min-h-screen flex-col">
            <header className="sticky top-0 z-30 border-b border-sand-200 bg-sand-50/90 backdrop-blur">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                    <Logo />
                    <button
                        className="rounded-md p-2 md:hidden"
                        aria-label="Menu"
                        aria-expanded={open}
                        onClick={() => setOpen(!open)}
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
                        className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-1 border-b border-sand-200 bg-sand-50 px-4 py-3 md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0`}
                    >
                        <NavLink to="/providers" className={link}>
                            Find a professional
                        </NavLink>
                        {user ? (
                            <>
                                <NavLink to="/dashboard" className={link}>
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
                                <NavLink to="/login" className={link}>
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
            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
                <Outlet />
            </main>
            <footer className="border-t border-sand-200 py-6 text-center text-sm text-stone-500">
                © {new Date().getFullYear()} {SITE_NAME}. Book trusted professionals in
                minutes.
            </footer>
        </div>
    );
}
