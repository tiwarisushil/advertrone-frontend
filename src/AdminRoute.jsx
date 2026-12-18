import { useAuth, J, Navigate } from "./shared.jsx";
const AdminRoute = ({ children: e }) => {
  let { user: t } = useAuth();
  return t?.role === `admin` ? e : <Navigate to={`/dashboard/stats`} />;
};
export default AdminRoute;
