import { API_BASE } from "./backend.js";
import {
  useParams,
  useNavigate,
  useAuth,
  useStaffRoles,
  React,
  axios,
  Y,
  J,
  Hl,
  Wc,
  Bc,
  Bu,
  Mu,
  Jl,
  uu as Component_uu,
  Mc,
  mc as Component_mc,
  Su,
  gd as Component_gd,
  f$,
  Jc,
  Xl,
  il as Component_il,
  El,
  Hc,
  md as Component_md,
  ml as Component_ml,
  gl as Component_gl,
} from "./shared.jsx";
const StaffDetails = () => {
  let { id: e } = useParams(),
    t = useNavigate(),
    { user: n } = useAuth(),
    { options: r, getStaffRoleLabel: i } = useStaffRoles(),
    [a, o] = React.useState(null),
    [s, c] = React.useState(!0),
    [l, u] = React.useState(``),
    [d, f] = React.useState(`all`),
    [p, m] = React.useState(``),
    [h, g] = React.useState(``),
    [_, y] = React.useState(`all`),
    [b, x] = React.useState(1),
    [S, C] = React.useState(!1),
    [w, T] = React.useState(!1),
    [E, D] = React.useState(!1),
    [O, k] = React.useState([]),
    [A, j] = React.useState(!1),
    [M, N] = React.useState(`existing`),
    [P, F] = React.useState(``),
    [I, ee] = React.useState({
      name: ``,
      email: ``,
      phone: ``,
      role: ``,
      district: ``,
      password: ``,
    }),
    te = async () => {
      j(!0);
      let e = {
          headers: {
            Authorization: `Bearer ${n.token}`,
          },
        },
        t = `${API_BASE}`;
      try {
        let n;
        try {
          ({ data: n } = await axios.get(`${t}/staff/districts`, e));
        } catch (r) {
          if (r.response?.status === 404)
            ({ data: n } = await axios.get(`${t}/districts`, e));
          else throw r;
        }
        k(Array.isArray(n) ? n : []);
      } catch (e) {
        (console.error(e), k([]));
      } finally {
        j(!1);
      }
    },
    L = () => {
      if (a && a.staff) {
        let e = a.staff.district || ``;
        (N(`existing`),
          F(``),
          ee({
            name: a.staff.name || ``,
            email: a.staff.email || ``,
            phone: a.staff.phone || ``,
            role: a.staff.role || `staff`,
            district: e,
            password: ``,
          }),
          C(!0),
          te());
      }
    },
    R = async (t) => {
      (t.preventDefault(), D(!0));
      let r = Y.loading(`Saving changes...`);
      try {
        let t = {
            headers: {
              Authorization: `Bearer ${n.token}`,
            },
          },
          i = M === `custom` ? P.trim() : I.district.trim(),
          a = {
            name: I.name,
            email: I.email,
            phone: I.phone,
            role: I.role,
            district: i,
          };
        I.password.trim() !== `` && (a.password = I.password);
        let { data: s } = await axios.put(`${API_BASE}/staff/${e}`, a, t);
        (Y.success(`Staff Details Updated Successfully!`, {
          id: r,
        }),
          o((e) => ({
            ...e,
            staff: {
              ...e.staff,
              ...s.staff,
            },
          })),
          C(!1),
          T(!1));
      } catch (e) {
        let t = e.response?.data?.message || e.message;
        Y.error(`Failed to update details: ` + t, {
          id: r,
        });
      } finally {
        D(!1);
      }
    };
  if (
    (React.useEffect(() => {
      (async () => {
        try {
          let t = {
              headers: {
                Authorization: `Bearer ${n.token}`,
              },
            },
            { data: r } = await axios.get(`${API_BASE}/staff/${e}`, t);
          o(r);
        } catch (e) {
          console.error(e);
        } finally {
          c(!1);
        }
      })();
    }, [e, n.token]),
    React.useEffect(() => {
      x(1);
    }, [l, d, p, h, _]),
    s)
  )
    return (
      <div
        className={`flex flex-col items-center justify-center h-screen gap-4`}
      >
        <Hl className={`w-10 h-10 text-[#0050A0] animate-spin`} />
        <p
          className={`text-xs font-black text-slate-500 uppercase tracking-widest`}
        >{`Loading Consultant Intel...`}</p>
      </div>
    );
  if (!a)
    return (
      <div
        className={`flex flex-col items-center justify-center h-screen gap-6`}
      >
        <Wc className={`w-16 h-16 text-red-500 opacity-20`} />
        <h2
          className={`text-2xl font-black text-slate-900`}
        >{`Consultant Not Found`}</h2>
        <button
          onClick={() => t(-1)}
          className={`btn-secondary`}
        >{`Go Back`}</button>
      </div>
    );
  let { staff: z, leads: ne = [], contacts: re = [] } = a,
    B = z.role === `telecaller`,
    ie = B
      ? re.filter((e) => e.status === `Converted`).length
      : ne.filter((e) => e.status === `Completed`).length,
    ae = B
      ? re.filter((e) => e.status === `Call Back`).length
      : ne.filter((e) => e.status !== `Completed` && e.status !== `Cancelled`)
          .length,
    oe = B ? re.length : ne.length,
    V = (e) => {
      let t = ((e.name || ``) + ` ` + (e.phone || ``) + ` ` + (e.status || ``))
          .toLowerCase()
          .includes(l.toLowerCase()),
        n =
          _ === `all` ||
          e.status === _ ||
          e.callingStatus === _ ||
          e.subStatus === _,
        r = !0,
        i = new Date(e.updatedAt);
      if ((i.setHours(0, 0, 0, 0), d === `today`)) {
        let e = new Date();
        (e.setHours(0, 0, 0, 0), (r = i.getTime() === e.getTime()));
      } else if (d === `custom` && p && h) {
        let e = new Date(p);
        e.setHours(0, 0, 0, 0);
        let t = new Date(h);
        (t.setHours(0, 0, 0, 0), (r = i >= e && i <= t));
      }
      return t && n && r;
    },
    se = B ? re.filter(V) : ne.filter(V),
    ce = Math.ceil(se.length / 10) || 1,
    H = se.slice((b - 1) * 10, b * 10),
    U = (e) => {
      if (B) {
        if (e.subStatus) return e.subStatus;
        if (e.callingStatus) return e.callingStatus;
      }
      return e.source || `Manual`;
    };
  return (
    <div
      className={`space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20`}
    >
      <div
        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
      >
        <div className={`flex items-center gap-4`}>
          <button
            onClick={() => t(-1)}
            className={`p-3 bg-white rounded-2xl shadow-sm border border-slate-100 hover:bg-slate-50 transition-all active:scale-95 group`}
          >
            <Bc
              className={`w-6 h-6 text-slate-600 group-hover:-translate-x-1 transition-transform`}
            />
          </button>
          <div>
            <h1
              className={`text-2xl font-black text-slate-900 tracking-tight`}
            >{`Consultant Dossier`}</h1>
            <p
              className={`text-slate-500 text-sm font-bold uppercase tracking-widest`}
            >
              {`Consultant: `}
              {z.name}
            </p>
          </div>
        </div>
        <button
          onClick={L}
          className={`btn-secondary self-start sm:self-center flex items-center gap-2`}
        >
          <Bu className={`w-4 h-4`} />
          {`Edit Profile`}
        </button>
      </div>
      <div className={`grid grid-cols-1 lg:grid-cols-3 gap-8`}>
        <div className={`space-y-6`}>
          <div
            className={`bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden`}
          >
            <div className={`bg-[#0050A0] h-32 relative`}>
              <div className={`absolute -bottom-12 left-8`}>
                <div
                  className={`w-24 h-24 rounded-[2rem] bg-white p-1.5 shadow-xl`}
                >
                  <div
                    className={`w-full h-full rounded-[1.75rem] bg-slate-50 flex items-center justify-center text-3xl font-black text-[#0050A0] border border-slate-100`}
                  >
                    {z.name.charAt(0).toUpperCase()}
                  </div>
                </div>
              </div>
            </div>
            <div className={`p-8 pt-16`}>
              <div className={`flex items-center gap-3 mb-1`}>
                <h2
                  className={`text-2xl font-black text-slate-900 truncate uppercase`}
                >
                  {z.name}
                </h2>
                <Mu className={`w-5 h-5 text-[#0050A0]`} />
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[7px] font-black uppercase border w-fit ${z.status === `active` ? `bg-emerald-50 text-emerald-700 border-emerald-200` : `bg-red-50 text-red-700 border-red-200`}`}
                >
                  {z.status}
                </span>
              </div>
              <p
                className={`text-xs font-black text-slate-400 uppercase tracking-[0.2em]`}
              >
                {i(z.role)}
                {` Operative`}
              </p>
              <div className={`mt-8 space-y-4`}>
                <div
                  className={`flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 transition-colors hover:bg-white hover:shadow-lg group`}
                >
                  <Jl
                    className={`w-5 h-5 text-slate-400 group-hover:text-[#0050A0]`}
                  />
                  <div className={`min-w-0`}>
                    <p
                      className={`text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1`}
                    >{`Email Protocol`}</p>
                    <p className={`text-sm font-bold text-slate-700 truncate`}>
                      {z.email}
                    </p>
                  </div>
                </div>
                <a
                  href={`tel:${z.phone}`}
                  className={`flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 transition-colors hover:bg-white hover:shadow-lg hover:border-emerald-200 group`}
                  title={`Call ${z.name}`}
                >
                  <Component_uu
                    className={`w-5 h-5 text-slate-400 group-hover:text-emerald-500`}
                  />
                  <div className={`min-w-0`}>
                    <p
                      className={`text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1`}
                    >{`Direct Comms`}</p>
                    <p className={`text-sm font-bold text-slate-700`}>
                      {z.phone}
                    </p>
                  </div>
                </a>
                <div
                  className={`flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 transition-colors hover:bg-white hover:shadow-lg group`}
                >
                  <Mc
                    className={`w-5 h-5 text-slate-400 group-hover:text-orange-500`}
                  />
                  <div className={`min-w-0`}>
                    <p
                      className={`text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1`}
                    >{`Commissioned On`}</p>
                    <p className={`text-sm font-bold text-slate-700`}>
                      {new Date(z.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={`bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100`}
          >
            <h3
              className={`text-sm font-black text-slate-900 uppercase tracking-widest mb-6 flex items-center gap-2`}
            >
              <Component_mc className={`w-4 h-4 text-[#0050A0]`} />
              {` Output Metrics`}
            </h3>
            <div className={`grid grid-cols-2 gap-4`}>
              <div
                className={`p-5 bg-emerald-50 rounded-3xl border border-emerald-100`}
              >
                <p
                  className={`text-[9px] font-black text-emerald-600 uppercase tracking-widest mb-1`}
                >
                  {B ? `Converted` : `Successful`}
                </p>
                <p className={`text-3xl font-black text-emerald-700`}>{ie}</p>
              </div>
              <div
                className={`p-5 bg-[#0050A0]/5 rounded-3xl border border-[#0050A0]/20`}
              >
                <p
                  className={`text-[9px] font-black text-[#0050A0] uppercase tracking-widest mb-1`}
                >
                  {B ? `Callbacks` : `In Pipeline`}
                </p>
                <p className={`text-3xl font-black text-[#0050A0]`}>{ae}</p>
              </div>
            </div>
            <div
              className={`mt-4 p-5 bg-slate-50 rounded-3xl border border-slate-100`}
            >
              <p
                className={`text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1`}
              >{`Total Assignments`}</p>
              <p className={`text-3xl font-black text-slate-900`}>{oe}</p>
            </div>
          </div>
        </div>
        <div className={`lg:col-span-2 space-y-6`}>
          <div
            className={`bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100 min-h-[600px] flex flex-col overflow-hidden`}
          >
            <div
              className={`flex flex-col xl:flex-row xl:items-center justify-between gap-6 mb-10`}
            >
              <div>
                <h3
                  className={`text-2xl font-black text-slate-900 tracking-tight`}
                >{`Assigned Operations`}</h3>
                <p
                  className={`text-xs font-bold text-slate-500 mt-1 uppercase tracking-widest`}
                >
                  {B
                    ? `Active assigned calls & logs`
                    : `Active deployments & client history`}
                </p>
              </div>
              <div className={`flex flex-wrap items-center gap-3`}>
                <select
                  value={_}
                  onChange={(e) => y(e.target.value)}
                  className={`px-4 py-3 bg-slate-50 border-2 border-transparent rounded-2xl outline-none focus:bg-white focus:border-[#0050A0] transition-all font-bold text-xs uppercase tracking-widest cursor-pointer`}
                >
                  <option value={`all`}>{`All Statuses`}</option>
                  <option value={`Converted`}>{`Converted`}</option>
                  <option
                    value={`Meeting Scheduled`}
                  >{`Meeting Scheduled`}</option>
                  <option value={`Follow up Call`}>{`Follow up Call`}</option>
                  <option value={`Call Back`}>{`Call Back`}</option>
                  <option value={`Interested`}>{`Interested`}</option>
                  <option value={`Not Interested`}>{`Not Interested`}</option>
                  <option value={`New`}>{`New`}</option>
                </select>
                <select
                  value={d}
                  onChange={(e) => f(e.target.value)}
                  className={`px-4 py-3 bg-slate-50 border-2 border-transparent rounded-2xl outline-none focus:bg-white focus:border-[#0050A0] transition-all font-bold text-xs uppercase tracking-widest cursor-pointer`}
                >
                  <option value={`all`}>{`All Time`}</option>
                  <option value={`today`}>{`Today`}</option>
                  <option value={`custom`}>{`Custom Range`}</option>
                </select>
                {d === `custom` && (
                  <div
                    className={`flex items-center gap-2 animate-in fade-in zoom-in-95 duration-200`}
                  >
                    <input
                      type={`date`}
                      value={p}
                      onChange={(e) => m(e.target.value)}
                      className={`px-4 py-3 bg-slate-50 border-2 border-transparent rounded-2xl outline-none focus:bg-white focus:border-[#0050A0] transition-all font-bold text-xs uppercase tracking-widest`}
                    />
                    <span className={`text-slate-400 font-bold`}>{`-`}</span>
                    <input
                      type={`date`}
                      value={h}
                      onChange={(e) => g(e.target.value)}
                      className={`px-4 py-3 bg-slate-50 border-2 border-transparent rounded-2xl outline-none focus:bg-white focus:border-[#0050A0] transition-all font-bold text-xs uppercase tracking-widest`}
                    />
                  </div>
                )}
                <div className={`relative group flex-1 min-w-[200px]`}>
                  <Su
                    className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#0050A0] transition-colors`}
                  />
                  <input
                    type={`text`}
                    placeholder={B ? `Filter contacts...` : `Filter leads...`}
                    value={l}
                    onChange={(e) => u(e.target.value)}
                    className={`w-full pl-11 pr-6 py-3 bg-slate-50 border-2 border-transparent rounded-2xl outline-none focus:bg-white focus:border-[#0050A0] transition-all font-bold text-xs uppercase tracking-widest`}
                  />
                </div>
              </div>
            </div>
            <div className={`flex-1 flex flex-col`}>
              <div
                className={`overflow-x-auto rounded-3xl border border-slate-100 bg-white shadow-sm`}
              >
                <table
                  className={`w-full text-left border-collapse min-w-[800px]`}
                >
                  <thead>
                    <tr className={`bg-slate-50 border-b border-slate-100`}>
                      <th
                        className={`px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest whitespace-nowrap`}
                      >{`Client Info`}</th>
                      <th
                        className={`px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest whitespace-nowrap`}
                      >{`Work Status`}</th>
                      <th
                        className={`px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest whitespace-nowrap`}
                      >{`Last Action / Remarks`}</th>
                      <th
                        className={`px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest whitespace-nowrap`}
                      >{`Date & Time`}</th>
                      <th
                        className={`px-6 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right whitespace-nowrap`}
                      >{`Action`}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {H.length > 0 ? (
                      H.map((e) => (
                        <tr
                          className={`border-b border-slate-50 hover:bg-slate-50/50 transition-colors group`}
                          key={e._id}
                        >
                          <td className={`px-6 py-4`}>
                            <div className={`flex items-center gap-4`}>
                              <div
                                className={`w-10 h-10 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center text-slate-400 group-hover:bg-[#0050A0] group-hover:text-white transition-all shrink-0`}
                              >
                                {B ? (
                                  <Component_uu className={`w-4 h-4`} />
                                ) : (
                                  <Component_gd className={`w-4 h-4`} />
                                )}
                              </div>
                              <div>
                                <p
                                  className={`text-sm font-black text-slate-900 tracking-tight leading-none mb-1.5`}
                                >
                                  {e.name}
                                </p>
                                <div
                                  className={`flex items-center gap-1.5 text-[9px] font-bold text-slate-400 uppercase tracking-widest`}
                                >
                                  {e.phone && (
                                    <J.Fragment>
                                      <Component_uu className={`w-2.5 h-2.5`} />
                                      {` `}
                                      {e.phone}
                                    </J.Fragment>
                                  )}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className={`px-6 py-4`}>
                            <div
                              className={`inline-flex px-3 py-1.5 rounded-lg border text-[9px] font-black uppercase tracking-widest ${f$[e.status] || `bg-slate-50 text-slate-600 border-slate-200`}`}
                            >
                              {e.status}
                            </div>
                            <p
                              className={`text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-2 flex items-center gap-1`}
                            >
                              <Jc className={`w-3 h-3`} />
                              {` `}
                              {U(e)}
                            </p>
                          </td>
                          <td className={`px-6 py-4 max-w-[200px]`}>
                            <p
                              className={`text-xs font-bold text-slate-700 truncate`}
                              title={e.remarks}
                            >
                              {e.remarks || `No remarks provided`}
                            </p>
                            <div
                              className={`flex items-center gap-1 text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1.5 truncate`}
                              title={e.address}
                            >
                              <Xl className={`w-3 h-3 shrink-0`} />
                              {` `}
                              {e.address}
                            </div>
                          </td>
                          <td className={`px-6 py-4`}>
                            <div
                              className={`flex items-center gap-1.5 text-xs font-bold text-slate-700`}
                            >
                              <Mc className={`w-3 h-3 text-slate-400`} />
                              {new Date(e.updatedAt).toLocaleDateString(
                                `en-GB`,
                                {
                                  day: `2-digit`,
                                  month: `short`,
                                  year: `numeric`,
                                },
                              )}
                            </div>
                            <p
                              className={`text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1.5 flex items-center gap-1`}
                            >
                              <Component_il className={`w-3 h-3`} />
                              {new Date(e.updatedAt).toLocaleTimeString([], {
                                hour: `2-digit`,
                                minute: `2-digit`,
                              })}
                            </p>
                          </td>
                          <td className={`px-6 py-4 text-right`}>
                            <button
                              onClick={() =>
                                t(
                                  B
                                    ? `/dashboard/contacts/${e._id}`
                                    : `/dashboard/leads`,
                                )
                              }
                              className={`px-4 py-2 bg-white border border-slate-200 shadow-sm hover:bg-[#0050A0] text-slate-600 hover:text-white hover:border-[#0050A0] rounded-xl text-[10px] font-black uppercase tracking-widest transition-all`}
                            >{`View Details`}</button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={`5`} className={`px-6 py-20 text-center`}>
                          <div
                            className={`flex flex-col items-center justify-center opacity-40`}
                          >
                            <div
                              className={`w-16 h-16 bg-slate-100 rounded-[2rem] flex items-center justify-center mb-4`}
                            >
                              <El className={`w-6 h-6`} />
                            </div>
                            <p
                              className={`text-xs font-black uppercase tracking-[0.3em]`}
                            >{`No assignments match filters`}</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              {ce > 1 && (
                <div
                  className={`mt-8 flex flex-col sm:flex-row items-center justify-between gap-4`}
                >
                  <p
                    className={`text-[10px] font-black text-slate-500 uppercase tracking-widest`}
                  >
                    {`Showing `}
                    {(b - 1) * 10 + 1}
                    {` to `}
                    {Math.min(b * 10, se.length)}
                    {` of `}
                    {se.length}
                    {` records`}
                  </p>
                  <div className={`flex items-center gap-2`}>
                    <button
                      onClick={() => x((e) => Math.max(1, e - 1))}
                      disabled={b === 1}
                      className={`w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-slate-200 shadow-sm text-slate-600 hover:bg-[#0050A0] hover:text-white hover:border-[#0050A0] transition-all disabled:opacity-50 disabled:pointer-events-none`}
                    >
                      <Bc className={`w-5 h-5`} />
                    </button>
                    <div className={`flex items-center gap-1`}>
                      {Array.from({
                        length: ce,
                      }).map((e, t) => (
                        <button
                          onClick={() => x(t + 1)}
                          className={`w-10 h-10 flex items-center justify-center rounded-xl font-black text-xs transition-all ${b === t + 1 ? `bg-[#0050A0] text-white shadow-lg shadow-[#0050A0]/30` : `bg-white border border-slate-200 shadow-sm text-slate-600 hover:bg-slate-50`}`}
                          key={t}
                        >
                          {t + 1}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => x((e) => Math.min(ce, e + 1))}
                      disabled={b === ce}
                      className={`w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-slate-200 shadow-sm text-slate-600 hover:bg-[#0050A0] hover:text-white hover:border-[#0050A0] transition-all disabled:opacity-50 disabled:pointer-events-none`}
                    >
                      <Hc className={`w-5 h-5`} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {S && (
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
                >{`Edit Profile`}</h2>
                <p
                  className={`text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1`}
                >{`Consultant Info`}</p>
              </div>
              <button
                onClick={() => {
                  (C(!1), T(!1));
                }}
                className={`p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-500`}
              >
                {<Component_md className={`w-6 h-6`} />}
              </button>
            </div>
            <form onSubmit={R} className={`p-8 space-y-6`}>
              <div className={`space-y-5`}>
                <div className={`space-y-2`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                  >{`Full Name *`}</label>
                  <input
                    type={`text`}
                    required={!0}
                    value={I.name}
                    onChange={(e) =>
                      ee({
                        ...I,
                        name: e.target.value,
                      })
                    }
                    className={`input-field`}
                  />
                </div>
                <div className={`space-y-2`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                  >{`Email *`}</label>
                  <input
                    type={`email`}
                    required={!0}
                    value={I.email}
                    onChange={(e) =>
                      ee({
                        ...I,
                        email: e.target.value,
                      })
                    }
                    className={`input-field`}
                  />
                </div>
                <div className={`space-y-2`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                  >{`Phone *`}</label>
                  <input
                    type={`text`}
                    required={!0}
                    value={I.phone}
                    onChange={(e) =>
                      ee({
                        ...I,
                        phone: e.target.value,
                      })
                    }
                    className={`input-field`}
                  />
                </div>
                <div className={`space-y-2`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                  >{`Role *`}</label>
                  <select
                    required={!0}
                    value={I.role}
                    onChange={(e) =>
                      ee({
                        ...I,
                        role: e.target.value,
                      })
                    }
                    className={`input-field bg-white`}
                  >
                    {r.map((e) => (
                      <option value={e.value} key={e.value}>
                        {e.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className={`space-y-2`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                  >{`District`}</label>
                  <div className={`relative`}>
                    <select
                      value={M === `custom` ? `__custom__` : I.district}
                      onChange={(e) => {
                        let t = e.target.value;
                        t === `__custom__`
                          ? (N(`custom`),
                            ee((e) => ({
                              ...e,
                              district: ``,
                            })))
                          : (N(`existing`),
                            F(``),
                            ee((e) => ({
                              ...e,
                              district: t,
                            })));
                      }}
                      disabled={A}
                      className={`input-field bg-white appearance-none pr-10 disabled:opacity-60`}
                    >
                      <option value={``}>{`Select district`}</option>
                      {I.district && !O.some((e) => e.name === I.district) && (
                        <option value={I.district}>{I.district}</option>
                      )}
                      {O.map((e) => (
                        <option value={e.name} key={e._id || e.name}>
                          {e.name}
                        </option>
                      ))}
                      <option
                        value={`__custom__`}
                      >{`+ Add new district`}</option>
                    </select>
                    {A && (
                      <Hl
                        className={`absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 animate-spin pointer-events-none`}
                      />
                    )}
                  </div>
                  {M === `custom` && (
                    <input
                      type={`text`}
                      value={P}
                      onChange={(e) => F(e.target.value)}
                      placeholder={`Enter new district name`}
                      className={`input-field`}
                    />
                  )}
                </div>
                <div className={`space-y-2`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                  >{`Update Password (Leave blank to keep current)`}</label>
                  <div className={`relative group`}>
                    <input
                      type={w ? `text` : `password`}
                      placeholder={`Enter new password...`}
                      value={I.password}
                      onChange={(e) =>
                        ee({
                          ...I,
                          password: e.target.value,
                        })
                      }
                      className={`input-field pr-12`}
                    />
                    <button
                      type={`button`}
                      onClick={() => T(!w)}
                      className={`absolute right-4 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-[#0050A0] transition-colors`}
                    >
                      {w ? (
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
                    (C(!1), T(!1));
                  }}
                  className={`flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest`}
                >{`Cancel`}</button>
                <button
                  type={`submit`}
                  disabled={E}
                  className={`btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20`}
                >
                  {E ? (
                    <Hl className={`w-5 h-5 animate-spin`} />
                  ) : (
                    `Save Changes`
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default StaffDetails;
