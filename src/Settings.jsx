import { API_BASE } from "./backend.js";
import {
  useAuth,
  React,
  Y,
  J,
  Hl,
  Eu,
  Mu,
  axios,
  cd as Component_cd,
  Ol,
  Rl,
  ed as Component_ed,
} from "./shared.jsx";
const Settings = () => {
  let { user: e, login: t } = useAuth(),
    [n, r] = React.useState(!1),
    [i, a] = React.useState([]),
    [o, s] = React.useState(!1),
    [c, l] = React.useState(``),
    [u, d] = React.useState(``),
    [f, p] = React.useState(!1),
    [m, h] = React.useState(e?.email || ``),
    [g, _] = React.useState(``),
    [y, b] = React.useState(!1),
    x = e?.companyDetails?.fbPageId || ``,
    S = e?.companyDetails?.fbPageName || ``;
  React.useEffect(() => {
    let e = window.location.hash;
    if (e && e.includes(`access_token=`)) {
      let t = new URLSearchParams(e.replace(`#`, `?`)).get(`access_token`);
      (t && (d(t), C(t)),
        window.history.replaceState(null, null, window.location.pathname));
    }
  }, []);
  let C = async (e) => {
    let t = Y.loading(`Fetching your Facebook Pages...`);
    try {
      let n = await (
        await fetch(
          `https://graph.facebook.com/v19.0/me/accounts?access_token=${e}`,
        )
      ).json();
      if (n.error) {
        Y.error(`Meta API Error: ${n.error.message}`, {
          id: t,
        });
        return;
      }
      if (!n.data || n.data.length === 0) {
        (console.log(`Facebook API Response:`, n),
          Y.error(`API returned 0 pages. Raw Data: ${JSON.stringify(n)}`, {
            id: t,
            duration: 8e3,
          }));
        return;
      }
      (a(n.data), l(n.data[0].id), s(!0), Y.dismiss(t));
    } catch (e) {
      (console.error(e),
        Y.error(`Failed to query Facebook Pages.`, {
          id: t,
        }));
    }
  };
  return n ? (
    <div
      className={`p-20 text-center flex flex-col items-center justify-center gap-3`}
    >
      <Hl className={`w-8 h-8 text-[#0050A0] animate-spin`} />
      <p
        className={`text-xs font-black text-slate-400 uppercase tracking-widest`}
      >{`Loading Settings...`}</p>
    </div>
  ) : (
    <div
      className={`max-w-5xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-700 pb-20`}
    >
      <div
        className={`bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4`}
      >
        <div
          className={`w-12 h-12 rounded-2xl bg-[#0050A0]/10 text-[#0050A0] flex items-center justify-center shrink-0`}
        >
          <Eu className={`w-6 h-6`} />
        </div>
        <div>
          <h1
            className={`text-2xl font-black text-slate-900 tracking-tight`}
          >{`System Settings`}</h1>
          <p
            className={`text-xs text-slate-500 font-medium mt-1`}
          >{`Configure integrations and application settings.`}</p>
        </div>
      </div>
      <div className={`space-y-6`}>
        <div
          className={`bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4`}
        >
          <div
            className={`flex items-center gap-2 border-b border-slate-50 pb-3`}
          >
            <Mu className={`w-5 h-5 text-indigo-500`} />
            <h3
              className={`text-xs font-black text-slate-900 uppercase tracking-widest`}
            >{`Account Security`}</h3>
          </div>
          <form
            onSubmit={async (n) => {
              (n.preventDefault(), b(!0));
              let r = Y.loading(`Updating profile...`);
              try {
                let n = {
                    headers: {
                      Authorization: `Bearer ${e.token}`,
                    },
                  },
                  { data: i } = await axios.put(
                    `${API_BASE}/auth/profile`,
                    {
                      email: m,
                      password: g,
                    },
                    n,
                  );
                (Y.success(i.message, {
                  id: r,
                }),
                  i.user && (t(i.user), _(``)));
              } catch (e) {
                let t = e.response?.data?.message || e.message;
                Y.error(`Update failed: ` + t, {
                  id: r,
                });
              } finally {
                b(!1);
              }
            }}
            className={`space-y-4 pt-2`}
          >
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-4`}>
              <div>
                <label
                  className={`text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2`}
                >
                  <Component_cd className={`w-3 h-3`} />
                  {` Email Address`}
                </label>
                <input
                  type={`email`}
                  required={!0}
                  value={m}
                  onChange={(e) => h(e.target.value)}
                  className={`w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:border-indigo-500 focus:bg-white transition-all`}
                />
              </div>
              <div>
                <label
                  className={`text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2`}
                >
                  <Mu className={`w-3 h-3`} />
                  {` New Password`}
                </label>
                <input
                  type={`password`}
                  placeholder={`Leave blank to keep current`}
                  value={g}
                  onChange={(e) => _(e.target.value)}
                  className={`w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:border-indigo-500 focus:bg-white transition-all`}
                />
              </div>
            </div>
            <div className={`flex justify-end pt-2`}>
              <button
                type={`submit`}
                disabled={y}
                className={`px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-md flex items-center gap-2 disabled:opacity-50`}
              >
                {y ? (
                  <Hl className={`w-4 h-4 animate-spin`} />
                ) : (
                  `Update Profile`
                )}
              </button>
            </div>
          </form>
        </div>
        <div
          className={`bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4`}
        >
          <div
            className={`flex items-center gap-2 border-b border-slate-50 pb-3`}
          >
            <Ol className={`w-5 h-5 text-[#1877f2]`} />
            <h3
              className={`text-xs font-black text-slate-900 uppercase tracking-widest`}
            >{`Meta Lead Ads Integration`}</h3>
          </div>
          <p
            className={`text-[10px] text-slate-500 font-bold uppercase tracking-wide leading-relaxed`}
          >{`Connect your Meta (Facebook & Instagram) Page to automatically import leads from your Lead Ads campaigns into the CRM.`}</p>
          <div
            className={`p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4`}
          >
            {x ? (
              <J.Fragment>
                <div className={`space-y-1`}>
                  <span
                    className={`px-2 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded text-[9px] font-black uppercase tracking-wider flex items-center gap-1 w-max`}
                  >
                    <Rl className={`w-3 h-3`} />
                    {` Connected`}
                  </span>
                  <h4
                    className={`text-xs font-black text-slate-900 mt-1 uppercase tracking-wide`}
                  >
                    {`Connected Page: `}
                    <span className={`text-[#0050A0]`}>{S}</span>
                  </h4>
                  <p
                    className={`text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5`}
                  >
                    {`Page ID: `}
                    {x}
                  </p>
                </div>
                <button
                  type={`button`}
                  onClick={async () => {
                    if (
                      !window.confirm(
                        `Are you sure you want to disconnect your Facebook Page? Leads will stop syncing.`,
                      )
                    )
                      return;
                    let t = Y.loading(`Disconnecting page...`);
                    try {
                      let n = {
                          headers: {
                            Authorization: `Bearer ${e.token}`,
                          },
                        },
                        { data: r } = await axios.post(
                          `${API_BASE}/auth/facebook/disconnect`,
                          {},
                          n,
                        );
                      Y.success(r.message, {
                        id: t,
                      });
                      let i = JSON.parse(localStorage.getItem(`userInfo`));
                      i &&
                        ((i.companyDetails = r.companyDetails),
                        localStorage.setItem(`userInfo`, JSON.stringify(i)),
                        window.location.reload());
                    } catch {
                      Y.error(`Failed to disconnect Facebook page`, {
                        id: t,
                      });
                    }
                  }}
                  className={`px-4 py-2.5 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border border-red-100 flex items-center gap-2`}
                >
                  <Component_ed className={`w-3.5 h-3.5`} />
                  {` Disconnect Page`}
                </button>
              </J.Fragment>
            ) : (
              <J.Fragment>
                <div className={`space-y-1`}>
                  <span
                    className={`px-2 py-0.5 bg-slate-200 text-slate-600 rounded text-[9px] font-black uppercase tracking-wider`}
                  >{`Not Integrated`}</span>
                  <h4
                    className={`text-xs font-black text-slate-800 mt-1 uppercase tracking-wide`}
                  >{`Sync Meta Ads Campaigns`}</h4>
                  <p
                    className={`text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5`}
                  >{`Integrate Facebook Forms in 1-Click`}</p>
                </div>
                <button
                  type={`button`}
                  onClick={() => {
                    let e = `https://www.facebook.com/v19.0/dialog/oauth?client_id=1043418245433810&redirect_uri=${encodeURIComponent(window.location.origin + `/dashboard/settings`)}&scope=pages_read_engagement,pages_show_list,leads_retrieval,pages_manage_metadata,business_management&response_type=token`;
                    window.location.href = e;
                  }}
                  className={`px-6 py-3 bg-[#1877f2] hover:bg-[#145dbf] text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-md flex items-center gap-2`}
                >
                  <Ol className={`w-4 h-4`} />
                  {` Connect Facebook Page`}
                </button>
              </J.Fragment>
            )}
          </div>
        </div>
      </div>
      {o && (
        <div
          className={`fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4`}
        >
          <div
            className={`bg-white rounded-3xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200`}
          >
            <div className={`p-6 border-b border-slate-100`}>
              <h3
                className={`text-lg font-black text-slate-900 tracking-tight`}
              >{`Select Facebook Page`}</h3>
              <p
                className={`text-xs text-slate-500 font-medium mt-1`}
              >{`Choose the page you want to sync leads from.`}</p>
            </div>
            <div
              className={`p-6 space-y-4 max-h-[60vh] overflow-y-auto custom-scrollbar`}
            >
              {i.map((e) => (
                <label
                  className={`flex items-center gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${c === e.id ? `border-[#0050A0] bg-[#0050A0]/5` : `border-slate-100 hover:border-slate-200 bg-slate-50`}`}
                  key={e.id}
                >
                  <input
                    type={`radio`}
                    name={`fbPage`}
                    value={e.id}
                    checked={c === e.id}
                    onChange={(e) => l(e.target.value)}
                    className={`w-4 h-4 text-[#0050A0] focus:ring-[#0050A0]`}
                  />
                  <div>
                    <h4 className={`text-sm font-bold text-slate-900`}>
                      {e.name}
                    </h4>
                    <p className={`text-[10px] text-slate-500 font-medium`}>
                      {e.category}
                    </p>
                  </div>
                </label>
              ))}
            </div>
            <div
              className={`p-4 border-t border-slate-100 bg-slate-50 flex gap-3`}
            >
              <button
                type={`button`}
                onClick={() => s(!1)}
                className={`flex-1 px-4 py-3 bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 rounded-xl text-xs font-black uppercase tracking-widest transition-all`}
              >{`Cancel`}</button>
              <button
                type={`button`}
                onClick={async () => {
                  if (!c || !u) return;
                  p(!0);
                  let t = Y.loading(`Linking Facebook page to your CRM...`);
                  try {
                    let n = {
                        headers: {
                          Authorization: `Bearer ${e.token}`,
                        },
                      },
                      { data: r } = await axios.post(
                        `${API_BASE}/auth/facebook/connect`,
                        {
                          userAccessToken: u,
                          selectedPageId: c,
                        },
                        n,
                      );
                    Y.success(r.message || `Page linked successfully!`, {
                      id: t,
                    });
                    let i = JSON.parse(localStorage.getItem(`userInfo`));
                    (i &&
                      ((i.companyDetails = r.companyDetails),
                      localStorage.setItem(`userInfo`, JSON.stringify(i)),
                      window.location.reload()),
                      s(!1));
                  } catch (e) {
                    let n = e.response?.data?.message || e.message;
                    Y.error(`Connection failed: ` + n, {
                      id: t,
                    });
                  } finally {
                    p(!1);
                  }
                }}
                disabled={f || !c}
                className={`flex-1 px-4 py-3 bg-[#0050A0] text-white hover:bg-[#003B78] rounded-xl text-xs font-black uppercase tracking-widest transition-all disabled:opacity-50 flex items-center justify-center gap-2`}
              >
                {f ? <Hl className={`w-4 h-4 animate-spin`} /> : `Connect Page`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default Settings;
