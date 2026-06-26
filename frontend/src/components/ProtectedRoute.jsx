import { Navigate } from "react-router-dom";
import useUserStore from "../store/useUserStore";

export function ProtectedRoute({ children }) {
  const user = useUserStore((state) => state.user);

  // If user is not logged in, redirect to login
  return user ? children : <Navigate to="/login" replace />;
}
