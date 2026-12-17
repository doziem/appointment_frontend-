import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const DashboardLayout = () => {
  const { user } = useAuth();
  return (
    <div className="dashboard">
      <header>
        <h1>Dashboard</h1>
        <p>Welcome, {user?.name}!</p>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
