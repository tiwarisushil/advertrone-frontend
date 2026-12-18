import {
  useStaffRoles,
  React,
  useAuth,
  useNavigate,
  axios,
  Io,
  Y,
  J,
  Hl,
  Ic,
  od as Component_od,
  Su,
  id as Component_id,
  Au,
  uu as Component_uu,
  Mu,
  Ju,
  Jl,
  Bc,
  Hc,
  ud as Component_ud,
  md as Component_md,
  ml as Component_ml,
  gl as Component_gl,
  Dd,
} from "./shared.jsx";
const Staff = () => {
  let { options: e, getStaffRoleLabel: t } = useStaffRoles(),
    [n, r] = React.useState([]),
    [i, a] = React.useState(!0),
    [o, s] = React.useState(!1),
    [c, l] = React.useState(!1),
    [u, d] = React.useState(``),
    [f, p] = React.useState(1),
    { user: m } = useAuth(),
    h = useNavigate(),
    [g, _] = React.useState([]),
    [y, b] = React.useState(!1),
    [x, S] = React.useState(`existing`),
    [C, w] = React.useState(``),
    [T, E] = React.useState({
      name: ``,
      email: ``,
      phone: ``,
      district: ``,
      password: ``,
      role: `staff`,
    }),
    [D, O] = React.useState(!1),
    [k, A] = React.useState({
      isOpen: !1,
      title: ``,
      message: ``,
      onConfirm: () => {},
    }),
    j = async () => {
      try {
        let e = {
            headers: {
              Authorization: `Bearer ${m.token}`,
            },
          },
          { data: t } = await axios.get(`${Io}/staff`, e);
        (r(Array.isArray(t) ? t : []),
          Array.isArray(t) ||
            Y.error(
              `Invalid staff data from server. Check API URL and restart the dev server.`,
            ));
      } catch (e) {
        (console.error(e), r([]));
      } finally {
        a(!1);
      }
    };
  React.useEffect(() => {
    j();
  }, []);
  let M = async () => {
    b(!0);
    let e = {
        headers: {
          Authorization: `Bearer ${m.token}`,
        },
      },
      t = Io,
      r = () =>
        [...new Set(n.map((e) => e.district).filter(Boolean))]
          .sort((e, t) => e.localeCompare(t))
          .map((e) => ({
            _id: e,
            name: e,
          }));
    try {
      let n;
      try {
        ({ data: n } = await axios.get(`${t}/staff/districts`, e));
      } catch (r) {
        if (r.response?.status === 404)
          ({ data: n } = await axios.get(`${t}/districts`, e));
        else throw r;
      }
      _(Array.isArray(n) ? n : []);
    } catch (e) {
      console.error(e);
      let t = r();
      t.length
        ? _(t)
        : e.response?.status === 404
          ? _([])
          : Y.error(`Failed to load districts`);
    } finally {
      b(!1);
    }
  };
  React.useEffect(() => {
    o && M();
  }, [o]);
  let N = () => {
      (S(`existing`), w(``));
    },
    P = (e) => {
      E({
        ...T,
        [e.target.name]: e.target.value,
      });
    },
    F = async (e) => {
      e.preventDefault();
      let t = Y.loading(`Adding consultant...`);
      O(!0);
      let n = x === `custom` ? C.trim() : T.district.trim();
      try {
        let e = {
            headers: {
              Authorization: `Bearer ${m.token}`,
            },
          },
          i = {
            ...T,
            district: n,
          },
          { data: a } = await axios.post(`${Io}/staff`, i, e);
        (Y.success(`Consultant Added!`, {
          id: t,
        }),
          s(!1),
          N(),
          E({
            name: ``,
            email: ``,
            phone: ``,
            district: ``,
            password: ``,
            role: `staff`,
          }),
          n && M(),
          r((e) => [a, ...e]));
      } catch (e) {
        let n = e.response?.data?.message || e.message;
        Y.error(`Failed to add consultant: ` + n, {
          id: t,
        });
      } finally {
        O(!1);
      }
    },
    I = async (e) => {
      A({
        isOpen: !0,
        title: `Delete Consultant?`,
        message: `This action will revoke all access for this consultant immediately. Are you sure you want to proceed?`,
        type: `danger`,
        confirmText: `Delete Consultant`,
        onConfirm: async () => {
          let t = Y.loading(`Removing consultant...`);
          try {
            let n = {
              headers: {
                Authorization: `Bearer ${m.token}`,
              },
            };
            (await axios.delete(`${Io}/staff/${e}`, n),
              Y.success(`Consultant Removed`, {
                id: t,
              }),
              j());
          } catch (e) {
            let n = e.response?.data?.message || e.message;
            Y.error(`Failed to delete consultant: ` + n, {
              id: t,
            });
          }
        },
      });
    },
    ee = async (e, t) => {
      let n = t === `active`;
      A({
        isOpen: !0,
        title: n ? `Block Consultant?` : `Unblock Consultant?`,
        message: n
          ? `This consultant will be blocked immediately and logged out of any active sessions. Are you sure?`
          : `This consultant will be unblocked and will be able to log back into their account. Are you sure?`,
        type: n ? `danger` : `confirm`,
        confirmText: n ? `Block Consultant` : `Unblock Consultant`,
        onConfirm: async () => {
          let t = n ? `Blocking` : `Unblocking`,
            i = Y.loading(`${t} consultant...`);
          try {
            let t = {
                headers: {
                  Authorization: `Bearer ${m.token}`,
                },
              },
              { data: n } = await axios.patch(
                `${Io}/staff/${e}/toggle-status`,
                {},
                t,
              );
            (Y.success(
              `Consultant successfully ${n.status === `active` ? `unblocked` : `blocked`}!`,
              {
                id: i,
              },
            ),
              r((t) =>
                t.map((t) =>
                  t._id === e
                    ? {
                        ...t,
                        status: n.status,
                      }
                    : t,
                ),
              ));
          } catch (e) {
            let t = e.response?.data?.message || e.message;
            Y.error(`Failed to update status: ${t}`, {
              id: i,
            });
          }
        },
      });
    },
    te = n.filter(
      (e) =>
        e.name.toLowerCase().includes(u.toLowerCase()) ||
        e.email.toLowerCase().includes(u.toLowerCase()) ||
        e.phone.includes(u),
    ),
    L = f * 50,
    R = L - 50,
    z = te.slice(R, L),
    ne = Math.ceil(te.length / 50);
  return (
    React.useEffect(() => {
      p(1);
    }, [u]),
    i ? (
      <div className={`flex flex-col items-center justify-center h-64 gap-4`}>
        <Hl className={`w-8 h-8 text-[#0050A0] animate-spin`} />
        <p
          className={`text-xs font-black text-slate-600 uppercase tracking-widest`}
        >{`Loading Consultants Registry...`}</p>
      </div>
    ) : (
      <div
        className={`space-y-6 lg:space-y-8 animate-in fade-in duration-500 pb-20`}
      >
        <div
          className={`flex flex-col md:flex-row md:items-center justify-between gap-4`}
        >
          <div>
            <h1
              className={`text-2xl font-black text-slate-900 tracking-tight`}
            >{`Consultants Registry`}</h1>
            <p
              className={`text-slate-600 text-sm font-bold`}
            >{`Access Control & Team Management`}</p>
          </div>
          <div
            className={`flex items-center gap-3 self-start md:self-center mt-4 md:mt-0`}
          >
            <button
              onClick={() => h(`/dashboard/staff-analytics`)}
              className={`btn-secondary bg-white text-[#0050A0] border-[#0050A0]/20 hover:bg-[#0050A0]/5`}
            >
              <Ic className={`w-5 h-5`} />
              {`Staff Analytics`}
            </button>
            <button onClick={() => s(!0)} className={`btn-secondary`}>
              <Component_od className={`w-5 h-5`} />
              {`Add Staff`}
            </button>
          </div>
        </div>
        <div
          className={`glass-card p-4 flex flex-col lg:flex-row items-center gap-4`}
        >
          <div className={`relative flex-1 w-full`}>
            <Su
              className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500`}
            />
            <input
              type={`text`}
              placeholder={`Search by name, email or phone...`}
              value={u}
              onChange={(e) => d(e.target.value)}
              className={`input-field pl-10`}
            />
          </div>
          <div
            className={`flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100 self-start lg:self-center`}
          >
            <Component_id className={`w-4 h-4 text-[#0050A0]`} />
            <span
              className={`text-[10px] font-black uppercase text-slate-600 tracking-widest`}
            >
              {te.length}
              {` Users Found`}
            </span>
          </div>
        </div>
        <div className={`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3`}>
          {z.map((e) => (
            <div
              onClick={() => h(`/dashboard/staff/${e._id}`)}
              className={`glass-card hover:border-[#0050A0]/20 group relative overflow-hidden flex flex-col transition-all cursor-pointer hover:shadow-xl hover:-translate-y-1 active:scale-95`}
              key={e._id}
            >
              <div
                className={`absolute top-0 left-0 w-full h-1 ${e.role === `admin` ? `bg-[#0050A0]` : `bg-slate-200`}`}
              />
              <div className={`p-4`}>
                <div className={`flex items-start justify-between mb-4`}>
                  <div className={`flex items-center gap-3`}>
                    <div
                      className={`w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#0050A0] font-black text-base shadow-inner group-hover:bg-[#0050A0] group-hover:text-white transition-all shrink-0`}
                    >
                      {e.name.charAt(0).toUpperCase()}
                    </div>
                    <div className={`min-w-0`}>
                      <h3
                        className={`font-black text-slate-900 leading-none mb-1.5 truncate uppercase tracking-tight text-xs`}
                      >
                        {e.name}
                      </h3>
                      <div className={`flex flex-wrap items-center gap-1.5`}>
                        <span
                          className={`px-1.5 py-0.5 rounded-md text-[7px] font-black uppercase border flex items-center gap-1 w-fit ${e.role === `admin` ? `bg-[#0050A0]/5 text-[#0050A0] border-[#0050A0]/10` : e.role === `telecaller` ? `bg-amber-50 text-amber-700 border-amber-200` : `bg-slate-50 text-slate-600 border-slate-100`}`}
                        >
                          {e.role === `admin` ? (
                            <Au className={`w-2.5 h-2.5`} />
                          ) : e.role === `telecaller` ? (
                            <Component_uu className={`w-2.5 h-2.5`} />
                          ) : (
                            <Mu className={`w-2.5 h-2.5`} />
                          )}
                          {t(e.role)}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 rounded-md text-[7px] font-black uppercase border w-fit ${e.status === `active` ? `bg-emerald-50 text-emerald-700 border-emerald-200` : `bg-red-50 text-red-700 border-red-200`}`}
                        >
                          {e.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={(t) => {
                      (t.stopPropagation(), I(e._id));
                    }}
                    className={`p-1.5 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all active:scale-90`}
                  >
                    <Ju className={`w-4 h-4`} />
                  </button>
                </div>
                <div className={`space-y-2 pt-4 border-t border-slate-50`}>
                  <div
                    className={`flex items-center gap-2 text-xs font-bold text-slate-600`}
                  >
                    <Jl className={`w-3.5 h-3.5 text-slate-300 shrink-0`} />
                    <span className={`truncate text-[10px]`}>{e.email}</span>
                  </div>
                  <a
                    href={`tel:${e.phone}`}
                    onClick={(e) => e.stopPropagation()}
                    className={`flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-[#0050A0] transition-all hover:scale-102 origin-left w-fit`}
                    title={`Call ${e.name}`}
                  >
                    <Component_uu
                      className={`w-3.5 h-3.5 text-slate-300 group-hover:text-[#0050A0] shrink-0`}
                    />
                    <span className={`text-[10px]`}>{e.phone}</span>
                  </a>
                </div>
              </div>
              <div
                className={`mt-auto bg-slate-50/50 p-2.5 flex items-center justify-between border-t border-slate-50`}
              >
                <span
                  className={`text-[8px] font-black text-slate-300 uppercase tracking-widest`}
                >
                  {`ID: `}
                  {e._id.slice(-6).toUpperCase()}
                </span>
                <button
                  onClick={(t) => {
                    (t.stopPropagation(), ee(e._id, e.status));
                  }}
                  className={`text-[8px] font-black uppercase tracking-widest hover:underline transition-all ${e.status === `active` ? `text-red-500 hover:text-red-700` : `text-emerald-500 hover:text-emerald-700`}`}
                >
                  {e.status === `active` ? `Block` : `Unblock`}
                </button>
              </div>
            </div>
          ))}
        </div>
        {ne > 1 && (
          <div className={`flex items-center justify-center gap-3 pt-4`}>
            <button
              disabled={f === 1}
              onClick={() => p((e) => e - 1)}
              className={`p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-30 transition-all`}
            >
              <Bc className={`w-5 h-5`} />
            </button>
            <div className={`flex items-center gap-1`}>
              {[...Array(ne)].map((e, t) => (
                <button
                  onClick={() => p(t + 1)}
                  className={`w-9 h-9 rounded-lg font-black text-xs transition-all ${f === t + 1 ? `bg-[#0050A0] text-white shadow-sm` : `bg-white text-slate-600 border border-slate-200`}`}
                  key={t}
                >
                  {t + 1}
                </button>
              ))}
            </div>
            <button
              disabled={f === ne}
              onClick={() => p((e) => e + 1)}
              className={`p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-30 transition-all`}
            >
              <Hc className={`w-5 h-5`} />
            </button>
          </div>
        )}
        {te.length === 0 && (
          <div className={`text-center py-20 glass-card`}>
            <Component_ud className={`w-12 h-12 text-slate-200 mx-auto mb-4`} />
            <h2
              className={`text-xl font-bold text-slate-800`}
            >{`No consultants found`}</h2>
            <p
              className={`text-slate-600 text-sm mt-1 font-bold uppercase tracking-widest`}
            >{`Adjust your search criteria`}</p>
          </div>
        )}
        {o && (
          <div
            className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-6 overflow-y-auto`}
          >
            <div
              className={`bg-white w-full max-w-md rounded-[2.5rem] shadow-xl overflow-hidden my-auto animate-in zoom-in-95 duration-300`}
            >
              <div
                className={`p-8 border-b border-slate-100 bg-[#0050A0]/5 flex items-center justify-between`}
              >
                <div>
                  <h2
                    className={`text-2xl font-black text-[#0050A0]`}
                  >{`Add Staff`}</h2>
                  <p
                    className={`text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1`}
                  >{`Access Credentials`}</p>
                </div>
                <button
                  onClick={() => {
                    (s(!1), l(!1), N());
                  }}
                  className={`p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-500`}
                >
                  {<Component_md className={`w-6 h-6`} />}
                </button>
              </div>
              <form onSubmit={F} className={`p-8 space-y-6`}>
                <div className={`space-y-5`}>
                  <div className={`space-y-2`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Full Name *`}</label>
                    <input
                      type={`text`}
                      name={`name`}
                      required={!0}
                      value={T.name}
                      onChange={P}
                      className={`input-field`}
                    />
                  </div>
                  <div className={`space-y-2`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Email *`}</label>
                    <input
                      type={`email`}
                      name={`email`}
                      required={!0}
                      value={T.email}
                      onChange={P}
                      className={`input-field`}
                    />
                  </div>
                  <div className={`space-y-2`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Phone *`}</label>
                    <input
                      type={`text`}
                      name={`phone`}
                      required={!0}
                      value={T.phone}
                      onChange={P}
                      className={`input-field`}
                    />
                  </div>
                  <div className={`space-y-2`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`District`}</label>
                    <div className={`relative`}>
                      <select
                        value={x === `custom` ? `__custom__` : T.district}
                        onChange={(e) => {
                          let t = e.target.value;
                          t === `__custom__`
                            ? (S(`custom`),
                              E((e) => ({
                                ...e,
                                district: ``,
                              })))
                            : (S(`existing`),
                              w(``),
                              E((e) => ({
                                ...e,
                                district: t,
                              })));
                        }}
                        disabled={y}
                        className={`input-field bg-white appearance-none pr-10 disabled:opacity-60`}
                      >
                        <option value={``}>{`Select district`}</option>
                        {g.map((e) => (
                          <option value={e.name} key={e._id}>
                            {e.name}
                          </option>
                        ))}
                        <option
                          value={`__custom__`}
                        >{`+ Add new district`}</option>
                      </select>
                      {y && (
                        <Hl
                          className={`absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 animate-spin pointer-events-none`}
                        />
                      )}
                    </div>
                    {x === `custom` && (
                      <input
                        type={`text`}
                        value={C}
                        onChange={(e) => w(e.target.value)}
                        placeholder={`Enter new district name`}
                        className={`input-field`}
                        autoComplete={`off`}
                      />
                    )}
                  </div>
                  <div className={`space-y-2`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Role *`}</label>
                    <select
                      name={`role`}
                      required={!0}
                      value={T.role}
                      onChange={P}
                      className={`input-field bg-white`}
                    >
                      {e.map((e) => (
                        <option value={e.value} key={e.value}>
                          {e.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className={`space-y-2`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Temporary Password *`}</label>
                    <div className={`relative group`}>
                      <input
                        type={c ? `text` : `password`}
                        name={`password`}
                        required={!0}
                        value={T.password}
                        onChange={P}
                        className={`input-field pr-12`}
                      />
                      <button
                        type={`button`}
                        onClick={() => l(!c)}
                        className={`absolute right-4 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-[#0050A0] transition-colors`}
                      >
                        {c ? (
                          <Component_ml className={`w-4.5 h-4.5`} />
                        ) : (
                          <Component_gl className={`w-4.5 h-4.5`} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
                <div className={`flex gap-4 pt-4`}>
                  <button
                    type={`button`}
                    onClick={() => {
                      (s(!1), l(!1), N());
                    }}
                    className={`flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest`}
                  >{`Cancel`}</button>
                  <button
                    type={`submit`}
                    disabled={D}
                    className={`btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20`}
                  >
                    {D ? (
                      <Hl className={`w-5 h-5 animate-spin`} />
                    ) : (
                      `Confirm Add`
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
        <Dd
          isOpen={k.isOpen}
          onClose={() =>
            A({
              ...k,
              isOpen: !1,
            })
          }
          onConfirm={k.onConfirm}
          title={k.title}
          message={k.message}
          type={k.type || `danger`}
          confirmText={k.confirmText || `Confirm`}
        />
      </div>
    )
  );
};
export default Staff;
