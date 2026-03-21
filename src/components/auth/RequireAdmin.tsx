import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { isAdmin } from "@/lib/auth";

type RequireAdminProps = {
  children: ReactNode;
};

const RequireAdmin = ({ children }: RequireAdminProps) => {
  const location = useLocation();

  if (!isAdmin()) {
    return <Navigate to="/connexion" replace state={{ from: location.pathname }} />;
  }

  return children;
};

export default RequireAdmin;
