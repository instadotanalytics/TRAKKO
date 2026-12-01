import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { getAdminProfile } from "../../services/adminService";

const ProtectedRoute = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;

    const verifyAdmin = async () => {
      const token = localStorage.getItem("trakko_admin_token");

      if (!token) {
        if (active) setChecking(false);
        return;
      }

      try {
        await getAdminProfile();

        if (active) {
          setIsAuthenticated(true);
        }
      } catch (error) {
        localStorage.removeItem("trakko_admin_token");
        localStorage.removeItem("trakko_admin");

        if (active) {
          setIsAuthenticated(false);
        }
      } finally {
        if (active) {
          setChecking(false);
        }
      }
    };

    verifyAdmin();

    return () => {
      active = false;
    };
  }, []);

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7FAFC]">
        <div className="text-center">
          <Loader2
            size={35}
            className="animate-spin text-[#0CA6B7] mx-auto"
          />
          <p className="text-sm text-[#536B89] mt-3">
            Verifying admin access...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;