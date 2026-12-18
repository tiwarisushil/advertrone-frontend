import { API_BASE } from "./backend.js";
import {
  React,
  useAuth,
  useNavigate,
  axios,
  J,
  Hl,
  Ku,
  il,
  Jc,
  Xu,
  Uy,
  WH,
  BL,
  CN,
  SN,
  mc as Component_mc,
  gd as Component_gd,
  cl,
  ul,
  nu,
  fd,
  ud,
  Sc,
  KH,
  Hz,
  NB,
  RB,
  uB as Component_uB,
  wH as Component_wH,
  TB,
} from "./shared.jsx";
const DashboardStats = () => {
  let [e, t] = React.useState(null),
    [n, r] = React.useState(!0),
    { user: i } = useAuth(),
    a = useNavigate();
  if (
    (React.useEffect(() => {
      (async () => {
        try {
          let e = {
              headers: {
                Authorization: `Bearer ${i.token}`,
              },
            },
            { data: n } = await axios.get(`${API_BASE}/dashboard/stats`, e);
          t(n);
        } catch (e) {
          console.error(e);
        } finally {
          r(!1);
        }
      })();
    }, [i.token]),
    n)
  )
    return (
      <div className={`flex flex-col items-center justify-center h-64 gap-4`}>
        <Hl className={`w-10 h-10 text-[#0050A0] animate-spin`} />
        <p
          className={`text-xs font-black text-slate-500 uppercase tracking-widest`}
        >{`Compiling Analytics...`}</p>
      </div>
    );
  if (e?.role === `telecaller`) {
    let t = [
      {
        title: `Assigned Overall Leads`,
        value: e?.totalContacts || 0,
        icon: Ku,
        color: `text-[#0050A0]`,
        bg: `bg-[#0050A0]/5`,
        path: `/dashboard/contacts`,
        desc: `Total assigned`,
      },
      {
        title: `New / Uncalled`,
        value: e?.pendingContacts || 0,
        icon: il,
        color: `text-orange-700`,
        bg: `bg-orange-50`,
        path: `/dashboard/contacts`,
        desc: `Awaiting calls`,
      },
      {
        title: `Converted Leads`,
        value: e?.convertedContacts || 0,
        icon: Jc,
        color: `text-emerald-700`,
        bg: `bg-emerald-50`,
        path: `/dashboard/contacts`,
        desc: `Sent to pipeline`,
      },
      {
        title: `Success Rate`,
        value: e?.totalContacts
          ? `${Math.round(((e.convertedContacts || 0) / e.totalContacts) * 100)}%`
          : `0%`,
        icon: Xu,
        color: `text-purple-700`,
        bg: `bg-purple-50`,
        path: `/dashboard/contacts`,
        desc: `Conversion rate`,
      },
    ];
    return (
      <div
        className={`space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-700 pb-10`}
      >
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-3`}>
          {t.map((e, t) => (
            <div
              onClick={() => a(e.path)}
              className={`bg-white p-3 lg:p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all cursor-pointer group active:scale-95 flex items-center gap-3`}
              key={t}
            >
              <div
                className={`w-10 h-10 rounded-xl ${e.bg} flex items-center justify-center shrink-0`}
              >
                {<e.icon className={`w-5 h-5 ${e.color}`} />}
              </div>
              <div className={`min-w-0`}>
                <p
                  className={`text-[8px] font-black text-slate-400 uppercase tracking-widest truncate`}
                >
                  {e.title}
                </p>
                <h2
                  className={`text-xl font-black text-slate-900 tracking-tight leading-none mt-0.5`}
                >
                  {e.value}
                </h2>
              </div>
            </div>
          ))}
        </div>
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-4`}>
          <div
            className={`lg:col-span-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col`}
          >
            <div className={`mb-4 text-center`}>
              <h3
                className={`text-xs font-black text-slate-900 uppercase tracking-tighter`}
              >{`Overall Leads Directory status`}</h3>
              <p
                className={`text-[8px] font-bold text-slate-400 uppercase tracking-widest`}
              >{`Call List Breakdown`}</p>
            </div>
            <div className={`h-48 w-full relative`}>
              <Uy width={`100%`} height={`100%`}>
                <WH>
                  <BL
                    data={e?.contactStatusDistribution || []}
                    cx={`50%`}
                    cy={`50%`}
                    innerRadius={45}
                    outerRadius={60}
                    paddingAngle={5}
                    dataKey={`value`}
                  >
                    {(e?.contactStatusDistribution || []).map((e, t) => (
                      <CN
                        fill={
                          [
                            `#0050A0`,
                            `#E07000`,
                            `#10b981`,
                            `#7c3aed`,
                            `#ec4899`,
                            `#6366f1`,
                          ][t % 6]
                        }
                        key={`cell-${t}`}
                      />
                    ))}
                  </BL>
                  <SN
                    contentStyle={{
                      borderRadius: `12px`,
                      border: `none`,
                      boxShadow: `0 5px 15px rgba(0,0,0,0.1)`,
                      padding: `8px`,
                    }}
                    itemStyle={{
                      fontWeight: 900,
                      fontSize: `8px`,
                      textTransform: `uppercase`,
                    }}
                  />
                </WH>
              </Uy>
              <div
                className={`absolute inset-0 flex flex-col items-center justify-center pointer-events-none`}
              >
                <span
                  className={`text-[7px] font-black text-slate-400 uppercase`}
                >{`Assigned`}</span>
                <span className={`text-sm font-black text-slate-900`}>
                  {e?.totalContacts || 0}
                </span>
              </div>
            </div>
            <div
              className={`mt-4 space-y-1.5 max-h-32 overflow-y-auto custom-scrollbar pr-1`}
            >
              {(e?.contactStatusDistribution || []).map((e, t) => (
                <div
                  className={`flex items-center justify-between text-[8px] font-black`}
                  key={t}
                >
                  <div className={`flex items-center gap-1.5 min-w-0`}>
                    <div
                      className={`w-1.5 h-1.5 rounded-full shrink-0`}
                      style={{
                        backgroundColor: [
                          `#0050A0`,
                          `#E07000`,
                          `#10b981`,
                          `#7c3aed`,
                          `#ec4899`,
                          `#6366f1`,
                        ][t % 6],
                      }}
                    />
                    <span className={`text-slate-500 uppercase truncate`}>
                      {e.name}
                    </span>
                  </div>
                  <span className={`text-slate-900`}>{e.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div
            className={`lg:col-span-6 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col`}
          >
            <div className={`flex items-center justify-between mb-4`}>
              <h3
                className={`text-xs font-black text-slate-900 uppercase tracking-tighter`}
              >{`Recent Calls / Actions`}</h3>
              <Component_mc className={`w-3.5 h-3.5 text-slate-400`} />
            </div>
            <div
              className={`space-y-4 flex-1 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar`}
            >
              {e?.recentContacts?.length > 0 ? (
                e.recentContacts.map((e) => (
                  <div
                    className={`flex gap-3 group cursor-pointer`}
                    onClick={() => a(`/dashboard/contacts`)}
                    key={e._id}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-[#0050A0] group-hover:text-white transition-all shrink-0`}
                    >
                      {<Component_gd className={`w-4 h-4`} />}
                    </div>
                    <div className={`min-w-0 flex-1`}>
                      <div className={`flex justify-between items-start`}>
                        <p
                          className={`text-[10px] text-slate-900 font-black group-hover:text-[#0050A0] transition-colors truncate uppercase leading-tight`}
                        >
                          {e.name}
                        </p>
                        <span
                          className={`text-[8px] px-1.5 py-0.5 rounded bg-slate-50 font-black text-slate-500 uppercase border border-slate-100`}
                        >
                          {e.status}
                        </span>
                      </div>
                      <p
                        className={`text-[8px] text-slate-400 font-bold mt-0.5 truncate uppercase`}
                      >
                        {e.remarks || `No remarks added`}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p
                  className={`text-[8px] font-black text-slate-300 uppercase text-center mt-10`}
                >{`No recent calls`}</p>
              )}
            </div>
            <button
              onClick={() => a(`/dashboard/contacts`)}
              className={`mt-4 w-full py-2.5 bg-[#0050A0] text-white rounded-xl font-black text-[9px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20 hover:bg-[#003B78] transition-all`}
            >{`Go to My Overall Leads`}</button>
          </div>
        </div>
      </div>
    );
  }
  let o = [
    {
      title: `Gross Revenue`,
      value: e?.totalRevenue ? `₹${(e.totalRevenue / 1e5).toFixed(2)}L` : `₹0`,
      icon: cl,
      color: `text-emerald-600`,
      bg: `from-emerald-500/10 to-emerald-500/5`,
      border: `border-emerald-500/20`,
      path: `/dashboard/payments`,
      desc: `Lifetime collections`,
    },
    {
      title: `Pipeline Value`,
      value: e?.pipelineValue
        ? `₹${(e.pipelineValue / 1e5).toFixed(2)}L`
        : `₹0`,
      icon: ul,
      color: `text-blue-600`,
      bg: `from-blue-500/10 to-blue-500/5`,
      border: `border-blue-500/20`,
      path: `/dashboard/quotations`,
      desc: `Active Quotations`,
    },
    {
      title: `Confirmed Orders`,
      value: e?.totalOrders || 0,
      icon: nu,
      color: `text-indigo-600`,
      bg: `from-indigo-500/10 to-indigo-500/5`,
      border: `border-indigo-500/20`,
      path: `/dashboard/orders`,
      desc: `Paid conversions`,
    },
    {
      title: `Active Installs`,
      value: e?.activeInstallations || 0,
      icon: fd,
      color: `text-amber-600`,
      bg: `from-amber-500/10 to-amber-500/5`,
      border: `border-amber-500/20`,
      path: `/dashboard/orders`,
      desc: `In progress`,
    },
    {
      title: `Completed Installs`,
      value: e?.completedInstallations || 0,
      icon: Jc,
      color: `text-teal-600`,
      bg: `from-teal-500/10 to-teal-500/5`,
      border: `border-teal-500/20`,
      path: `/dashboard/orders`,
      desc: `Handed over`,
    },
    {
      title: `Total Pipeline`,
      value: e?.totalLeads || 0,
      icon: Ku,
      color: `text-purple-600`,
      bg: `from-purple-500/10 to-purple-500/5`,
      border: `border-purple-500/20`,
      path: `/dashboard/leads`,
      desc: `Total leads generated`,
    },
    {
      title: `Pending Leads`,
      value: e?.pendingLeads || 0,
      icon: il,
      color: `text-orange-600`,
      bg: `from-orange-500/10 to-orange-500/5`,
      border: `border-orange-500/20`,
      path: `/dashboard/leads`,
      desc: `Awaiting action`,
    },
    {
      title: `Team Strength`,
      value: e?.staffCount || 0,
      icon: ud,
      color: `text-pink-600`,
      bg: `from-pink-500/10 to-pink-500/5`,
      border: `border-pink-500/20`,
      path: `/dashboard/staff`,
      desc: `Active operatives`,
    },
  ];
  return (
    <div
      className={`space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-700 pb-10`}
    >
      <div className={`grid grid-cols-2 md:grid-cols-4 gap-4`}>
        {o.map((e, t) => (
          <div
            onClick={() => a(e.path)}
            className={`bg-gradient-to-br ${e.bg} p-4 rounded-2xl border ${e.border} backdrop-blur-sm shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group flex flex-col justify-between`}
            key={t}
          >
            <div className={`flex justify-between items-start mb-2`}>
              <div
                className={`w-10 h-10 rounded-xl bg-white/60 shadow-sm flex items-center justify-center shrink-0`}
              >
                {<e.icon className={`w-5 h-5 ${e.color}`} />}
              </div>
              <Sc
                className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ${e.color}`}
              />
            </div>
            <div>
              <h2
                className={`text-2xl font-black text-slate-800 tracking-tight leading-none mb-1`}
              >
                {e.value}
              </h2>
              <p
                className={`text-[10px] font-black text-slate-600 uppercase tracking-widest truncate`}
              >
                {e.title}
              </p>
              <p
                className={`text-[8px] font-bold text-slate-400 mt-1 uppercase truncate`}
              >
                {e.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className={`grid grid-cols-1 lg:grid-cols-12 gap-6`}>
        <div
          className={`lg:col-span-8 bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col`}
        >
          <div className={`flex items-center justify-between mb-6`}>
            <div>
              <h3
                className={`text-sm font-black text-slate-900 uppercase tracking-tighter`}
              >{`Revenue Trajectory`}</h3>
              <p
                className={`text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5`}
              >{`Monthly Collections (Last 6 Months)`}</p>
            </div>
            <div
              className={`flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100 shadow-inner`}
            >
              <Xu className={`w-4 h-4 text-emerald-600`} />
              <span
                className={`text-[9px] font-black text-emerald-700 uppercase tracking-widest`}
              >{`Growth`}</span>
            </div>
          </div>
          <div className={`flex-1 min-h-[250px] w-full`}>
            <Uy width={`100%`} height={`100%`}>
              <KH
                data={e?.revenueChartData || []}
                margin={{
                  top: 10,
                  right: 10,
                  left: -20,
                  bottom: 0,
                }}
              >
                <defs>
                  <linearGradient
                    id={`colorRevenue`}
                    x1={`0`}
                    y1={`0`}
                    x2={`0`}
                    y2={`1`}
                  >
                    <stop
                      offset={`5%`}
                      stopColor={`#059669`}
                      stopOpacity={0.3}
                    />
                    <stop
                      offset={`95%`}
                      stopColor={`#059669`}
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <Hz strokeDasharray={`3 3`} vertical={!1} stroke={`#f1f5f9`} />
                <NB
                  dataKey={`name`}
                  axisLine={!1}
                  tickLine={!1}
                  tick={{
                    fill: `#64748b`,
                    fontSize: 10,
                    fontWeight: 800,
                  }}
                  dy={10}
                />
                <RB
                  axisLine={!1}
                  tickLine={!1}
                  tick={{
                    fill: `#64748b`,
                    fontSize: 10,
                    fontWeight: 800,
                  }}
                  tickFormatter={(e) =>
                    `₹${e >= 1e3 ? (e / 1e3).toFixed(0) + `k` : e}`
                  }
                />
                <SN
                  contentStyle={{
                    borderRadius: `16px`,
                    border: `none`,
                    boxShadow: `0 20px 40px -10px rgb(0 0 0 / 0.1)`,
                    padding: `12px`,
                  }}
                  itemStyle={{
                    fontWeight: 900,
                    color: `#059669`,
                    fontSize: `12px`,
                  }}
                  formatter={(e) => [`₹${e.toLocaleString()}`, `Revenue`]}
                  cursor={{
                    stroke: `#10b981`,
                    strokeWidth: 1,
                    strokeDasharray: `4 4`,
                  }}
                />
                <Component_uB
                  type={`monotone`}
                  dataKey={`revenue`}
                  stroke={`#059669`}
                  strokeWidth={4}
                  fillOpacity={1}
                  fill={`url(#colorRevenue)`}
                  animationDuration={1500}
                />
              </KH>
            </Uy>
          </div>
        </div>
        <div
          className={`lg:col-span-4 bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col`}
        >
          <div className={`mb-6`}>
            <h3
              className={`text-sm font-black text-slate-900 uppercase tracking-tighter`}
            >{`Sales Funnel`}</h3>
            <p
              className={`text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5`}
            >{`Conversion Drop-off`}</p>
          </div>
          <div className={`flex-1 min-h-[250px] w-full`}>
            <Uy width={`100%`} height={`100%`}>
              {
                <Component_wH
                  data={e?.funnelData || []}
                  layout={`vertical`}
                  margin={{
                    top: 0,
                    right: 30,
                    left: 30,
                    bottom: 0,
                  }}
                >
                  <Hz
                    strokeDasharray={`3 3`}
                    horizontal={!1}
                    stroke={`#f1f5f9`}
                  />
                  <NB type={`number`} hide={!0} />
                  <RB
                    dataKey={`name`}
                    type={`category`}
                    axisLine={!1}
                    tickLine={!1}
                    tick={{
                      fill: `#475569`,
                      fontSize: 9,
                      fontWeight: 900,
                    }}
                    width={100}
                  />
                  <SN
                    cursor={{
                      fill: `#f8fafc`,
                    }}
                    contentStyle={{
                      borderRadius: `12px`,
                      border: `1px solid #e2e8f0`,
                      boxShadow: `0 10px 25px -5px rgb(0 0 0 / 0.1)`,
                    }}
                    itemStyle={{
                      fontWeight: 900,
                      fontSize: `12px`,
                      color: `#1e293b`,
                    }}
                  />
                  <TB
                    dataKey={`value`}
                    fill={`#3b82f6`}
                    radius={[0, 8, 8, 0]}
                    barSize={24}
                  >
                    {(e?.funnelData || []).map((e, t) => (
                      <CN
                        fill={[`#3b82f6`, `#8b5cf6`, `#10b981`][t % 3]}
                        key={`cell-${t}`}
                      />
                    ))}
                  </TB>
                </Component_wH>
              }
            </Uy>
          </div>
        </div>
        <div
          className={`lg:col-span-6 bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col`}
        >
          <div className={`mb-4`}>
            <h3
              className={`text-sm font-black text-slate-900 uppercase tracking-tighter`}
            >{`Lead Status Overview`}</h3>
            <p
              className={`text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5`}
            >{`Distribution by Phase`}</p>
          </div>
          <div
            className={`h-48 w-full relative flex items-center justify-center`}
          >
            <Uy width={`100%`} height={`100%`}>
              <WH>
                <BL
                  data={e?.statusDistribution || []}
                  cx={`50%`}
                  cy={`50%`}
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey={`value`}
                >
                  {(e?.statusDistribution || []).map((e, t) => (
                    <CN
                      fill={
                        [
                          `#3b82f6`,
                          `#10b981`,
                          `#f59e0b`,
                          `#ef4444`,
                          `#8b5cf6`,
                          `#ec4899`,
                        ][t % 6]
                      }
                      key={`cell-${t}`}
                    />
                  ))}
                </BL>
                <SN
                  contentStyle={{
                    borderRadius: `16px`,
                    border: `none`,
                    boxShadow: `0 10px 25px rgba(0,0,0,0.1)`,
                    padding: `12px`,
                  }}
                  itemStyle={{
                    fontWeight: 900,
                    fontSize: `10px`,
                    textTransform: `uppercase`,
                  }}
                />
              </WH>
            </Uy>
            <div
              className={`absolute inset-0 flex flex-col items-center justify-center pointer-events-none`}
            >
              <span
                className={`text-[9px] font-black text-slate-400 uppercase tracking-widest`}
              >{`Total Leads`}</span>
              <span className={`text-2xl font-black text-slate-900`}>
                {e?.totalLeads || 0}
              </span>
            </div>
          </div>
          <div
            className={`mt-4 grid grid-cols-2 gap-2 max-h-24 overflow-y-auto custom-scrollbar`}
          >
            {(e?.statusDistribution || []).map((e, t) => (
              <div
                className={`flex items-center justify-between bg-slate-50 p-2 rounded-lg text-[9px] font-black border border-slate-100`}
                key={t}
              >
                <div className={`flex items-center gap-2 min-w-0`}>
                  <div
                    className={`w-2 h-2 rounded-full shrink-0`}
                    style={{
                      backgroundColor: [
                        `#3b82f6`,
                        `#10b981`,
                        `#f59e0b`,
                        `#ef4444`,
                        `#8b5cf6`,
                        `#ec4899`,
                      ][t % 6],
                    }}
                  />
                  <span className={`text-slate-600 uppercase truncate`}>
                    {e.name}
                  </span>
                </div>
                <span
                  className={`text-slate-900 bg-white px-2 py-0.5 rounded shadow-sm`}
                >
                  {e.value}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div
          className={`lg:col-span-6 bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col`}
        >
          <div className={`flex items-center justify-between mb-4`}>
            <div>
              <h3
                className={`text-sm font-black text-slate-900 uppercase tracking-tighter`}
              >{`Business Pulse`}</h3>
              <p
                className={`text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5`}
              >{`Recent Leads & Activities`}</p>
            </div>
            <div
              className={`w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center`}
            >
              {<Component_mc className={`w-4 h-4 text-blue-500`} />}
            </div>
          </div>
          <div
            className={`space-y-3 flex-1 overflow-y-auto max-h-[220px] pr-2 custom-scrollbar`}
          >
            {e?.recentLeads?.length > 0 ? (
              e.recentLeads.map((e) => (
                <div
                  className={`flex gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group cursor-pointer`}
                  onClick={() => a(`/dashboard/leads`)}
                  key={e._id}
                >
                  <div
                    className={`w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}
                  >
                    {<Component_gd className={`w-5 h-5`} />}
                  </div>
                  <div className={`min-w-0 flex-1`}>
                    <div className={`flex justify-between items-center mb-1`}>
                      <p
                        className={`text-xs font-black text-slate-900 uppercase truncate`}
                      >
                        {e.name}
                      </p>
                      <span
                        className={`text-[9px] px-2 py-0.5 rounded-full font-black uppercase tracking-widest bg-slate-100 text-slate-500`}
                      >
                        {e.status}
                      </span>
                    </div>
                    <p
                      className={`text-[10px] text-slate-500 font-bold truncate`}
                    >
                      {`By `}
                      <span className={`text-slate-700`}>
                        {e.assignedTo?.name || `Unassigned`}
                      </span>
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div
                className={`h-full flex flex-col items-center justify-center opacity-50`}
              >
                <Component_mc className={`w-10 h-10 text-slate-300 mb-2`} />
                <p
                  className={`text-[10px] font-black text-slate-400 uppercase`}
                >{`Static State - No recent activity`}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default DashboardStats;
