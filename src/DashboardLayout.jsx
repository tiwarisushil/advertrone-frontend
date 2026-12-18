import {
  useAuth,
  useStaffRoles,
  React,
  useNavigate,
  useLocation,
  Il,
  ud,
  Ec,
  Hu,
  Bl,
  iu,
  nl,
  Sl,
  Qu,
  cl,
  mu,
  Eu,
  axios,
  Io,
  Cd,
  J,
  Bc,
  Hc,
  Qs,
  md as Component_md,
  En,
  Rc,
  Kl,
  Ql,
  Zs,
  Ou,
  wc as Component_wc,
  el as Component_el,
} from "./shared.jsx";
const DashboardLayout = ({ children: e }) => {
  let { user: t, logout: n } = useAuth(),
    {
      dashboardRolesWithHomeAccess: r,
      dashboardRolesWithLeadAccess: i,
      getStaffRoleLabel: a,
    } = useStaffRoles(),
    [o, s] = React.useState(window.innerWidth > 1024),
    [c, l] = React.useState(window.innerWidth > 1024),
    [u, d] = React.useState(!1),
    f = React.useRef(null),
    p = useNavigate(),
    m = useLocation();
  React.useEffect(() => {
    let e = () => {
      let e = window.innerWidth > 1024;
      (l(e), e || s(!1));
    };
    window.addEventListener(`resize`, e);
    let t = (e) => {
      f.current && !f.current.contains(e.target) && d(!1);
    };
    return (
      document.addEventListener(`mousedown`, t),
      () => {
        (window.removeEventListener(`resize`, e),
          document.removeEventListener(`mousedown`, t));
      }
    );
  }, []);
  let h = () => {
      (n(), p(`/login`));
    },
    g = [
      {
        name: `Home`,
        path: `/dashboard/stats`,
        icon: Il,
        roles: r,
      },
      {
        name: `Staff`,
        path: `/dashboard/staff`,
        icon: ud,
        roles: [`admin`],
      },
      {
        name: `Overall Leads`,
        path: `/dashboard/contacts`,
        icon: Ec,
        roles: [`admin`, `telecaller`],
      },
      {
        name: `Leads`,
        path: `/dashboard/leads`,
        icon: Hu,
        roles: i,
      },
      {
        name: `Task Management`,
        path: `/dashboard/tasks`,
        icon: Bl,
        roles: i,
        childrenFrom: `taskTypes`,
      },
      {
        name: `Inventory`,
        path: `/dashboard/inventory`,
        icon: iu,
        roles: [`admin`],
      },
      {
        name: `Estimations`,
        path: `/dashboard/estimations`,
        icon: nl,
        roles: i,
      },
      {
        name: `Quotations`,
        path: `/dashboard/quotations`,
        icon: Sl,
        roles: i,
      },
      {
        name: `Order View`,
        path: `/dashboard/orders`,
        icon: Qu,
        roles: i,
      },
      {
        name: `Payments`,
        path: `/dashboard/payments`,
        icon: cl,
        roles: i,
      },
      {
        name: `Invoices`,
        path: `/dashboard/invoices`,
        icon: mu,
        roles: i,
      },
      {
        name: `Product Price`,
        path: `/dashboard/product-prices`,
        icon: Eu,
        roles: [`admin`],
      },
      {
        name: `Settings`,
        path: `/dashboard/settings`,
        icon: Eu,
        roles: [`admin`],
      },
    ].filter((e) => e.roles.includes(t?.role)),
    _ = g.slice(0, 5),
    y = i.includes(t?.role),
    [b, x] = React.useState([]),
    [S, C] = React.useState({}),
    [w, T] = React.useState(() => m.pathname.startsWith(`/dashboard/tasks`));
  (React.useEffect(() => {
    m.pathname.startsWith(`/dashboard/tasks`) && T(!0);
  }, [m.pathname]),
    React.useEffect(() => {
      if (!t?.token || !y) return;
      let e = !1,
        n = async () => {
          try {
            let n = {
                Authorization: `Bearer ${t.token}`,
              },
              r = axios.get(`${Io}/tasks`, {
                headers: n,
              }),
              i =
                t.role === `admin`
                  ? axios.get(`${Io}/lead-tasks/summary`, {
                      headers: n,
                    })
                  : axios.get(`${Io}/lead-tasks/my-work`, {
                      headers: n,
                    }),
              [a, o] = await Promise.all([r, i]);
            if (e) return;
            if (
              (x(Cd(Array.isArray(a.data) ? a.data : [])), t.role === `admin`)
            )
              C(o.data?.counts || {});
            else {
              let e = {};
              for (let t of Array.isArray(o.data) ? o.data : []) {
                let n = t.task?._id;
                n && (e[n] = (e[n] || 0) + 1);
              }
              C(e);
            }
          } catch (e) {
            console.error(`Failed to load task types for navigation:`, e);
          }
        };
      return (
        n(),
        window.addEventListener(`lead-workflow-changed`, n),
        () => {
          ((e = !0), window.removeEventListener(`lead-workflow-changed`, n));
        }
      );
    }, [t?.token, t?.role, y, m.pathname]));
  let [E, D] = React.useState([]),
    [O, k] = React.useState(0),
    A = async () => {
      try {
        let e = {
            headers: {
              Authorization: `Bearer ${t.token}`,
            },
          },
          { data: n } = await axios.get(`${Io}/notifications`, e),
          r = Array.isArray(n) ? n : [];
        (D(r), k(r.filter((e) => !e.isRead).length));
      } catch (e) {
        console.error(`Failed to fetch notifications:`, e);
      }
    };
  React.useEffect(() => {
    if (t) {
      A();
      let e = setInterval(A, 6e4);
      return () => clearInterval(e);
    }
  }, [t]);
  let j = async () => {
      try {
        let e = {
          headers: {
            Authorization: `Bearer ${t.token}`,
          },
        };
        (await axios.patch(`${Io}/notifications/read-all`, {}, e), A());
      } catch (e) {
        console.error(e);
      }
    },
    M = (e) => {
      let t = Math.floor((new Date() - new Date(e)) / 1e3);
      if (t < 60) return `Just now`;
      let n = Math.floor(t / 60);
      if (n < 60) return `${n}m ago`;
      let r = Math.floor(n / 60);
      return r < 24 ? `${r}h ago` : new Date(e).toLocaleDateString(`en-GB`);
    };
  return (
    <div
      className={`min-h-screen bg-[#f0f7ff] flex font-sans selection:bg-[#0050A0]/10`}
    >
      <aside
        className={`
        fixed inset-y-0 left-0 z-[60] bg-white border-r border-slate-100 transition-all duration-300 flex flex-col
        ${o ? `w-64 translate-x-0` : `w-20 lg:w-20 -translate-x-full lg:translate-x-0`}
      `}
      >
        {c && (
          <button
            type={`button`}
            onClick={() => s((e) => !e)}
            aria-label={o ? `Collapse sidebar` : `Expand sidebar`}
            title={o ? `Collapse sidebar` : `Expand sidebar`}
            className={`hidden lg:flex absolute -right-3 top-[4.25rem] z-[70] h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-md transition-all hover:border-[#0050A0]/30 hover:text-[#0050A0] active:scale-95`}
          >
            {o ? <Bc className={`w-4 h-4`} /> : <Hc className={`w-4 h-4`} />}
          </button>
        )}
        <div
          className={`p-6 flex items-center gap-3 shrink-0 ${!o && c ? `justify-center px-3` : ``}`}
        >
          <img
            src={Qs}
            alt={`Logo`}
            className={`h-10 w-auto object-contain shrink-0`}
          />
          {o && (
            <div
              className={`flex flex-col truncate animate-in fade-in duration-500 min-w-0 flex-1`}
            >
              <span
                className={`text-lg font-bold text-[#1B3A6B] leading-none`}
              >{`ADVERTRONE`}</span>
              <span
                className={`text-[9px] font-bold text-[#E07000] uppercase tracking-wider mt-1 opacity-90`}
              >{`Solar Solutions`}</span>
            </div>
          )}
          {!c && o && (
            <button
              type={`button`}
              onClick={() => s(!1)}
              aria-label={`Close menu`}
              className={`ml-auto p-2 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors shrink-0`}
            >
              {<Component_md className={`w-5 h-5`} />}
            </button>
          )}
        </div>
        <nav
          className={`flex-1 px-4 py-4 space-y-1 overflow-y-auto custom-scrollbar`}
        >
          {g.map((e) => {
            let t = e.childrenFrom === `taskTypes`,
              n = m.pathname.startsWith(`/dashboard/tasks`),
              r = t ? n && m.pathname === e.path : m.pathname === e.path;
            if (t) {
              let t = (e) => `/dashboard/tasks/by-type/${e}`,
                i = (e) => m.pathname === t(e);
              return !o && c ? (
                <En
                  to={e.path}
                  title={e.name}
                  className={`
                      flex items-center gap-3 py-3 rounded-xl transition-all group px-0 justify-center
                      ${n ? `bg-[#0050A0] text-white shadow-md` : `text-slate-600 hover:bg-blue-50 hover:text-[#0050A0]`}
                    `}
                  key={e.path}
                >
                  {
                    <e.icon
                      className={`w-5 h-5 shrink-0 ${n ? `text-white` : `text-slate-500 group-hover:text-[#0050A0]`}`}
                    />
                  }
                </En>
              ) : (
                <div className={`space-y-0.5`} key={e.path}>
                  <div className={`flex items-center gap-1`}>
                    <En
                      to={e.path}
                      onClick={() => window.innerWidth <= 1024 && s(!1)}
                      className={`
                        flex flex-1 items-center gap-3 py-3 rounded-xl transition-all group min-w-0
                        ${o || !c ? `px-4` : `px-0 justify-center`}
                        ${r ? `bg-[#0050A0] text-white shadow-md` : n ? `text-[#0050A0] bg-blue-50/80` : `text-slate-600 hover:bg-blue-50 hover:text-[#0050A0]`}
                      `}
                    >
                      <e.icon
                        className={`w-5 h-5 shrink-0 ${r ? `text-white` : `text-slate-500 group-hover:text-[#0050A0]`}`}
                      />
                      {o && (
                        <span
                          className={`font-bold text-sm whitespace-nowrap tracking-tight truncate`}
                        >
                          {e.name}
                        </span>
                      )}
                    </En>
                    {o && b.length > 0 && (
                      <button
                        type={`button`}
                        onClick={() => T((e) => !e)}
                        aria-expanded={w}
                        aria-label={
                          w ? `Collapse task types` : `Expand task types`
                        }
                        className={`p-2 rounded-lg shrink-0 transition-colors ${n ? `text-[#0050A0] hover:bg-blue-100` : `text-slate-400 hover:bg-slate-100`}`}
                      >
                        <Rc
                          className={`w-4 h-4 transition-transform ${w ? `rotate-180` : ``}`}
                        />
                      </button>
                    )}
                  </div>
                  {o && w && b.length > 0 && (
                    <div
                      className={`ml-3 pl-3 border-l-2 border-slate-100 space-y-0.5 pb-1`}
                    >
                      {b.map((e) => {
                        let n = S[e._id] || 0;
                        return (
                          <En
                            to={t(e._id)}
                            onClick={() => window.innerWidth <= 1024 && s(!1)}
                            title={`${e.title}: ${n}`}
                            className={`
                            flex items-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-all
                            ${i(e._id) ? `bg-[#0050A0] text-white shadow-sm` : `text-slate-600 hover:bg-blue-50 hover:text-[#0050A0]`}
                          `}
                            key={e._id}
                          >
                            <span className={`truncate min-w-0`}>
                              {e.title}
                            </span>
                            <span
                              className={`ml-auto shrink-0 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full text-[10px] font-black tabular-nums leading-none ${i(e._id) ? `bg-white text-[#0050A0]` : `bg-[#0050A0]/10 text-[#0050A0]`}`}
                            >
                              {n}
                            </span>
                          </En>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }
            return (
              <En
                to={e.path}
                onClick={() => window.innerWidth <= 1024 && s(!1)}
                title={!o && c ? e.name : void 0}
                className={`
                  flex items-center gap-3 py-3 rounded-xl transition-all group
                  ${o || !c ? `px-4` : `px-0 justify-center`}
                  ${r ? `bg-[#0050A0] text-white shadow-md` : `text-slate-600 hover:bg-blue-50 hover:text-[#0050A0]`}
                `}
                key={e.path}
              >
                <e.icon
                  className={`w-5 h-5 shrink-0 ${r ? `text-white` : `text-slate-500 group-hover:text-[#0050A0]`}`}
                />
                {o && (
                  <span
                    className={`font-bold text-sm whitespace-nowrap tracking-tight`}
                  >
                    {e.name}
                  </span>
                )}
              </En>
            );
          })}
        </nav>
        <div className={`p-4 border-t border-slate-50`}>
          <div
            className={`flex items-center gap-3 p-3 bg-blue-50 rounded-xl mb-2 ${!o && c ? `justify-center` : ``}`}
          >
            <div
              className={`w-10 h-10 rounded-lg bg-[#0050A0] text-white flex items-center justify-center font-bold shadow-sm shrink-0`}
            >
              {t?.name?.charAt(0).toUpperCase()}
            </div>
            {o && (
              <div className={`flex flex-col min-w-0`}>
                <span className={`text-xs font-bold text-slate-900 truncate`}>
                  {t?.name}
                </span>
                <span
                  className={`text-[10px] text-[#E07000] font-bold uppercase tracking-wider`}
                >
                  {a(t?.role)}
                </span>
              </div>
            )}
          </div>
          <button
            type={`button`}
            onClick={h}
            title={!o && c ? `Logout` : void 0}
            className={`w-full flex items-center gap-3 py-3 text-slate-500 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all font-bold text-sm ${o || !c ? `px-4` : `justify-center px-0`}`}
          >
            <Kl className={`w-5 h-5 shrink-0`} />
            {o && <span>{`Logout`}</span>}
          </button>
        </div>
      </aside>
      {o && !c && (
        <div
          className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[55] lg:hidden`}
          onClick={() => s(!1)}
        />
      )}
      <main
        className={`flex-1 flex flex-col min-h-screen transition-all duration-300 min-w-0 
        ${o ? `lg:ml-64` : `lg:ml-20`}
      `}
      >
        <header
          className={`h-16 bg-white/80 backdrop-blur-md border-b border-slate-50 flex items-center justify-between px-4 lg:px-8 shrink-0 z-30 sticky top-0`}
        >
          <div className={`flex items-center gap-4`}>
            {!c && (
              <button
                type={`button`}
                onClick={() => s(!0)}
                aria-label={`Open menu`}
                className={`p-2 hover:bg-slate-50 rounded-lg text-slate-500 transition-all active:scale-95 lg:hidden`}
              >
                <Ql className={`w-5 h-5`} />
              </button>
            )}
            <div className={`lg:hidden flex items-center gap-2`}>
              <img src={Qs} alt={`Logo`} className={`h-7 w-auto`} />
              <span
                className={`font-black text-[#1B3A6B] text-sm tracking-tight`}
              >{`ADVERTRONE SOLAR SOLUTIONS`}</span>
            </div>
          </div>
          <div className={`flex items-center gap-2 lg:gap-4`}>
            <button
              onClick={() => {
                (navigator.clipboard.writeText(
                  `https://docs.google.com/forms/d/e/1FAIpQLSeJSI7f5MnTRX0lkYEH8LSwSmRImRoK_RE7yva0Uy3QuBBoqw/viewform`,
                ),
                  Zs.success(`Referral link copied to clipboard!`));
              }}
              className={`hidden items-center gap-2 bg-[#0050A0]/10 text-[#0050A0] px-4 py-2 rounded-xl font-bold text-xs hover:bg-[#0050A0] hover:text-white transition-all`}
            >
              <Ou className={`w-4 h-4`} />
              {`Refer & Earn`}
            </button>
            <div className={`relative`} ref={f}>
              <button
                onClick={() => d(!u)}
                className={`p-2 rounded-lg transition-all relative ${u ? `bg-[#0050A0] text-white` : `bg-blue-50 text-slate-400 hover:text-[#0050A0]`}`}
              >
                <Component_wc className={`w-5 h-5`} />
                <div
                  className={`absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#E07000] rounded-full border-2 border-white`}
                />
              </button>
              {u && (
                <div
                  className={`absolute right-0 mt-3 w-80 max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 overflow-hidden animate-in zoom-in-95 duration-200`}
                >
                  <div
                    className={`p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between`}
                  >
                    <h3
                      className={`text-xs font-black text-slate-900 uppercase tracking-widest`}
                    >{`Notifications`}</h3>
                    {O > 0 && (
                      <span
                        className={`px-2 py-0.5 bg-[#E07000] text-white text-[9px] font-bold rounded-full`}
                      >
                        {O}
                        {` New`}
                      </span>
                    )}
                  </div>
                  <div
                    className={`max-h-[350px] overflow-y-auto custom-scrollbar`}
                  >
                    {E.length > 0 ? (
                      E.map((e) => (
                        <div
                          className={`p-4 border-b border-slate-50 hover:bg-blue-50/30 transition-colors cursor-pointer flex gap-3 ${e.isRead ? `` : `bg-blue-50/30`}`}
                          key={e._id}
                        >
                          <div
                            className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${e.isRead ? `bg-slate-200` : `bg-[#E07000]`}`}
                          />
                          <div>
                            <p
                              className={`text-xs font-bold leading-tight ${e.isRead ? `text-slate-500` : `text-slate-900`}`}
                            >
                              {e.title}
                            </p>
                            <p
                              className={`text-[10px] text-slate-600 mt-1 font-medium`}
                            >
                              {e.message}
                            </p>
                            <p
                              className={`text-[8px] text-slate-400 mt-1 font-black uppercase tracking-tighter`}
                            >
                              {M(e.createdAt)}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className={`p-10 text-center text-slate-400`}>
                        <Component_wc
                          className={`w-8 h-8 mx-auto mb-2 opacity-10`}
                        />
                        <p
                          className={`text-[10px] font-bold uppercase tracking-widest`}
                        >{`No notifications yet`}</p>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={j}
                    className={`w-full py-3 text-[10px] font-black text-[#0050A0] uppercase tracking-widest hover:bg-blue-50 transition-colors border-t border-slate-50`}
                  >{`Mark All as Read`}</button>
                </div>
              )}
            </div>
            <div className={`h-8 w-[1px] bg-slate-100 hidden sm:block`} />
            <div
              className={`flex items-center gap-2 lg:gap-3 cursor-pointer group`}
              onClick={() => p(`/dashboard/stats`)}
            >
              <div className={`text-right hidden sm:block`}>
                <p
                  className={`text-xs font-black text-slate-900 leading-none mb-1 group-hover:text-[#0050A0] transition-colors`}
                >
                  {t?.name}
                </p>
                <p
                  className={`text-[10px] font-bold text-emerald-600 uppercase tracking-widest leading-none flex items-center justify-end gap-1`}
                >
                  <Component_el className={`w-1.5 h-1.5 fill-current`} />
                  {` Active`}
                </p>
              </div>
              <div
                className={`w-8 h-8 lg:w-9 lg:h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center font-black text-[#0050A0] text-xs lg:text-sm group-hover:bg-[#0050A0] group-hover:text-white transition-all shadow-sm`}
              >
                {t?.name?.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </header>
        <div className={`flex-1 p-4 lg:p-8 pb-24 lg:pb-8 overflow-x-hidden`}>
          <div className={`max-w-7xl mx-auto`}>{e}</div>
        </div>
        <nav
          className={`fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-100 flex items-center justify-around px-2 z-50 lg:hidden shadow-[0_-5px_20px_rgba(0,0,0,0.05)]`}
        >
          {_.map((e) => {
            let t =
              e.path === `/dashboard/tasks`
                ? m.pathname.startsWith(`/dashboard/tasks`)
                : m.pathname === e.path;
            return (
              <En
                to={e.path}
                className={`flex flex-col items-center gap-1 p-2 min-w-[64px] transition-all
                   ${t ? `text-[#0050A0]` : `text-slate-600`}
                 `}
                key={e.path}
              >
                <div
                  className={`p-1.5 rounded-lg transition-all ${t ? `bg-[#0050A0]/5 scale-110` : ``}`}
                >
                  {<e.icon className={`w-5 h-5`} />}
                </div>
                <span
                  className={`text-[9px] font-bold uppercase tracking-wider ${t ? `opacity-100` : `opacity-70`}`}
                >
                  {e.name === `Dashboard` ? `Home` : e.name}
                </span>
              </En>
            );
          })}
        </nav>
      </main>
    </div>
  );
};
export default DashboardLayout;
