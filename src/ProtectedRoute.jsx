import { useAuth, J, Navigate } from "./shared.jsx";
const ProtectedRoute = ({ children: e }) => {
  let { user: t, loading: n } = useAuth();
  return n ? (
    <div
      className={`min-h-screen flex items-center justify-center bg-slate-50`}
    >
      <div
        className={`w-12 h-12 border-4 border-[#0050A0] border-t-transparent rounded-full animate-spin`}
      />
    </div>
  ) : t ? (
    e
  ) : (
    <Navigate to={`/login`} />
  );
};
export default ProtectedRoute;
