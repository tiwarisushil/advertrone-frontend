import {
  useParams,
  useAuth,
  useStaffRoles,
  React,
  Z9,
  axios,
  Io,
  Y,
  Sd,
  Td,
  J,
  Hl,
  Tn,
  gc as Component_gc,
  Bl,
  od as Component_od,
  wu as Component_wu,
  Su,
  cd as Component_cd,
  wd,
  uu as Component_uu,
  xd,
  Bc,
  Hc,
  md as Component_md,
  Wve,
  fu as Component_fu,
  Ju,
  Dd,
} from "./shared.jsx";
const Tasks = () => {
  let { taskId: e } = useParams(),
    { user: t } = useAuth(),
    { options: n, getStaffRoleLabel: r } = useStaffRoles(),
    i = t?.role === `admin`,
    [a, o] = React.useState([]),
    [s, c] = React.useState([]),
    [l, u] = React.useState([]),
    [d, f] = React.useState({
      total: 0,
      leads: {},
    }),
    [p, m] = React.useState(``),
    h = React.useRef(!1),
    [g, _] = React.useState(``),
    [y, b] = React.useState(1),
    [x, S] = React.useState(!0),
    [C, w] = React.useState(!1),
    [T, E] = React.useState(!1),
    [D, O] = React.useState(!1),
    [k, A] = React.useState([]),
    [j, M] = React.useState([]),
    [N, P] = React.useState(!1),
    [F, I] = React.useState(Z9),
    [ee, te] = React.useState(!1),
    [L, R] = React.useState({
      isOpen: !1,
      title: ``,
      message: ``,
      onConfirm: () => {},
    }),
    [z, ne] = React.useState({
      title: ``,
      sortOrder: ``,
      responsibleStaff: `sales_executive`,
    }),
    re = () => ({
      headers: {
        Authorization: `Bearer ${t.token}`,
      },
    }),
    B = async () => {
      try {
        let e = i
            ? await axios.get(`${Io}/lead-tasks/summary`, re()).catch(() => ({
                data: null,
              }))
            : null,
          t = [
            axios.get(`${Io}/tasks`, re()),
            i
              ? axios.get(`${Io}/leads`, re())
              : axios.get(`${Io}/lead-tasks/my-work`, re()),
          ],
          [n, r] = await Promise.all(t);
        (o(Array.isArray(n.data) ? n.data : []),
          i
            ? (e?.data?.leads && f(e.data),
              c(Array.isArray(r.data) ? r.data : []))
            : u(Array.isArray(r.data) ? r.data : []));
      } catch (e) {
        (console.error(e), Y.error(`Failed to load task management data`));
      } finally {
        S(!1);
      }
    };
  React.useEffect(() => {
    B();
  }, []);
  let ie = () => {
    (m(``), h.current && ((h.current = !1), B(), Sd()));
  };
  (React.useEffect(() => {
    n.length !== 0 &&
      (n.some((e) => e.value === z.responsibleStaff) ||
        ne((e) => ({
          ...e,
          responsibleStaff: n[0].value,
        })));
  }, [n]),
    React.useEffect(() => {
      b(1);
    }, [g, e]));
  let ae = s.filter((e) => {
      let t = g.trim().toLowerCase();
      return (
        !t ||
        e.name?.toLowerCase().includes(t) ||
        e.phone?.includes(t) ||
        (e.leadId || ``).toLowerCase().includes(t)
      );
    }),
    oe = React.useMemo(() => (e ? a.find((t) => t._id === e) : null), [e, a]),
    V = React.useMemo(
      () => (e ? (oe ? ae.filter((e) => Td(e._id, oe._id, a, d)) : []) : ae),
      [ae, e, oe, a, d],
    ),
    se = React.useMemo(
      () => (e ? l.filter((t) => t.task?._id === e) : l),
      [l, e],
    ),
    ce = Math.max(1, Math.ceil(V.length / 20)),
    H = y * 20,
    U = H - 20,
    le = V.slice(U, H),
    ue = () =>
      a.length
        ? a.reduce((e, t) => Math.max(e, Number(t.sortOrder) || 0), 0) + 1
        : 1,
    de = () => {
      (ne({
        title: ``,
        sortOrder: String(ue()),
        responsibleStaff: n[0]?.value || `sales_executive`,
      }),
        E(!0));
    },
    fe = async (e) => {
      e.preventDefault();
      let t = Number(z.sortOrder);
      if (!z.title.trim() || !z.responsibleStaff)
        return Y.error(`Please enter a task type and select responsible staff`);
      if (!Number.isFinite(t) || t < 1)
        return Y.error(`Please enter a valid order number (1 or higher)`);
      te(!0);
      let n = Y.loading(`Adding task type...`);
      try {
        let { data: e } = await axios.post(
          `${Io}/tasks`,
          {
            title: z.title,
            responsibleStaff: z.responsibleStaff,
            sortOrder: t,
          },
          re(),
        );
        (Y.success(`Task type added`, {
          id: n,
        }),
          o((t) =>
            [...t, e].sort(
              (e, t) =>
                (e.sortOrder ?? 0) - (t.sortOrder ?? 0) ||
                new Date(e.createdAt) - new Date(t.createdAt),
            ),
          ),
          E(!1));
      } catch (e) {
        Y.error(e.response?.data?.message || e.message, {
          id: n,
        });
      } finally {
        te(!1);
      }
    },
    W = async () => {
      (I(Z9()), O(!0), P(!0));
      try {
        let [e, t] = await Promise.all([
          axios
            .get(`${Io}/staff/districts`, re())
            .catch(() => axios.get(`${Io}/districts`, re())),
          axios.get(`${Io}/staff`, re()),
        ]);
        (A(Array.isArray(e.data) ? e.data.map((e) => e.name || e) : []),
          M(
            Array.isArray(t.data)
              ? t.data.filter((e) => e.status === `active`)
              : [],
          ));
      } catch (e) {
        (console.error(e), Y.error(`Could not load districts or staff`));
      } finally {
        P(!1);
      }
    },
    G = React.useMemo(() => a.find((e) => e._id === F.taskId), [a, F.taskId]),
    pe = React.useMemo(() => {
      if (!F.district) return [];
      let e = F.district.trim().toLowerCase(),
        t = new Map(j.map((e) => [String(e._id), e])),
        n = s.filter((n) => {
          if ((n.district || ``).trim().toLowerCase() === e) return !0;
          let r = n.assignedTo?._id || n.assignedTo,
            i = r ? t.get(String(r)) : null;
          return i && (i.district || ``).trim().toLowerCase() === e
            ? !0
            : (n.address || ``).toLowerCase().includes(e);
        });
      return n.length > 0 ? n : s;
    }, [s, j, F.district]),
    me = React.useMemo(() => {
      if (!F.district) return [];
      let e = F.district.trim().toLowerCase(),
        t = G?.responsibleStaff;
      return j.filter(
        (n) =>
          (n.district || ``).trim().toLowerCase() === e && (!t || n.role === t),
      );
    }, [j, F.district, G]),
    he = async (e) => {
      e.preventDefault();
      let { district: t, leadId: n, taskId: r, assignedTo: i } = F;
      if (!t || !n || !r || !i)
        return Y.error(`Select district, client, task, and staff`);
      te(!0);
      let a = Y.loading(`Assigning task...`);
      try {
        (await axios.post(
          `${Io}/leads/${n}/tasks/assign`,
          {
            taskId: r,
            district: t,
            assignedTo: i,
          },
          re(),
        ),
          Y.success(`Task assigned`, {
            id: a,
          }),
          O(!1),
          I(Z9()),
          B(),
          Sd());
      } catch (e) {
        Y.error(e.response?.data?.message || `Assign failed`, {
          id: a,
        });
      } finally {
        te(!1);
      }
    },
    ge = (e) => {
      R({
        isOpen: !0,
        title: `Delete task type?`,
        message: `This task type will be removed permanently.`,
        onConfirm: async () => {
          let t = Y.loading(`Deleting...`);
          try {
            (await axios.delete(`${Io}/tasks/${e}`, re()),
              o((t) => t.filter((t) => t._id !== e)),
              Y.success(`Task type deleted`, {
                id: t,
              }));
          } catch (e) {
            Y.error(e.response?.data?.message || `Delete failed`, {
              id: t,
            });
          }
        },
      });
    };
  return x ? (
    <div className={`flex flex-col items-center justify-center h-64 gap-4`}>
      <Hl className={`w-8 h-8 text-[#0050A0] animate-spin`} />
      <p
        className={`text-xs font-black text-slate-600 uppercase tracking-widest`}
      >{`Loading...`}</p>
    </div>
  ) : (
    <div
      className={`space-y-6 lg:space-y-8 animate-in fade-in duration-500 pb-20`}
    >
      <div
        className={`flex flex-col md:flex-row md:items-center justify-between gap-4`}
      >
        <div>
          {oe && (
            <Tn
              to={`/dashboard/tasks`}
              className={`inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-[#0050A0] hover:underline mb-2`}
            >
              <Component_gc className={`w-3.5 h-3.5`} />
              {`All task management`}
            </Tn>
          )}
          <h1
            className={`text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3`}
          >
            <Bl className={`w-7 h-7 text-[#0050A0]`} />
            {oe ? oe.title : `Task Management`}
          </h1>
          <p className={`text-slate-600 text-sm font-bold`}>
            {oe
              ? `Leads whose current workflow step is this task type`
              : i
                ? `Assign workflow tasks to leads and track completion`
                : `Your assigned lead tasks`}
          </p>
        </div>
        {i && (
          <div
            className={`flex flex-wrap items-center gap-2 self-start md:self-center`}
          >
            <button type={`button`} onClick={W} className={`btn-primary`}>
              <Component_od className={`w-5 h-5`} />
              {`Assign Task`}
            </button>
            <button
              type={`button`}
              onClick={() => w(!0)}
              className={`btn-secondary`}
            >
              <Component_wu className={`w-5 h-5`} />
              {`Manage Task Types`}
            </button>
          </div>
        )}
      </div>
      {i ? (
        <div className={`space-y-6`}>
          <div className={`glass-card overflow-hidden`}>
            <div
              className={`p-4 md:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center gap-4`}
            >
              <div className={`relative flex-1`}>
                <Su
                  className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400`}
                />
                <input
                  type={`text`}
                  placeholder={`Search by name, phone, or lead ID...`}
                  value={g}
                  onChange={(e) => _(e.target.value)}
                  className={`input-field pl-10`}
                />
              </div>
              <div
                className={`flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100 self-start sm:self-center shrink-0`}
              >
                <Component_cd className={`w-4 h-4 text-[#0050A0]`} />
                <span
                  className={`text-[10px] font-black uppercase text-slate-600 tracking-widest`}
                >
                  {V.length}
                  {` Leads`}
                </span>
              </div>
            </div>
            <div className={`overflow-x-auto`}>
              <table
                className={`w-full text-left border-collapse min-w-[760px]`}
              >
                <thead>
                  <tr className={`bg-slate-50/80 border-b border-slate-100`}>
                    <th
                      className={`p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest`}
                    >{`Lead`}</th>
                    <th
                      className={`p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest`}
                    >{`Phone`}</th>
                    <th
                      className={`p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest`}
                    >{`Lead status`}</th>
                    <th
                      className={`p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest`}
                    >{`Current task`}</th>
                    <th
                      className={`p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest hidden md:table-cell`}
                    >{`Assigned to`}</th>
                    <th className={`p-4 w-28`} />
                  </tr>
                </thead>
                <tbody className={`divide-y divide-slate-50`}>
                  {le.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className={`p-12 text-center text-sm font-bold text-slate-500`}
                      >
                        {e && !oe
                          ? `Task type not found.`
                          : oe
                            ? `No leads are currently on this task type.`
                            : `No leads match your search.`}
                      </td>
                    </tr>
                  ) : (
                    le.map((e) => {
                      let t = wd(e, d);
                      return (
                        <tr
                          className={`cursor-pointer transition-colors hover:bg-slate-50/80`}
                          onClick={() => m(e._id)}
                          key={e._id}
                        >
                          <td className={`p-4`}>
                            <p className={`font-black text-slate-900 text-sm`}>
                              {e.name}
                            </p>
                            <p
                              className={`text-[9px] font-bold text-slate-400 uppercase mt-0.5`}
                            >
                              {`#`}
                              {e.leadId || e._id.slice(-6).toUpperCase()}
                            </p>
                          </td>
                          <td className={`p-4`}>
                            <span
                              className={`text-xs font-bold text-slate-600 flex items-center gap-1.5`}
                            >
                              <Component_uu
                                className={`w-3.5 h-3.5 text-slate-300`}
                              />
                              {e.phone}
                            </span>
                          </td>
                          <td className={`p-4`}>
                            <span
                              className={`text-[9px] font-black uppercase text-slate-600 max-w-[140px] line-clamp-2`}
                            >
                              {e.status}
                            </span>
                          </td>
                          <td className={`p-4`}>
                            <span
                              className={`inline-block px-2 py-1 rounded-md border text-[9px] font-black uppercase ${xd[t.tone]}`}
                            >
                              {t.label}
                            </span>
                            {t.progress && (
                              <p
                                className={`text-[9px] font-bold text-slate-400 uppercase mt-1`}
                              >
                                {t.progress}
                              </p>
                            )}
                          </td>
                          <td className={`p-4 hidden md:table-cell`}>
                            <span
                              className={`text-xs font-bold text-[#0050A0]`}
                            >
                              {t.holder || e.assignedTo?.name || `Unassigned`}
                            </span>
                          </td>
                          <td className={`p-4 text-right`}>
                            <button
                              type={`button`}
                              onClick={(t) => {
                                (t.stopPropagation(), m(e._id));
                              }}
                              className={`text-[9px] font-black uppercase tracking-widest px-3 py-2 rounded-xl border transition-all bg-white text-slate-600 border-slate-200 hover:border-[#0050A0] hover:text-[#0050A0]`}
                            >{`Tasks`}</button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
            {V.length > 20 && (
              <div
                className={`flex items-center justify-center gap-3 p-4 border-t border-slate-100`}
              >
                <button
                  type={`button`}
                  disabled={y === 1}
                  onClick={() => b((e) => e - 1)}
                  className={`p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-30`}
                >
                  <Bc className={`w-5 h-5`} />
                </button>
                <div
                  className={`flex items-center gap-1 flex-wrap justify-center`}
                >
                  {[...Array(ce)].map((e, t) => (
                    <button
                      type={`button`}
                      onClick={() => b(t + 1)}
                      className={`w-9 h-9 rounded-lg font-black text-xs transition-all ${y === t + 1 ? `bg-[#0050A0] text-white shadow-sm` : `bg-white text-slate-600 border border-slate-200`}`}
                      key={t}
                    >
                      {t + 1}
                    </button>
                  ))}
                </div>
                <button
                  type={`button`}
                  disabled={y === ce}
                  onClick={() => b((e) => e + 1)}
                  className={`p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-30`}
                >
                  <Hc className={`w-5 h-5`} />
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className={`space-y-4`}>
          {se.length === 0 ? (
            <div className={`glass-card p-12 text-center`}>
              <p
                className={`font-black text-slate-800`}
              >{`No pending tasks`}</p>
              <p
                className={`text-slate-500 text-sm font-bold mt-1`}
              >{`Assignments from admin will appear here.`}</p>
            </div>
          ) : (
            se.map((e) => (
              <div
                className={`glass-card p-5 flex items-center justify-between gap-4`}
                key={e._id}
              >
                <div>
                  <p
                    className={`text-[9px] font-black uppercase tracking-widest text-[#0050A0]`}
                  >
                    {e.task?.title}
                  </p>
                  <p className={`font-black text-slate-900`}>{e.lead?.name}</p>
                  <p className={`text-[10px] font-bold text-slate-500 mt-1`}>
                    {e.lead?.phone}
                  </p>
                </div>
                <button
                  type={`button`}
                  onClick={() => m(e.lead?._id)}
                  className={`px-4 py-2 bg-[#0050A0] text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-1`}
                >
                  {`Open `}
                  <Hc className={`w-4 h-4`} />
                </button>
              </div>
            ))
          )}
        </div>
      )}
      {p && (
        <div
          className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 md:p-6 overflow-y-auto`}
        >
          <div
            className={`bg-white w-full max-w-4xl max-h-[90vh] rounded-[2rem] shadow-xl flex flex-col overflow-hidden my-auto`}
          >
            <div
              className={`p-6 border-b border-slate-100 bg-[#0050A0]/5 flex items-center justify-between shrink-0`}
            >
              <div>
                <p
                  className={`text-[10px] font-black text-slate-500 uppercase tracking-widest`}
                >{`Lead workflow`}</p>
                <h2 className={`text-xl font-black text-[#0050A0]`}>
                  {i
                    ? s.find((e) => e._id === p)?.name
                    : l.find((e) => e.lead?._id === p)?.lead?.name}
                </h2>
              </div>
              <button
                type={`button`}
                onClick={ie}
                className={`p-2 hover:bg-slate-100 rounded-lg text-slate-500`}
              >
                {<Component_md className={`w-6 h-6`} />}
              </button>
            </div>
            <div className={`overflow-y-auto flex-1`}>
              <Wve
                leadId={p}
                user={t}
                isAdmin={i}
                embedded={!0}
                leadDistrict={s.find((e) => e._id === p)?.district || ``}
                onChanged={() => {
                  h.current = !0;
                }}
              />
            </div>
          </div>
        </div>
      )}
      {C && i && (
        <div
          className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 md:p-6`}
        >
          <div
            className={`bg-white w-full max-w-3xl max-h-[90vh] rounded-[2rem] shadow-xl flex flex-col overflow-hidden`}
          >
            <div
              className={`p-6 md:p-8 border-b border-slate-100 bg-[#0050A0]/5 flex items-center justify-between shrink-0`}
            >
              <div>
                <h2
                  className={`text-xl md:text-2xl font-black text-[#0050A0]`}
                >{`Task types`}</h2>
                <p
                  className={`text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1`}
                >{`Order controls which task auto-assigns first on lead convert; next tasks assign when the previous is marked done`}</p>
              </div>
              <div className={`flex items-center gap-2`}>
                <button
                  type={`button`}
                  onClick={de}
                  className={`btn-secondary !py-2 !px-4 text-[10px]`}
                >
                  <Component_fu className={`w-4 h-4`} />
                  {`Add`}
                </button>
                <button
                  type={`button`}
                  onClick={() => {
                    (w(!1), E(!1));
                  }}
                  className={`p-2 hover:bg-slate-100 rounded-lg text-slate-500`}
                >
                  {<Component_md className={`w-6 h-6`} />}
                </button>
              </div>
            </div>
            <div className={`overflow-y-auto flex-1 p-4 md:p-6`}>
              {a.length === 0 ? (
                <p
                  className={`text-center py-12 text-sm font-bold text-slate-500`}
                >{`No task types yet. Click Add to create one.`}</p>
              ) : (
                <table className={`w-full text-left border-collapse`}>
                  <thead>
                    <tr className={`border-b border-slate-100`}>
                      <th
                        className={`p-3 text-[10px] font-black text-slate-400 uppercase tracking-widest w-20`}
                      >{`Order`}</th>
                      <th
                        className={`p-3 text-[10px] font-black text-slate-400 uppercase tracking-widest`}
                      >{`Task type`}</th>
                      <th
                        className={`p-3 text-[10px] font-black text-slate-400 uppercase tracking-widest`}
                      >{`Responsible staff`}</th>
                      <th className={`p-3 w-12`} />
                    </tr>
                  </thead>
                  <tbody className={`divide-y divide-slate-50`}>
                    {[...a]
                      .sort(
                        (e, t) =>
                          (e.sortOrder ?? 0) - (t.sortOrder ?? 0) ||
                          new Date(e.createdAt) - new Date(t.createdAt),
                      )
                      .map((e) => (
                        <tr className={`hover:bg-slate-50/80`} key={e._id}>
                          <td
                            className={`p-3 text-sm font-black text-slate-600 tabular-nums`}
                          >
                            {e.sortOrder ?? `—`}
                          </td>
                          <td
                            className={`p-3 font-black text-slate-900 text-sm`}
                          >
                            {e.title}
                          </td>
                          <td
                            className={`p-3 text-xs font-bold text-[#0050A0]`}
                          >
                            {r(e.responsibleStaff)}
                          </td>
                          <td className={`p-3 text-right`}>
                            <button
                              type={`button`}
                              onClick={() => ge(e._id)}
                              className={`p-2 text-slate-300 hover:text-red-600 rounded-lg`}
                            >
                              <Ju className={`w-4 h-4`} />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}
      {D && i && (
        <div
          className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 md:p-6`}
        >
          <div
            className={`bg-white w-full max-w-md rounded-[2rem] shadow-xl overflow-hidden max-h-[90vh] flex flex-col`}
          >
            <div
              className={`p-6 border-b border-slate-100 bg-[#0050A0]/5 flex justify-between items-start shrink-0`}
            >
              <div>
                <h2
                  className={`text-xl font-black text-[#0050A0]`}
                >{`Assign task`}</h2>
                <p
                  className={`text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1`}
                >{`District → client → task → staff`}</p>
              </div>
              <button
                type={`button`}
                onClick={() => O(!1)}
                className={`p-2 hover:bg-slate-100 rounded-lg text-slate-500`}
              >
                {<Component_md className={`w-6 h-6`} />}
              </button>
            </div>
            {N ? (
              <div className={`p-12 flex flex-col items-center gap-3`}>
                <Hl className={`w-8 h-8 text-[#0050A0] animate-spin`} />
                <p
                  className={`text-xs font-black text-slate-500 uppercase tracking-widest`}
                >{`Loading...`}</p>
              </div>
            ) : (
              <form onSubmit={he} className={`p-6 space-y-4 overflow-y-auto`}>
                <div className={`space-y-2`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                  >{`District *`}</label>
                  <select
                    required={!0}
                    value={F.district}
                    onChange={(e) =>
                      I({
                        district: e.target.value,
                        leadId: ``,
                        taskId: ``,
                        assignedTo: ``,
                      })
                    }
                    className={`input-field bg-white`}
                  >
                    <option value={``}>{`Select district`}</option>
                    {k.map((e) => (
                      <option value={e} key={e}>
                        {e}
                      </option>
                    ))}
                  </select>
                </div>
                <div className={`space-y-2`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                  >{`Client (lead) *`}</label>
                  <select
                    required={!0}
                    disabled={!F.district}
                    value={F.leadId}
                    onChange={(e) =>
                      I((t) => ({
                        ...t,
                        leadId: e.target.value,
                        taskId: ``,
                        assignedTo: ``,
                      }))
                    }
                    className={`input-field bg-white disabled:opacity-50`}
                  >
                    <option value={``}>{`Select client`}</option>
                    {pe.map((e) => (
                      <option value={e._id} key={e._id}>
                        {e.name}
                        {` — `}
                        {e.phone}
                        {e.leadId ? ` (#${e.leadId})` : ``}
                      </option>
                    ))}
                  </select>
                </div>
                <div className={`space-y-2`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                  >{`Task *`}</label>
                  <select
                    required={!0}
                    disabled={!F.leadId}
                    value={F.taskId}
                    onChange={(e) =>
                      I((t) => ({
                        ...t,
                        taskId: e.target.value,
                        assignedTo: ``,
                      }))
                    }
                    className={`input-field bg-white disabled:opacity-50`}
                  >
                    <option value={``}>{`Select task`}</option>
                    {a.map((e) => (
                      <option value={e._id} key={e._id}>
                        {e.title}
                        {` (`}
                        {r(e.responsibleStaff)}
                        {`)`}
                      </option>
                    ))}
                  </select>
                </div>
                <div className={`space-y-2`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                  >{`Staff *`}</label>
                  <select
                    required={!0}
                    disabled={!F.taskId}
                    value={F.assignedTo}
                    onChange={(e) =>
                      I((t) => ({
                        ...t,
                        assignedTo: e.target.value,
                      }))
                    }
                    className={`input-field bg-white disabled:opacity-50`}
                  >
                    <option value={``}>{`Select staff`}</option>
                    {me.map((e) => (
                      <option value={e._id} key={e._id}>
                        {e.name}
                        {` — `}
                        {r(e.role)}
                      </option>
                    ))}
                  </select>
                  {F.taskId && me.length === 0 && (
                    <p
                      className={`text-[10px] font-bold text-amber-700`}
                    >{`No active staff in this district for this task role.`}</p>
                  )}
                </div>
                <button
                  type={`submit`}
                  disabled={ee || me.length === 0}
                  className={`btn-primary w-full justify-center py-4`}
                >
                  {ee ? <Hl className={`w-5 h-5 animate-spin`} /> : `Assign`}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
      {T && i && (
        <div
          className={`fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[110] flex items-center justify-center p-6`}
        >
          <div
            className={`bg-white w-full max-w-md rounded-[2rem] shadow-xl overflow-hidden`}
          >
            <div
              className={`p-6 border-b border-slate-100 flex justify-between items-center`}
            >
              <h3
                className={`text-lg font-black text-[#0050A0]`}
              >{`Add task type`}</h3>
              <button
                type={`button`}
                onClick={() => E(!1)}
                className={`p-2 text-slate-400`}
              >
                {<Component_md className={`w-5 h-5`} />}
              </button>
            </div>
            <form onSubmit={fe} className={`p-6 space-y-4`}>
              <div className={`space-y-2`}>
                <label
                  className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                >{`Task type *`}</label>
                <input
                  type={`text`}
                  required={!0}
                  value={z.title}
                  onChange={(e) =>
                    ne({
                      ...z,
                      title: e.target.value,
                    })
                  }
                  className={`input-field`}
                  placeholder={`e.g. Net Metering, Installation`}
                />
              </div>
              <div className={`space-y-2`}>
                <label
                  className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                >{`Order *`}</label>
                <input
                  type={`number`}
                  min={1}
                  required={!0}
                  value={z.sortOrder}
                  onChange={(e) =>
                    ne({
                      ...z,
                      sortOrder: e.target.value,
                    })
                  }
                  className={`input-field`}
                  placeholder={`e.g. 1`}
                />
                <p
                  className={`text-[9px] font-bold text-slate-400 ml-1`}
                >{`Lower numbers assign first when a lead is converted (1 = first task).`}</p>
              </div>
              <div className={`space-y-2`}>
                <label
                  className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                >{`Responsible staff *`}</label>
                <select
                  value={z.responsibleStaff}
                  onChange={(e) =>
                    ne({
                      ...z,
                      responsibleStaff: e.target.value,
                    })
                  }
                  className={`input-field bg-white`}
                  required={!0}
                >
                  {n.map((e) => (
                    <option value={e.value} key={e.value}>
                      {e.label}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type={`submit`}
                disabled={ee}
                className={`btn-primary w-full justify-center py-4`}
              >
                {ee ? <Hl className={`w-5 h-5 animate-spin`} /> : `Save`}
              </button>
            </form>
          </div>
        </div>
      )}
      <Dd
        isOpen={L.isOpen}
        onClose={() =>
          R({
            ...L,
            isOpen: !1,
          })
        }
        onConfirm={L.onConfirm}
        title={L.title}
        message={L.message}
        type={`danger`}
        confirmText={`Delete`}
      />
    </div>
  );
};
export default Tasks;
