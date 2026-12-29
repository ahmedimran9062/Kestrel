import { Routes, Route } from "react-router-dom";
import PublicLayout from "./components/layout/publicLayout/PublicLayout";
import AppLayout from "./components/layout/appLayout/AppLayout";
import Home from "./pages/home/Home";
import Track from "./pages/track/Track";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Dashboard from "./pages/dashboard/Dashboard";
import CreateShipment from "./pages/createShipment/CreateShipment";
import Admin from "./pages/Admin";
import NotFound from "./pages/notFound/NotFound";
import PublicRoute from "./components/routes/PublicRoute";
import PrivateRoute from "./components/routes/PrivateRoute";
import AuthLayout from "./components/layout/authLayout/AuthLayout";
function App() {
  return (
    <Routes>
      <Route path="*" element={<NotFound />} />

      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/track" element={<Track />} />
        <Route path="/track/:trackingId" element={<Track />} />
        <Route element={<PublicRoute />}></Route>
      </Route>
      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
      </Route>
      <Route element={<PrivateRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/new" element={<CreateShipment />} />

          <Route element={<PrivateRoute adminOnly />}>
            <Route path="/admin" element={<Admin />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
