import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import NavigationLoader from "../components/NavigationLoader";

const AuthLayout = () => {
  return (
    <div>
      <NavigationLoader />
      <Navbar />
      <Outlet />
    </div>
  );
};

export default AuthLayout;
