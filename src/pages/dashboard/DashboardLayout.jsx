import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const DashboardLayout = () => {
  const { user } = useAuth();
  const isProvider = user.role === "provider";
  const tabs = [
    ["/dashboard", isProvider ? "Bookings" : "My bookings", true],
    ...(isProvider
      ? [
          ["/dashboard/services", "Services"],
          ["/dashboard/availability", "Availability"],
          ["/dashboard/profile", "Profile"],
        ]
      : []),
  ];
  return (
    <div>
      <h1 className="text-3xl font-bold">
        {isProvider ? "Your business" : "Your bookings"}
      </h1>
      <nav
        className="-mx-1 mt-5 flex gap-1 overflow-x-auto border-b border-sand-200 px-1"
        aria-label="Dashboard"
      >
        {tabs.map(([to, label, end]) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-semibold ${isActive ? "border-brand-700 text-brand-700" : "border-transparent text-stone-500 hover:text-stone-800"}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="pt-6">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
