import "./App.css";
import { Route, Routes } from "react-router-dom";
import Layout from "./component/Layout.jsx";
import Home from "./pages/Home.jsx";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import NotFound from "./pages/NotFound.jsx";
import Providers from "./pages/Providers.jsx";
import ProviderDetail from "./pages/ProviderDetail.jsx";
import DashboardLayout from "./pages/dashboard/DashboardLayout.jsx";
import ProtectedRoute from "./component/ProtectedRoute.jsx";
import Appointments from "./pages/dashboard/Appointments.jsx";
import Services from "./pages/dashboard/Services.jsx";
import Availability from "./pages/dashboard/Availability.jsx";
import Profile from "./pages/dashboard/Profile.jsx";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="providers" element={<Providers />} />
        <Route path="providers/:id" element={<ProviderDetail />} />
        <Route
          path="dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Appointments />} />
          <Route
            path="services"
            element={
              <ProtectedRoute role="provider">
                <Services />
              </ProtectedRoute>
            }
          />
          <Route
            path="availability"
            element={
              <ProtectedRoute role="provider">
                <Availability />
              </ProtectedRoute>
            }
          />
          <Route
            path="profile"
            element={
              <ProtectedRoute role="provider">
                <Profile />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
