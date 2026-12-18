import { API_BASE } from "./backend.js";
import {
  useParams,
  useNavigate,
  useAuth,
  React,
  axios,
  Y,
  Sd,
  J,
  Hl,
  Wc,
  gc as Component_gc,
  z9,
  uu as Component_uu,
  Bu,
  Ru,
  Xl,
  id as Component_id,
  cd as Component_cd,
  Ku,
  Mc,
  il as Component_il,
  md as Component_md,
  Pc,
  Ld,
} from "./shared.jsx";
const ContactDetails = () => {
  let { id: e } = useParams(),
    t = useNavigate(),
    { user: n } = useAuth();
  n?.role;
  let [r, i] = React.useState(null),
    [a, o] = React.useState(!0),
    [s, c] = React.useState(!1),
    [l, u] = React.useState([]),
    [d, f] = React.useState([]),
    [p, m] = React.useState([]),
    [h, g] = React.useState(!1),
    [_, y] = React.useState(!1),
    [b, x] = React.useState(`project`),
    [S, C] = React.useState({
      status: ``,
      remarks: ``,
      callBackDate: ``,
      callBackTime: ``,
    }),
    [w, T] = React.useState({
      name: ``,
      email: ``,
      consumerNumber: ``,
      phone: ``,
      address: ``,
      district: ``,
      monthlyBill: `Below 1800 rs`,
      solarCapacity: ``,
      roofType: `RCC`,
      propertyType: `Residential`,
      quotationAmount: ``,
      technicalRemarks: ``,
      companyName: ``,
      companyAddress: ``,
      gstNumber: ``,
      remarks: ``,
      personalInfo: {
        profileImage: ``,
        additionalImages: [],
        alternatePhone: ``,
        whatsappNumber: ``,
        gender: `Male`,
        occupation: ``,
        dob: ``,
        aadhaarNumber: ``,
        panNumber: ``,
      },
      source: `Direct`,
      referredByStaff: ``,
      referredByCustomer: ``,
      paymentMode: `Direct`,
    }),
    E = async () => {
      try {
        let t = {
            headers: {
              Authorization: `Bearer ${n.token}`,
            },
          },
          { data: r } = await axios.get(`${API_BASE}/contacts/${e}`, t);
        i(r);
        let a = await axios.get(`${API_BASE}/staff`, t);
        u(
          (Array.isArray(a.data) ? a.data : []).filter(
            (e) => e.role === `telecaller`,
          ),
        );
        let o = await axios.get(`${API_BASE}/leads`, t);
        f(o.data);
        let s = await axios.get(`${API_BASE}/districts`, t).catch(() => ({
          data: [],
        }));
        m(Array.isArray(s.data) ? s.data : []);
      } catch (e) {
        (console.error(e),
          Y.error(`Failed to load overall lead details`),
          t(`/dashboard/contacts`));
      } finally {
        o(!1);
      }
    };
  React.useEffect(() => {
    E();
  }, [e]);
  let D = () => {
      if (r.status === `Call Back` && r.callBackDate) {
        let e = new Date(r.callBackDate);
        C({
          status: r.status || `New`,
          remarks: r.remarks || ``,
          callBackDate: e.toISOString().split(`T`)[0],
          callBackTime: e.toLocaleTimeString([], {
            hour12: !1,
            hour: `2-digit`,
            minute: `2-digit`,
          }),
        });
      } else
        C({
          status: r.status || `New`,
          remarks: r.remarks || ``,
          callBackDate: ``,
          callBackTime: ``,
        });
      g(!0);
    },
    O = () => {
      (T({
        name: r.name || ``,
        email: r.email || ``,
        consumerNumber: r.consumerNumber || ``,
        phone: r.phone || ``,
        address: r.address || ``,
        district: ``,
        monthlyBill: r.monthlyBill || `Below 1800 rs`,
        solarCapacity: ``,
        roofType: `RCC`,
        propertyType: `Residential`,
        quotationAmount: ``,
        technicalRemarks: ``,
        companyName: ``,
        companyAddress: ``,
        gstNumber: ``,
        remarks: r.remarks || ``,
        personalInfo: {
          profileImage: ``,
          additionalImages: [],
          alternatePhone: ``,
          whatsappNumber: ``,
          gender: `Male`,
          occupation: ``,
          dob: ``,
          aadhaarNumber: ``,
          panNumber: ``,
        },
        source: r.source || `Direct`,
        referredByStaff: r.referredByStaff?._id || ``,
        referredByCustomer: r.referredByCustomer?._id || ``,
        paymentMode: r.paymentMode || `Direct`,
      }),
        x(`project`),
        y(!0));
    },
    k = async (t) => {
      if (
        (t.preventDefault(),
        S.status === `Call Back` && (!S.callBackDate || !S.callBackTime))
      ) {
        Y.error(`Please select both callback date and time`);
        return;
      }
      c(!0);
      let r = Y.loading(`Updating status...`);
      try {
        let t = {
            headers: {
              Authorization: `Bearer ${n.token}`,
            },
          },
          a = {
            status: S.status,
            remarks: S.remarks,
          };
        S.status === `Call Back` &&
          (a.callBackDate = new Date(`${S.callBackDate}T${S.callBackTime}`));
        let { data: o } = await axios.patch(`${API_BASE}/contacts/${e}`, a, t);
        (Y.success(`Overall Lead updated successfully!`, {
          id: r,
        }),
          i(o),
          g(!1));
      } catch (e) {
        let t = e.response?.data?.message || e.message;
        Y.error(`Failed to update overall lead: ` + t, {
          id: r,
        });
      } finally {
        c(!1);
      }
    },
    A = async (r) => {
      (r.preventDefault(), c(!0));
      let i = Y.loading(`Converting to Lead...`);
      try {
        let r = {
            headers: {
              Authorization: `Bearer ${n.token}`,
            },
          },
          { data: a } = await axios.post(
            `${API_BASE}/contacts/${e}/convert`,
            w,
            r,
          );
        (Y.success(a.message || `Lead created and Overall Lead converted!`, {
          id: i,
        }),
          Sd(),
          y(!1),
          t(`/dashboard/leads`));
      } catch (e) {
        let t = e.response?.data?.message || e.message;
        Y.error(`Failed to convert overall lead: ` + t, {
          id: i,
        });
      } finally {
        c(!1);
      }
    },
    j = (e) => {
      let t = e.target.files[0];
      if (t) {
        let e = new FileReader();
        ((e.onloadend = () => {
          T((t) => ({
            ...t,
            personalInfo: {
              ...t.personalInfo,
              profileImage: e.result,
            },
          }));
        }),
          e.readAsDataURL(t));
      }
    };
  if (a)
    return (
      <div className={`flex flex-col items-center justify-center h-96 gap-4`}>
        <Hl className={`w-8 h-8 text-[#0050A0] animate-spin`} />
        <p
          className={`text-xs font-black text-slate-600 uppercase tracking-widest`}
        >{`Loading Details...`}</p>
      </div>
    );
  if (!r)
    return (
      <div className={`flex flex-col items-center justify-center h-96 gap-4`}>
        <Wc className={`w-12 h-12 text-slate-400`} />
        <p
          className={`text-sm font-black text-slate-600 uppercase tracking-widest`}
        >{`Overall Lead not found`}</p>
      </div>
    );
  let M = r.statusHistory
    ? [...r.statusHistory].sort(
        (e, t) => new Date(t.updatedAt) - new Date(e.updatedAt),
      )
    : [];
  return (
    <div
      className={`space-y-6 lg:space-y-8 animate-in fade-in duration-500 pb-28`}
    >
      <div className={`flex items-center justify-between`}>
        <div className={`flex items-center gap-4`}>
          <button
            onClick={() => t(-1)}
            className={`p-3 bg-white border border-slate-200 rounded-2xl shadow-sm hover:bg-slate-50 transition-all text-slate-500 active:scale-95`}
            title={`Go Back`}
          >
            {<Component_gc className={`w-5 h-5`} />}
          </button>
          <div>
            <div className={`flex items-center gap-3`}>
              <h1
                className={`text-2xl font-black text-slate-900 tracking-tight uppercase`}
              >
                {r.name}
              </h1>
              <span
                className={`px-2.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider border ${z9[r.status] || `bg-slate-50 text-slate-600 border-slate-200`}`}
              >
                {r.status}
              </span>
            </div>
            <p
              className={`text-slate-500 text-xs font-bold uppercase tracking-wider mt-1`}
            >{`Overall Lead Dossier & Audit Log`}</p>
          </div>
        </div>
        <div className={`flex items-center gap-3`}>
          <a
            href={`tel:${r.phone}`}
            className={`px-4 py-2.5 bg-sky-50 hover:bg-sky-500 text-sky-700 hover:text-white border border-sky-100 hover:border-sky-300 rounded-2xl transition-all font-black text-xs uppercase tracking-wider flex items-center gap-1.5 active:scale-95 shadow-sm`}
          >
            <Component_uu className={`w-4 h-4`} />
            {`Call Client`}
          </a>
          {r.status === `Converted` ? (
            <span
              className={`px-4 py-2.5 bg-teal-50 text-teal-700 border border-teal-100 rounded-2xl text-xs font-black uppercase tracking-wider`}
            >{`Converted to Lead`}</span>
          ) : (
            <J.Fragment>
              <button
                onClick={D}
                className={`px-4 py-2.5 bg-slate-50 hover:bg-[#0050A0]/5 text-slate-600 hover:text-[#0050A0] border border-slate-200 rounded-2xl transition-all font-black text-xs uppercase tracking-wider flex items-center gap-1.5 active:scale-95`}
              >
                <Bu className={`w-4 h-4`} />
                {`Update Status`}
              </button>
              <button
                onClick={O}
                className={`px-4 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-100 rounded-2xl transition-all font-black text-xs uppercase tracking-wider flex items-center gap-1.5 active:scale-95 shadow-sm`}
              >
                <Ru className={`w-4 h-4`} />
                {`Convert to Lead`}
              </button>
            </J.Fragment>
          )}
        </div>
      </div>
      <div className={`grid grid-cols-1 lg:grid-cols-3 gap-8`}>
        <div className={`lg:col-span-1 space-y-6`}>
          <div
            className={`bg-white rounded-[2rem] border border-slate-100 shadow-sm p-6 space-y-6`}
          >
            <h3
              className={`text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-3`}
            >{`Profile Overview`}</h3>
            <div className={`space-y-4`}>
              <div>
                <span
                  className={`text-[9px] font-black text-slate-400 uppercase tracking-wider block`}
                >{`Phone Number`}</span>
                <span className={`text-sm font-bold text-slate-800`}>
                  {r.phone}
                </span>
              </div>
              <div>
                <span
                  className={`text-[9px] font-black text-slate-400 uppercase tracking-wider block`}
                >{`Email Address`}</span>
                <span className={`text-sm font-bold text-slate-800`}>
                  {r.email || `N/A`}
                </span>
              </div>
              <div>
                <span
                  className={`text-[9px] font-black text-slate-400 uppercase tracking-wider block`}
                >{`Consumer Number`}</span>
                <span className={`text-sm font-bold text-slate-800`}>
                  {r.consumerNumber || `N/A`}
                </span>
              </div>
              <div>
                <span
                  className={`text-[9px] font-black text-slate-400 uppercase tracking-wider block`}
                >{`Address`}</span>
                <div
                  className={`flex items-start gap-1.5 text-xs text-slate-600 font-semibold mt-1`}
                >
                  <Xl className={`w-4 h-4 text-slate-400 shrink-0 mt-0.5`} />
                  <span>{r.address}</span>
                </div>
              </div>
              <div>
                <span
                  className={`text-[9px] font-black text-slate-400 uppercase tracking-wider block`}
                >{`Monthly E-Bill`}</span>
                <span className={`text-sm font-bold text-slate-800`}>
                  {r.monthlyBill || `Below 1800 rs`}
                </span>
              </div>
              <div>
                <span
                  className={`text-[9px] font-black text-slate-400 uppercase tracking-wider block`}
                >{`Assigned staff`}</span>
                {r.assignedTo ? (
                  <div
                    className={`flex items-center gap-1.5 text-xs text-slate-800 font-bold uppercase tracking-tight mt-1`}
                  >
                    <Component_id
                      className={`w-4 h-4 text-[#0050A0] shrink-0`}
                    />
                    <span>
                      {r.assignedTo.name}
                      {` (`}
                      {r.assignedTo.role}
                      {`)`}
                    </span>
                  </div>
                ) : (
                  <span
                    className={`text-xs text-slate-400 font-bold uppercase tracking-wider mt-1 block`}
                  >{`Unassigned`}</span>
                )}
              </div>
              <div>
                <span
                  className={`text-[9px] font-black text-slate-400 uppercase tracking-wider block`}
                >{`Created By`}</span>
                <div
                  className={`flex items-center gap-1.5 text-xs text-slate-800 font-bold uppercase tracking-tight mt-1`}
                >
                  <Component_cd className={`w-4 h-4 text-slate-400 shrink-0`} />
                  <span>{r.createdBy?.name || `Admin`}</span>
                </div>
              </div>
              {r.source && r.source !== `Direct` && (
                <div>
                  <span
                    className={`text-[9px] font-black text-slate-400 uppercase tracking-wider block`}
                  >{`Lead Source`}</span>
                  <div
                    className={`flex items-center gap-1.5 text-xs text-[#E07000] font-bold uppercase tracking-tight mt-1`}
                  >
                    <Ku className={`w-4 h-4 text-[#E07000] shrink-0`} />
                    <span>
                      {r.source}
                      {r.source === `Employee Referral` &&
                        r.referredByStaff && (
                          <span className={`text-slate-500 ml-1`}>
                            {`(`}
                            {r.referredByStaff.name}
                            {`)`}
                          </span>
                        )}
                      {r.source === `Existing Customer Referral` &&
                        r.referredByCustomer && (
                          <span className={`text-slate-500 ml-1`}>
                            {`(`}
                            {r.referredByCustomer.name}
                            {`)`}
                          </span>
                        )}
                    </span>
                  </div>
                </div>
              )}
              <div>
                <span
                  className={`text-[9px] font-black text-slate-400 uppercase tracking-wider block`}
                >{`Created At`}</span>
                <div
                  className={`flex items-center gap-1.5 text-xs text-slate-600 font-semibold mt-1`}
                >
                  <Mc className={`w-4 h-4 text-slate-400 shrink-0`} />
                  <span>{new Date(r.createdAt).toLocaleString(`en-GB`)}</span>
                </div>
              </div>
              <div>
                <span
                  className={`text-[9px] font-black text-slate-400 uppercase tracking-wider block`}
                >{`Last Updated At`}</span>
                <div
                  className={`flex items-center gap-1.5 text-xs text-slate-600 font-semibold mt-1`}
                >
                  <Component_il className={`w-4 h-4 text-slate-400 shrink-0`} />
                  <span>{new Date(r.updatedAt).toLocaleString(`en-GB`)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={`lg:col-span-2 space-y-6`}>
          <div
            className={`bg-white rounded-[2rem] border border-slate-100 shadow-sm p-8`}
          >
            <div
              className={`flex items-center justify-between border-b border-slate-100 pb-4 mb-6`}
            >
              <h3
                className={`text-xs font-black text-slate-400 uppercase tracking-widest`}
              >{`Status History Audit Log`}</h3>
              <span
                className={`px-2 py-0.5 bg-slate-50 border border-slate-100 rounded-lg text-[9px] font-black uppercase text-slate-500 tracking-wider`}
              >
                {M.length}
                {` Updates Recorded`}
              </span>
            </div>
            <div
              className={`relative border-l-2 border-slate-100 pl-6 ml-4 space-y-8 py-2`}
            >
              {M.map((e, t) => {
                let n = t === 0,
                  r = new Date(e.updatedAt);
                return (
                  <div
                    className={`relative group animate-in slide-in-from-left duration-200`}
                    key={e._id || t}
                  >
                    <div
                      className={`absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-white shadow-sm transition-all duration-300 ${n ? `bg-[#0050A0] ring-4 ring-[#0050A0]/10 scale-110` : `bg-slate-300`}`}
                    />
                    <div className={`space-y-2`}>
                      <div
                        className={`flex flex-col md:flex-row md:items-center justify-between gap-1`}
                      >
                        <div className={`flex items-center gap-2`}>
                          <span
                            className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider border ${z9[e.status] || `bg-slate-50 text-slate-600 border-slate-200`}`}
                          >
                            {e.status}
                          </span>
                          <span
                            className={`text-[10px] font-black text-slate-700 uppercase tracking-wide`}
                          >
                            {`by `}
                            {e.updatedBy?.name || `System / Admin`}
                          </span>
                          {e.updatedBy?.role && (
                            <span
                              className={`text-[8px] font-black bg-slate-50 border border-slate-100 text-[#0050A0] px-1.5 py-0.2 rounded uppercase tracking-wider`}
                            >
                              {e.updatedBy.role}
                            </span>
                          )}
                        </div>
                        <span
                          className={`text-[9px] font-bold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1`}
                        >
                          <Component_il className={`w-3 h-3 text-slate-300`} />
                          {r.toLocaleString(`en-GB`, {
                            dateStyle: `medium`,
                            timeStyle: `short`,
                          })}
                        </span>
                      </div>
                      <div
                        className={`p-4 bg-slate-50/50 rounded-2xl border border-slate-100 text-xs text-slate-600 font-semibold italic`}
                      >
                        {e.remarks || `No remarks recorded.`}
                      </div>
                      {e.status === `Call Back` && e.callBackDate && (
                        <div
                          className={`flex items-center gap-1.5 text-[9px] text-[#0050A0] font-black uppercase bg-[#0050A0]/5 border border-[#0050A0]/10 px-3 py-1 rounded-xl w-max`}
                        >
                          <Mc className={`w-3.5 h-3.5`} />
                          <span>
                            {`Scheduled Callback: `}
                            {new Date(e.callBackDate).toLocaleString(`en-GB`)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              {M.length === 0 && (
                <div
                  className={`text-center py-8 text-slate-400 font-bold uppercase tracking-widest text-xs`}
                >{`No status updates recorded yet`}</div>
              )}
            </div>
          </div>
        </div>
      </div>
      {h && (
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
                >{`Update Client`}</h2>
                <p
                  className={`text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1`}
                >{`Log status and calling notes`}</p>
              </div>
              <button
                onClick={() => g(!1)}
                className={`p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-500`}
              >
                {<Component_md className={`w-6 h-6`} />}
              </button>
            </div>
            <form onSubmit={k} className={`p-8 space-y-6`}>
              <div className={`space-y-4`}>
                <div className={`space-y-1.5`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                  >{`Call Status`}</label>
                  <select
                    value={S.status}
                    onChange={(e) =>
                      C({
                        ...S,
                        status: e.target.value,
                      })
                    }
                    className={`input-field bg-white cursor-pointer`}
                  >
                    <option value={`New`}>{`New (Uncalled)`}</option>
                    <option
                      value={`No Answer`}
                    >{`No Answer / Switch Off`}</option>
                    <option value={`Call Back`}>{`Call Back Scheduled`}</option>
                    <option
                      value={`Interested`}
                    >{`Interested / Prospective`}</option>
                    <option value={`Not Interested`}>{`Not Interested`}</option>
                  </select>
                </div>
                {S.status === `Call Back` && (
                  <div
                    className={`grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-1 duration-200`}
                  >
                    <div className={`space-y-1.5`}>
                      <label
                        className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                      >{`Callback Date *`}</label>
                      <input
                        type={`date`}
                        required={!0}
                        min={new Date().toISOString().split(`T`)[0]}
                        value={S.callBackDate}
                        onChange={(e) =>
                          C({
                            ...S,
                            callBackDate: e.target.value,
                          })
                        }
                        className={`input-field`}
                      />
                    </div>
                    <div className={`space-y-1.5`}>
                      <label
                        className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                      >{`Callback Time *`}</label>
                      <input
                        type={`time`}
                        required={!0}
                        value={S.callBackTime}
                        onChange={(e) =>
                          C({
                            ...S,
                            callBackTime: e.target.value,
                          })
                        }
                        className={`input-field`}
                      />
                    </div>
                  </div>
                )}
                <div className={`space-y-1.5`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                  >{`Remarks / Calling Notes`}</label>
                  <textarea
                    value={S.remarks}
                    onChange={(e) =>
                      C({
                        ...S,
                        remarks: e.target.value,
                      })
                    }
                    className={`input-field h-24 pt-3`}
                    placeholder={`Enter call notes or comments here...`}
                  />
                </div>
              </div>
              <div className={`flex gap-4 pt-2`}>
                <button
                  type={`button`}
                  onClick={() => g(!1)}
                  className={`flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest`}
                >{`Cancel`}</button>
                <button
                  type={`submit`}
                  disabled={s}
                  className={`btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20`}
                >
                  {s ? (
                    <Hl className={`w-5 h-5 animate-spin`} />
                  ) : (
                    `Save Update`
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {_ && (
        <div
          className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-6 overflow-y-auto`}
        >
          <div
            className={`bg-white w-full max-w-3xl rounded-[2.5rem] shadow-xl overflow-visible my-auto border border-slate-100 animate-in zoom-in-95 duration-300`}
          >
            <div
              className={`p-8 border-b border-slate-100 bg-[#0050A0]/5 flex items-center justify-between rounded-t-[2.5rem]`}
            >
              <div>
                <h2
                  className={`text-2xl font-black text-[#0050A0]`}
                >{`Convert to Lead`}</h2>
                <p
                  className={`text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1`}
                >{`Add technical details to pipeline`}</p>
              </div>
              <button
                onClick={() => y(!1)}
                className={`p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-500`}
              >
                {<Component_md className={`w-6 h-6`} />}
              </button>
            </div>
            <div
              className={`flex px-8 border-b border-slate-50 bg-slate-50/30`}
            >
              <button
                type={`button`}
                onClick={() => x(`project`)}
                className={`px-6 py-4 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${b === `project` ? `border-[#0050A0] text-[#0050A0]` : `border-transparent text-slate-400 hover:text-slate-600`}`}
              >{`Project Details`}</button>
              <button
                type={`button`}
                onClick={() => x(`personal`)}
                className={`px-6 py-4 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${b === `personal` ? `border-[#0050A0] text-[#0050A0]` : `border-transparent text-slate-400 hover:text-slate-600`}`}
              >{`Personal Information`}</button>
            </div>
            <form onSubmit={A} className={`p-8`}>
              {b === `project` ? (
                <div
                  className={`grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-300`}
                >
                  <div className={`space-y-6`}>
                    <div className={`space-y-2`}>
                      <label
                        className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                      >{`Full Name *`}</label>
                      <input
                        type={`text`}
                        required={!0}
                        value={w.name}
                        onChange={(e) =>
                          T({
                            ...w,
                            name: e.target.value,
                          })
                        }
                        className={`input-field`}
                      />
                    </div>
                    <div className={`space-y-2`}>
                      <label
                        className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                      >{`Phone *`}</label>
                      <input
                        type={`text`}
                        required={!0}
                        value={w.phone}
                        onChange={(e) =>
                          T({
                            ...w,
                            phone: e.target.value,
                          })
                        }
                        className={`input-field`}
                      />
                    </div>
                    <div className={`space-y-2`}>
                      <label
                        className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                      >{`Email Address`}</label>
                      <input
                        type={`email`}
                        value={w.email}
                        onChange={(e) =>
                          T({
                            ...w,
                            email: e.target.value,
                          })
                        }
                        className={`input-field`}
                        placeholder={`e.g. client@example.com`}
                      />
                    </div>
                    <div className={`space-y-2`}>
                      <label
                        className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                      >{`Consumer No.`}</label>
                      <input
                        type={`text`}
                        value={w.consumerNumber}
                        onChange={(e) =>
                          T({
                            ...w,
                            consumerNumber: e.target.value,
                          })
                        }
                        className={`input-field`}
                        placeholder={`e.g. 123456789012`}
                      />
                    </div>
                    <div className={`space-y-2`}>
                      <label
                        className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                      >{`Address *`}</label>
                      <textarea
                        required={!0}
                        value={w.address}
                        onChange={(e) =>
                          T({
                            ...w,
                            address: e.target.value,
                          })
                        }
                        className={`input-field h-24`}
                      />
                    </div>
                    <div className={`space-y-2`}>
                      <label
                        className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                      >{`District *`}</label>
                      <select
                        required={!0}
                        value={w.district}
                        onChange={(e) =>
                          T({
                            ...w,
                            district: e.target.value,
                          })
                        }
                        className={`input-field bg-white`}
                      >
                        <option value={``}>{`Select district`}</option>
                        {p.map((e) => (
                          <option value={e.name} key={e._id || e.name}>
                            {e.name}
                          </option>
                        ))}
                      </select>
                      <p
                        className={`text-[9px] text-slate-400 font-medium`}
                      >{`Workflow tasks auto-assign to staff in this district (fewest pending tasks first).`}</p>
                    </div>
                    <div className={`space-y-2`}>
                      <label
                        className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                      >{`Monthly E-Bill`}</label>
                      <select
                        required={!0}
                        value={w.monthlyBill}
                        onChange={(e) =>
                          T({
                            ...w,
                            monthlyBill: e.target.value,
                          })
                        }
                        className={`input-field`}
                      >
                        <option
                          value={`Below 1800 rs`}
                        >{`Below 1800 rs`}</option>
                        <option value={`1800- 3000`}>{`1800- 3000`}</option>
                        <option value={`3000-5000`}>{`3000-5000`}</option>
                        <option value={`Above 5000`}>{`Above 5000`}</option>
                      </select>
                    </div>
                  </div>
                  <div className={`space-y-6`}>
                    <div className={`space-y-2`}>
                      <label
                        className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                      >{`Capacity (kW)`}</label>
                      <input
                        type={`text`}
                        value={w.solarCapacity}
                        onChange={(e) =>
                          T({
                            ...w,
                            solarCapacity: e.target.value,
                          })
                        }
                        className={`input-field`}
                      />
                    </div>
                    <div className={`grid grid-cols-2 gap-4`}>
                      <div className={`space-y-2`}>
                        <label
                          className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                        >{`Roof Type`}</label>
                        <select
                          value={w.roofType}
                          onChange={(e) =>
                            T({
                              ...w,
                              roofType: e.target.value,
                            })
                          }
                          className={`input-field`}
                        >
                          <option>{`RCC`}</option>
                          <option>{`Tin Shade`}</option>
                          <option>{`RB roof`}</option>
                        </select>
                      </div>
                      <div className={`space-y-2`}>
                        <label
                          className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                        >{`Property`}</label>
                        <select
                          value={w.propertyType}
                          onChange={(e) =>
                            T({
                              ...w,
                              propertyType: e.target.value,
                            })
                          }
                          className={`input-field`}
                        >
                          <option>{`Residential`}</option>
                          <option>{`Commercial`}</option>
                        </select>
                      </div>
                    </div>
                    <div className={`space-y-2`}>
                      <label
                        className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                      >{`Quotation Amount`}</label>
                      <input
                        type={`number`}
                        value={w.quotationAmount}
                        onChange={(e) =>
                          T({
                            ...w,
                            quotationAmount: e.target.value,
                          })
                        }
                        className={`input-field`}
                      />
                    </div>
                  </div>
                  <div className={`md:col-span-2 space-y-2`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                    >{`Technical Remarks`}</label>
                    <textarea
                      value={w.technicalRemarks}
                      onChange={(e) =>
                        T({
                          ...w,
                          technicalRemarks: e.target.value,
                        })
                      }
                      className={`input-field h-24`}
                    />
                  </div>
                  <div className={`md:col-span-2 space-y-2`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                    >{`Conversion Remarks / Calling Notes`}</label>
                    <textarea
                      value={w.remarks}
                      onChange={(e) =>
                        T({
                          ...w,
                          remarks: e.target.value,
                        })
                      }
                      className={`input-field h-24`}
                      placeholder={`Provide details about call outcome and solar project interest...`}
                    />
                  </div>
                  <div className={`space-y-2`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                    >{`Payment Mode`}</label>
                    <div
                      className={`flex gap-4 items-center h-[42px] px-4 rounded-xl border border-slate-200 bg-slate-50/50`}
                    >
                      {[`Direct`, `EMI`].map((e) => (
                        <label
                          className={`flex items-center gap-2 cursor-pointer group`}
                          key={e}
                        >
                          <div
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${w.paymentMode === e ? `border-[#0050A0]` : `border-slate-300 group-hover:border-[#0050A0]`}`}
                          >
                            {w.paymentMode === e && (
                              <div
                                className={`w-2 h-2 rounded-full bg-[#0050A0]`}
                              />
                            )}
                          </div>
                          <span className={`text-xs font-bold text-slate-700`}>
                            {e}
                          </span>
                          <input
                            type={`radio`}
                            name={`paymentMode`}
                            value={e}
                            checked={w.paymentMode === e}
                            onChange={(e) =>
                              T({
                                ...w,
                                paymentMode: e.target.value,
                              })
                            }
                            className={`hidden`}
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className={`space-y-2`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                    >{`Lead Source`}</label>
                    <select
                      value={w.source}
                      onChange={(e) =>
                        T({
                          ...w,
                          source: e.target.value,
                        })
                      }
                      className={`input-field`}
                    >
                      <option value={`Direct`}>{`Direct`}</option>
                      <option value={`BTL`}>{`BTL`}</option>
                      <option
                        value={`Employee Referral`}
                      >{`Employee Referral`}</option>
                      <option
                        value={`Existing Customer Referral`}
                      >{`Existing Customer Referral`}</option>
                      <option value={`Digital`}>{`Digital`}</option>
                    </select>
                  </div>
                  {w.source === `Employee Referral` && (
                    <div
                      className={`space-y-2 animate-in fade-in slide-in-from-top-1`}
                    >
                      <label
                        className={`text-[10px] font-black text-[#0050A0] uppercase tracking-widest`}
                      >{`Select Employee`}</label>
                      <select
                        className={`input-field`}
                        value={w.referredByStaff}
                        onChange={(e) =>
                          T({
                            ...w,
                            referredByStaff: e.target.value,
                          })
                        }
                      >
                        <option value={``}>{`-- Choose Employee --`}</option>
                        {l.map((e) => (
                          <option value={e._id} key={e._id}>
                            {e.name}
                            {` (`}
                            {e.role}
                            {`)`}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                  {w.source === `Existing Customer Referral` && (
                    <div
                      className={`space-y-2 animate-in fade-in slide-in-from-top-1`}
                    >
                      <label
                        className={`text-[10px] font-black text-[#0050A0] uppercase tracking-widest`}
                      >{`Select Customer / Lead`}</label>
                      <select
                        className={`input-field`}
                        value={w.referredByCustomer}
                        onChange={(e) =>
                          T({
                            ...w,
                            referredByCustomer: e.target.value,
                          })
                        }
                      >
                        <option value={``}>{`-- Choose Customer --`}</option>
                        {d.map((e) => (
                          <option value={e._id} key={e._id}>
                            {e.name}
                            {` - `}
                            {e.phone}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                  {w.propertyType === `Commercial` && (
                    <div
                      className={`md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-[#0050A0]/5 rounded-[2rem] border border-[#0050A0]/10 animate-in zoom-in-95 duration-300`}
                    >
                      <div className={`space-y-2`}>
                        <label
                          className={`text-[10px] font-black text-[#0050A0] uppercase tracking-widest`}
                        >{`Company Name`}</label>
                        <input
                          type={`text`}
                          value={w.companyName}
                          onChange={(e) =>
                            T({
                              ...w,
                              companyName: e.target.value,
                            })
                          }
                          className={`input-field border-[#0050A0]/20 focus:border-[#0050A0]`}
                        />
                      </div>
                      <div className={`space-y-2`}>
                        <label
                          className={`text-[10px] font-black text-[#0050A0] uppercase tracking-widest`}
                        >{`GST Number`}</label>
                        <input
                          type={`text`}
                          value={w.gstNumber}
                          onChange={(e) =>
                            T({
                              ...w,
                              gstNumber: e.target.value,
                            })
                          }
                          className={`input-field border-[#0050A0]/20 focus:border-[#0050A0]`}
                          placeholder={`22AAAAA0000A1Z5`}
                        />
                      </div>
                      <div className={`space-y-2`}>
                        <label
                          className={`text-[10px] font-black text-[#0050A0] uppercase tracking-widest`}
                        >{`Company Address`}</label>
                        <input
                          type={`text`}
                          value={w.companyAddress}
                          onChange={(e) =>
                            T({
                              ...w,
                              companyAddress: e.target.value,
                            })
                          }
                          className={`input-field border-[#0050A0]/20 focus:border-[#0050A0]`}
                        />
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div
                  className={`space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300`}
                >
                  <div className={`grid grid-cols-1 md:grid-cols-2 gap-6`}>
                    <div className={`space-y-6`}>
                      <div
                        className={`flex flex-col items-center justify-center p-6 bg-slate-50/50 rounded-[2rem] border-2 border-dashed border-slate-200 group hover:border-[#0050A0]/30 transition-all`}
                      >
                        <div className={`relative`}>
                          <div
                            className={`w-32 h-32 rounded-[2.5rem] bg-white shadow-xl flex items-center justify-center overflow-hidden border-4 border-white`}
                          >
                            {w.personalInfo.profileImage ? (
                              <img
                                src={w.personalInfo.profileImage}
                                alt={`Profile`}
                                className={`w-full h-full object-cover`}
                              />
                            ) : (
                              <Component_cd
                                className={`w-12 h-12 text-slate-200`}
                              />
                            )}
                          </div>
                          <label
                            className={`absolute -bottom-2 -right-2 w-10 h-10 bg-[#0050A0] text-white rounded-2xl flex items-center justify-center cursor-pointer shadow-lg hover:scale-110 transition-all`}
                          >
                            <Pc className={`w-5 h-5`} />
                            <input
                              type={`file`}
                              accept={`image/*`}
                              className={`hidden`}
                              onChange={j}
                            />
                          </label>
                        </div>
                        <p
                          className={`text-[10px] font-black text-slate-500 uppercase tracking-widest mt-4`}
                        >{`Profile Image`}</p>
                      </div>
                      <Ld
                        items={w.personalInfo?.additionalImages || []}
                        userToken={n.token}
                        onChange={(e) =>
                          T((t) => ({
                            ...t,
                            personalInfo: {
                              ...t.personalInfo,
                              additionalImages: e,
                            },
                          }))
                        }
                      />
                    </div>
                    <div className={`space-y-6`}>
                      <div className={`grid grid-cols-2 gap-4`}>
                        <div className={`space-y-2`}>
                          <label
                            className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                          >{`Alt Phone`}</label>
                          <input
                            type={`text`}
                            value={w.personalInfo.alternatePhone}
                            onChange={(e) =>
                              T({
                                ...w,
                                personalInfo: {
                                  ...w.personalInfo,
                                  alternatePhone: e.target.value,
                                },
                              })
                            }
                            className={`input-field`}
                          />
                        </div>
                        <div className={`space-y-2`}>
                          <label
                            className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                          >{`WhatsApp`}</label>
                          <input
                            type={`text`}
                            value={w.personalInfo.whatsappNumber}
                            onChange={(e) =>
                              T({
                                ...w,
                                personalInfo: {
                                  ...w.personalInfo,
                                  whatsappNumber: e.target.value,
                                },
                              })
                            }
                            className={`input-field`}
                          />
                        </div>
                      </div>
                      <div className={`grid grid-cols-2 gap-4`}>
                        <div className={`space-y-2`}>
                          <label
                            className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                          >{`Gender`}</label>
                          <select
                            value={w.personalInfo.gender}
                            onChange={(e) =>
                              T({
                                ...w,
                                personalInfo: {
                                  ...w.personalInfo,
                                  gender: e.target.value,
                                },
                              })
                            }
                            className={`input-field`}
                          >
                            <option>{`Male`}</option>
                            <option>{`Female`}</option>
                            <option>{`Other`}</option>
                          </select>
                        </div>
                        <div className={`space-y-2`}>
                          <label
                            className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                          >{`Occupation`}</label>
                          <input
                            type={`text`}
                            value={w.personalInfo.occupation}
                            onChange={(e) =>
                              T({
                                ...w,
                                personalInfo: {
                                  ...w.personalInfo,
                                  occupation: e.target.value,
                                },
                              })
                            }
                            className={`input-field`}
                          />
                        </div>
                      </div>
                      <div className={`space-y-2`}>
                        <label
                          className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                        >{`Date of Birth`}</label>
                        <input
                          type={`date`}
                          value={w.personalInfo.dob}
                          onChange={(e) =>
                            T({
                              ...w,
                              personalInfo: {
                                ...w.personalInfo,
                                dob: e.target.value,
                              },
                            })
                          }
                          className={`input-field`}
                        />
                      </div>
                      <div className={`grid grid-cols-2 gap-4`}>
                        <div className={`space-y-2`}>
                          <label
                            className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                          >{`Aadhaar No.`}</label>
                          <input
                            type={`text`}
                            value={w.personalInfo.aadhaarNumber}
                            onChange={(e) =>
                              T({
                                ...w,
                                personalInfo: {
                                  ...w.personalInfo,
                                  aadhaarNumber: e.target.value,
                                },
                              })
                            }
                            className={`input-field`}
                            placeholder={`0000 0000 0000`}
                          />
                        </div>
                        <div className={`space-y-2`}>
                          <label
                            className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                          >{`PAN Number`}</label>
                          <input
                            type={`text`}
                            value={w.personalInfo.panNumber}
                            onChange={(e) =>
                              T({
                                ...w,
                                personalInfo: {
                                  ...w.personalInfo,
                                  panNumber: e.target.value,
                                },
                              })
                            }
                            className={`input-field`}
                            placeholder={`ABCDE1234F`}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div className={`flex gap-4 pt-8 border-t border-slate-50 mt-8`}>
                <button
                  type={`button`}
                  onClick={() => {
                    y(!1);
                  }}
                  className={`flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest`}
                >{`Cancel`}</button>
                <button
                  type={`submit`}
                  disabled={s}
                  className={`btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20`}
                >
                  {s ? (
                    <Hl className={`w-5 h-5 animate-spin`} />
                  ) : (
                    `Confirm Conversion`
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
export default ContactDetails;
