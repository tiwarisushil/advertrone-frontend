import {
  useAuth,
  React,
  axios,
  Io,
  Lo,
  J,
  StaffRolesContext,
} from "./shared.jsx";
const StaffRolesProvider = ({ children: e }) => {
  let { user: t } = useAuth(),
    [n, r] = React.useState([]),
    [i, a] = React.useState(!0);
  React.useEffect(() => {
    if (!t?.token) {
      (r([]), a(!1));
      return;
    }
    let e = !1;
    return (
      (async () => {
        a(!0);
        try {
          let { data: n } = await axios.get(`${Io}/staff/roles`, {
            headers: {
              Authorization: `Bearer ${t.token}`,
            },
          });
          e || r(Array.isArray(n) ? n : []);
        } catch (t) {
          (console.error(`Failed to load staff roles`, t), e || r([]));
        } finally {
          e || a(!1);
        }
      })(),
      () => {
        e = !0;
      }
    );
  }, [t?.token]);
  let o = React.useMemo(() => n.map((e) => e.value), [n]),
    s = React.useMemo(() => o.filter((e) => e !== Lo), [o]),
    c = React.useMemo(() => [`admin`, ...s], [s]),
    l = React.useMemo(() => [`admin`, Lo, ...s], [s]),
    u = React.useCallback((e) => n.find((t) => t.value === e)?.label ?? e, [n]),
    d = React.useMemo(
      () => ({
        options: n,
        staffRoleValues: o,
        dashboardRolesWithLeadAccess: c,
        dashboardRolesWithHomeAccess: l,
        getStaffRoleLabel: u,
        loading: i,
      }),
      [n, o, c, l, u, i],
    );
  return <StaffRolesContext.Provider value={d}>{e}</StaffRolesContext.Provider>;
};
export default StaffRolesProvider;
