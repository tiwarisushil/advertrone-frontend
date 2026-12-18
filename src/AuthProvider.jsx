import { API_BASE } from "./backend.js";
import { React, axios, J, AuthContext } from "./shared.jsx";
const AuthProvider = ({ children: e }) => {
  let [t, n] = React.useState(null),
    [r, i] = React.useState(!0);
  return (
    React.useEffect(() => {
      let e = localStorage.getItem(`userInfo`);
      (e && n(JSON.parse(e)), i(!1));
      let t = axios.interceptors.response.use(
        (e) => e,
        (e) => (
          e.response &&
            e.response.status === 401 &&
            (n(null), localStorage.removeItem(`userInfo`)),
          Promise.reject(e)
        ),
      );
      return () => {
        axios.interceptors.response.eject(t);
      };
    }, []),
    (
      <AuthContext.Provider
        value={{
          user: t,
          login: async (e, t) => {
            try {
              let { data: r } = await axios.post(`${API_BASE}/auth/login`, {
                email: e,
                password: t,
              });
              return (
                n(r),
                localStorage.setItem(`userInfo`, JSON.stringify(r)),
                {
                  success: !0,
                }
              );
            } catch (e) {
              return {
                success: !1,
                message: e.response?.data?.message || `Login failed`,
              };
            }
          },
          logout: () => {
            (n(null), localStorage.removeItem(`userInfo`));
          },
          loading: r,
        }}
      >
        {e}
      </AuthContext.Provider>
    )
  );
};
export default AuthProvider;
