import { API_BASE } from "./backend.js";
import {
  React,
  useAuth,
  useNavigate,
  Y,
  axios,
  zd,
  Sd,
  J,
  bc as Component_bc,
  Hl,
  fl as Component_fl,
  fu as Component_fu,
  Su,
  cd as Component_cd,
  El,
  vu as Component_vu,
  Bd,
  Mc,
  uu as Component_uu,
  gl as Component_gl,
  Jl,
  Xl,
  gd as Component_gd,
  Rd,
  gu as Component_gu,
  Bu,
  Ju,
  Bc,
  Hc,
  md as Component_md,
  kd as Component_kd,
  Pc,
  Ld,
  Iu,
  Oc,
  Ku,
  cl as Component_cl,
  Dd,
} from "./shared.jsx";
const Leads = () => {
  let [e, t] = React.useState([]),
    [n, r] = React.useState([]),
    [i, a] = React.useState(!0),
    [o, s] = React.useState(!1),
    [c, l] = React.useState(!1),
    [u, d] = React.useState(!1),
    [f, p] = React.useState(!1),
    [m, h] = React.useState({
      date: ``,
      time: ``,
      remarks: ``,
    }),
    [g, _] = React.useState(!1),
    y = React.useRef(null),
    [b, x] = React.useState(null),
    [S, C] = React.useState(``),
    [w, T] = React.useState(``),
    [E, D] = React.useState(``),
    [O, k] = React.useState(``),
    [A, j] = React.useState(``),
    [M, N] = React.useState(``),
    [P, F] = React.useState(``),
    [I, ee] = React.useState(``),
    [te, L] = React.useState(new Set()),
    [R, z] = React.useState({
      status: `All`,
      assignment: `All`,
      monthlyBill: `All`,
      source: `All`,
      fromDate: ``,
      toDate: ``,
    }),
    [ne, re] = React.useState({
      key: `createdAt`,
      direction: `desc`,
    }),
    [B, ie] = React.useState(1),
    { user: ae } = useAuth(),
    oe = useNavigate(),
    [V, se] = React.useState(`project`),
    [ce, H] = React.useState([]),
    [U, le] = React.useState({
      name: ``,
      email: ``,
      consumerNumber: ``,
      phone: ``,
      address: ``,
      district: ``,
      solarCapacity: ``,
      monthlyBill: `Below 1800 rs`,
      roofType: `RCC`,
      propertyType: `Residential`,
      assignedTo: ``,
      quotationAmount: ``,
      technicalRemarks: ``,
      companyName: ``,
      companyAddress: ``,
      gstNumber: ``,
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
    [ue, de] = React.useState(!1),
    [fe, W] = React.useState([]),
    [G, pe] = React.useState({
      isOpen: !1,
      lead: null,
    }),
    me = async () => {
      let e = G.lead;
      if (!e) return;
      de(!0);
      let n = Y.loading(`Deleting lead...`);
      try {
        let r = {
          headers: {
            Authorization: `Bearer ${ae.token}`,
          },
        };
        (await axios.delete(`${API_BASE}/leads/${e._id}`, r),
          Y.success(`Lead deleted`, {
            id: n,
          }),
          t((t) => t.filter((t) => t._id !== e._id)),
          W((t) => t.filter((t) => t._id !== e._id)));
      } catch (e) {
        let t = e.response?.data?.message || e.message;
        Y.error(`Failed to delete lead: ` + t, {
          id: n,
        });
      } finally {
        de(!1);
      }
    },
    he = async () => {
      try {
        let e = {
            headers: {
              Authorization: `Bearer ${ae.token}`,
            },
          },
          n = `${API_BASE}`,
          [i, a, o] = await Promise.all([
            axios.get(`${n}/leads`, e),
            ae.role === `admin`
              ? axios.get(`${n}/staff`, e)
              : Promise.resolve({
                  data: [],
                }),
            axios
              .get(`${n}/staff/districts`, e)
              .catch(() => axios.get(`${n}/districts`, e)),
          ]);
        (t(i.data), r(a.data), o.data?.length && H(o.data), W(i.data));
      } catch (e) {
        console.error(e);
      } finally {
        a(!1);
      }
    };
  React.useEffect(() => {
    he();
    let e = (e) => {
      y.current && !y.current.contains(e.target) && _(!1);
    };
    return (
      document.addEventListener(`mousedown`, e),
      () => document.removeEventListener(`mousedown`, e)
    );
  }, []);
  let ge = (e, t) => {
      (x(e), C(t), T(``), D(``), k(``), j(``), N(``), l(!0));
    },
    _e = async () => {
      let e =
        [
          `Call Later`,
          `Call Back/DNP/Call Later`,
          `Meeting Schedule`,
          `Meeting Schedule / Follow Up`,
          `Follow up Call`,
          `Meeting Postpone`,
        ].includes(S) ||
        (S === `Contact attempt` &&
          [`Follow up`, `Call later`, `Call back`].includes(w)) ||
        (S === `Meeting path` && w === `Meeting scheduled`);
      if (e && (!O || !A))
        return Y.error(`Please select both date and time for scheduling`);
      if (S === `Lead Lost` && !M)
        return Y.error(`Please select a reason for losing the lead`);
      if (zd[S] && !w) return Y.error(`Please select a sub-status option`);
      let t = Y.loading(`Updating lead status...`);
      de(!0);
      try {
        let n = {
            headers: {
              Authorization: `Bearer ${ae.token}`,
            },
          },
          r = {
            status: S,
            subStatus: w,
            comment: E,
            leadLostReason: S === `Lead Lost` ? M : void 0,
          };
        (e &&
          ((r.followUpDate = new Date(`${O}T${A}`)),
          (r.followUpRemarks = E),
          (r.followUpStatus = `Pending`)),
          await axios.patch(`${API_BASE}/leads/${b._id}`, r, n),
          Y.success(`Status Updated Successfully`, {
            id: t,
          }),
          l(!1),
          he());
      } catch (e) {
        let n = e.response?.data?.message || e.message;
        Y.error(`Update Failed: ` + n, {
          id: t,
        });
      } finally {
        de(!1);
      }
    },
    ve = async () => {
      if (!m.date || !m.time)
        return Y.error(`Please select both date and time`);
      let e = Y.loading(`Scheduling follow-up...`);
      de(!0);
      try {
        let t = new Date(`${m.date}T${m.time}`),
          n = {
            headers: {
              Authorization: `Bearer ${ae.token}`,
            },
          };
        (await axios.patch(
          `${API_BASE}/leads/${b._id}`,
          {
            followUpDate: t,
            followUpRemarks: m.remarks,
            followUpStatus: `Pending`,
            status: `Follow up Call`,
            comment: `Follow‑up call scheduled for ${new Date(t).toLocaleString()}`,
          },
          n,
        ),
          Y.success(`Follow-up Scheduled!`, {
            id: e,
          }),
          p(!1),
          he());
      } catch (t) {
        Y.error(
          `Scheduling Failed: ` + (t.response?.data?.message || t.message),
          {
            id: e,
          },
        );
      } finally {
        de(!1);
      }
    },
    ye = async (e) => {
      e.preventDefault();
      let t = Y.loading(
        u ? `Updating lead profile...` : `Creating new lead...`,
      );
      de(!0);
      try {
        let e = {
          headers: {
            Authorization: `Bearer ${ae.token}`,
          },
        };
        (u
          ? (await axios.patch(`${API_BASE}/leads/${b._id}`, U, e),
            Y.success(`Lead Profile Updated`, {
              id: t,
            }),
            d(!1),
            Sd())
          : (await axios.post(`${API_BASE}/leads`, U, e),
            Y.success(`New Lead Created`, {
              id: t,
            }),
            Sd(),
            s(!1)),
          be(),
          he());
      } catch (e) {
        let n = e.response?.data?.message || e.message;
        Y.error(`Operation Failed: ` + n, {
          id: t,
        });
      } finally {
        de(!1);
      }
    },
    be = () => {
      (le({
        name: ``,
        email: ``,
        consumerNumber: ``,
        phone: ``,
        address: ``,
        district: ``,
        solarCapacity: ``,
        monthlyBill: `Below 1800 rs`,
        roofType: `RCC`,
        propertyType: `Residential`,
        assignedTo: ``,
        quotationAmount: ``,
        technicalRemarks: ``,
        companyName: ``,
        companyAddress: ``,
        gstNumber: ``,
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
        x(null),
        se(`project`));
    },
    xe = async (e) => {
      try {
        let t = {
          headers: {
            Authorization: `Bearer ${ae.token}`,
          },
        };
        (await axios.post(`${API_BASE}/leads/${e}/log-view-phone`, {}, t),
          L((t) => new Set(t).add(e)),
          Y.success(`Contact number revealed`, {
            id: `reveal`,
          }));
      } catch {
        Y.error(`Failed to reveal number`);
      }
    },
    Se = (e) => {
      let t = e.target.files[0];
      if (t) {
        if (t.size > 2097152)
          return Y.error(`Image size should be less than 2MB`);
        let e = new FileReader();
        ((e.onloadend = () => {
          le({
            ...U,
            personalInfo: {
              ...U.personalInfo,
              profileImage: e.result,
            },
          });
        }),
          e.readAsDataURL(t));
      }
    },
    Ce = (e) => {
      (x(e),
        le({
          name: e.name,
          email: e.email || ``,
          consumerNumber: e.consumerNumber || ``,
          phone: e.phone,
          address: e.address,
          district: e.district || ``,
          monthlyBill: e.monthlyBill || `Below 1800 rs`,
          solarCapacity: e.solarCapacity || ``,
          roofType: e.roofType || `RCC`,
          propertyType: e.propertyType || `Residential`,
          assignedTo: e.assignedTo?._id || ``,
          quotationAmount: e.quotationAmount || ``,
          technicalRemarks: e.technicalRemarks || ``,
          companyName: e.companyName || ``,
          companyAddress: e.companyAddress || ``,
          gstNumber: e.gstNumber || ``,
          personalInfo: {
            profileImage: e.personalInfo?.profileImage || ``,
            additionalImages: e.personalInfo?.additionalImages || [],
            alternatePhone: e.personalInfo?.alternatePhone || ``,
            whatsappNumber: e.personalInfo?.whatsappNumber || ``,
            gender: e.personalInfo?.gender || `Male`,
            occupation: e.personalInfo?.occupation || ``,
            dob: e.personalInfo?.dob
              ? new Date(e.personalInfo.dob).toISOString().split(`T`)[0]
              : ``,
            aadhaarNumber: e.personalInfo?.aadhaarNumber || ``,
            panNumber: e.personalInfo?.panNumber || ``,
          },
          source: e.source || `Direct`,
          referredByStaff: e.referredByStaff?._id || ``,
          referredByCustomer: e.referredByCustomer?._id || ``,
          paymentMode: e.paymentMode || `Direct`,
        }),
        d(!0));
    },
    we = e.filter((e) => {
      let t =
          e.name.toLowerCase().includes(P.toLowerCase()) || e.phone.includes(P),
        n =
          !I ||
          (e.assignedTo?.name &&
            e.assignedTo.name.toLowerCase().includes(I.toLowerCase())),
        r = R.status === `All` || e.status === R.status,
        i = R.monthlyBill === `All` || e.monthlyBill === R.monthlyBill,
        a =
          R.source === `All`
            ? !0
            : R.source === `Digital`
              ? [
                  `digital`,
                  `facebook`,
                  `instagram`,
                  `google`,
                  `website`,
                  `fb`,
                ].some((t) => (e.source || ``).toLowerCase().includes(t))
              : e.source === R.source,
        o =
          R.assignment === `All`
            ? !0
            : R.assignment === `Assigned`
              ? !!e.assignedTo
              : !e.assignedTo,
        s = !0;
      if (R.fromDate || R.toDate) {
        let t = new Date(e.createdAt);
        if ((R.fromDate && t < new Date(R.fromDate) && (s = !1), R.toDate)) {
          let e = new Date(R.toDate);
          (e.setHours(23, 59, 59, 999), t > e && (s = !1));
        }
      }
      return t && n && r && i && o && s && a;
    }),
    Te = (e) => {
      let t = `asc`;
      (ne.key === e && ne.direction === `asc` && (t = `desc`),
        re({
          key: e,
          direction: t,
        }));
    },
    Ee = [...we].sort((e, t) => {
      if (!ne.key) return 0;
      let n, r;
      switch (ne.key) {
        case `name`:
          ((n = (e.name || ``).toLowerCase()),
            (r = (t.name || ``).toLowerCase()));
          break;
        case `contact`:
          ((n = (e.phone || ``).toLowerCase()),
            (r = (t.phone || ``).toLowerCase()));
          break;
        case `ebill`:
          ((n = e.monthlyBill || ``), (r = t.monthlyBill || ``));
          break;
        case `capacity`:
          ((n = parseFloat(e.solarCapacity) || 0),
            (r = parseFloat(t.solarCapacity) || 0));
          break;
        case `quotation`:
          ((n = parseFloat(e.quotationAmount) || 0),
            (r = parseFloat(t.quotationAmount) || 0));
          break;
        case `assignedTo`:
          ((n = (e.assignedTo?.name || ``).toLowerCase()),
            (r = (t.assignedTo?.name || ``).toLowerCase()));
          break;
        case `source`:
          ((n = (e.source || ``).toLowerCase()),
            (r = (t.source || ``).toLowerCase()));
          break;
        case `status`:
          ((n = (e.status || ``).toLowerCase()),
            (r = (t.status || ``).toLowerCase()));
          break;
        default:
          ((n = new Date(e.createdAt).getTime()),
            (r = new Date(t.createdAt).getTime()));
      }
      return n < r
        ? ne.direction === `asc`
          ? -1
          : 1
        : n > r
          ? ne.direction === `asc`
            ? 1
            : -1
          : 0;
    }),
    De = Math.ceil(Ee.length / 50),
    Oe = B * 50,
    ke = Oe - 50,
    Ae = Ee.slice(ke, Oe),
    je =
      (R.status === `All` ? 0 : 1) +
      (R.assignment === `All` ? 0 : 1) +
      (R.monthlyBill === `All` ? 0 : 1) +
      +!!R.fromDate +
      +!!R.toDate,
    Me = () => {
      let e = [
          [
            `Lead ID`,
            `Lead Name`,
            `Phone`,
            `Address`,
            `Capacity (kW)`,
            `Quotation Amount`,
            `Assigned To`,
            `Source`,
            `Status`,
            `Created At`,
          ].join(`,`),
          ...we.map((e) =>
            [
              `"${e.leadId || e._id.slice(-6).toUpperCase()}"`,
              `"${e.name || ``}"`,
              `"${e.phone || ``}"`,
              `"${(e.address || ``).replace(/"/g, `""`)}"`,
              `"${e.solarCapacity || ``}"`,
              `"${e.quotationAmount || ``}"`,
              `"${e.assignedTo?.name || `NONE`}"`,
              `"${e.source || `Direct`}"`,
              `"${e.status || ``}"`,
              `"${new Date(e.createdAt).toLocaleDateString()}"`,
            ].join(`,`),
          ),
        ].join(`
`),
        t = new Blob([e], {
          type: `text/csv;charset=utf-8;`,
        }),
        n = document.createElement(`a`);
      if (n.download !== void 0) {
        let e = URL.createObjectURL(t);
        (n.setAttribute(`href`, e),
          n.setAttribute(`download`, `leads_export.csv`),
          (n.style.visibility = `hidden`),
          document.body.appendChild(n),
          n.click(),
          document.body.removeChild(n));
      }
    },
    Ne = (e) => (
      <Component_bc
        className={`w-3 h-3 inline-block ml-1 ${ne.key === e ? `text-[#0050A0]` : `text-slate-300 opacity-50`}`}
      />
    );
  return i ? (
    <div className={`flex flex-col items-center justify-center h-64 gap-4`}>
      <Hl className={`w-8 h-8 text-[#0050A0] animate-spin`} />
      <p
        className={`text-xs font-bold text-slate-600 uppercase tracking-widest`}
      >{`Loading Leads...`}</p>
    </div>
  ) : (
    <div className={`space-y-6 animate-in fade-in duration-500 pb-20`}>
      <div
        className={`flex flex-col md:flex-row md:items-center justify-between gap-4`}
      >
        <div>
          <h1
            className={`text-2xl font-black text-slate-900 tracking-tight`}
          >{`Leads Pipeline`}</h1>
          <p
            className={`text-slate-600 text-sm font-bold tracking-tight`}
          >{`Manage and track your customer journey`}</p>
        </div>
        <div className={`flex items-center gap-3`}>
          <button
            onClick={Me}
            className={`btn-secondary flex items-center gap-2 bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 shadow-sm`}
          >
            <Component_fl className={`w-4 h-4`} />
            <span className={`hidden sm:inline`}>{`Download Leads`}</span>
          </button>
          <button
            onClick={() => {
              (be(), s(!0));
            }}
            className={`btn-secondary`}
          >
            <Component_fu className={`w-5 h-5`} />
            {`Add New Lead`}
          </button>
        </div>
      </div>
      <div
        className={`glass-card p-4 flex flex-col md:flex-row items-center gap-4`}
      >
        <div className={`relative flex-1 w-full`}>
          <Su
            className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500`}
          />
          <input
            type={`text`}
            placeholder={`Search leads by name or contact number...`}
            value={P}
            onChange={(e) => {
              (F(e.target.value), ie(1));
            }}
            className={`input-field pl-10`}
          />
        </div>
        <div className={`relative flex-1 w-full`}>
          <Component_cd
            className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500`}
          />
          <input
            type={`text`}
            placeholder={`Search by consultant name...`}
            value={I}
            onChange={(e) => {
              (ee(e.target.value), ie(1));
            }}
            className={`input-field pl-10`}
          />
        </div>
        <div className={`relative`} ref={y}>
          <button
            onClick={() => _(!g)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all text-xs font-bold uppercase tracking-wider ${je > 0 ? `bg-[#0050A0]/5 border-[#0050A0] text-[#0050A0]` : `bg-white border-slate-200 text-slate-600 hover:border-slate-400`}`}
          >
            <El className={`w-4 h-4`} />
            {`Filters`}
            {je > 0 && (
              <span
                className={`w-5 h-5 bg-[#0050A0] text-white rounded-full flex items-center justify-center text-[10px]`}
              >
                {je}
              </span>
            )}
          </button>
          {g && (
            <div
              className={`absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 p-6 animate-in zoom-in-95 duration-200`}
            >
              <div className={`flex items-center justify-between mb-6`}>
                <h3
                  className={`font-bold text-slate-900`}
                >{`Refine Results`}</h3>
                <button
                  onClick={() => {
                    (z({
                      status: `All`,
                      assignment: `All`,
                      monthlyBill: `All`,
                      source: `All`,
                      fromDate: ``,
                      toDate: ``,
                    }),
                      _(!1));
                  }}
                  className={`text-[10px] font-black text-[#0050A0] uppercase hover:underline flex items-center gap-1`}
                >
                  <Component_vu className={`w-3 h-3`} />
                  {` Reset`}
                </button>
              </div>
              <div className={`space-y-6`}>
                <div className={`space-y-2`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                  >{`Lead Phase`}</label>
                  <select
                    value={R.status}
                    onChange={(e) =>
                      z({
                        ...R,
                        status: e.target.value,
                      })
                    }
                    className={`input-field bg-slate-50 border-none`}
                  >
                    <option value={`All`}>{`All Phases`}</option>
                    {Bd.map((e) => (
                      <option value={e} key={e}>
                        {e === `Meeting Won` ? `Meeting Won (Order Booked)` : e}
                      </option>
                    ))}
                  </select>
                </div>
                <div className={`space-y-2`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                  >{`Assignment`}</label>
                  <select
                    value={R.assignment}
                    onChange={(e) =>
                      z({
                        ...R,
                        assignment: e.target.value,
                      })
                    }
                    className={`input-field bg-slate-50 border-none w-full`}
                  >
                    <option value={`All`}>{`All Leads`}</option>
                    <option value={`Assigned`}>{`Assigned`}</option>
                    <option value={`Unassigned`}>{`Unassigned`}</option>
                  </select>
                </div>
                <div className={`space-y-2`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                  >{`Monthly E-Bill`}</label>
                  <select
                    value={R.monthlyBill}
                    onChange={(e) =>
                      z({
                        ...R,
                        monthlyBill: e.target.value,
                      })
                    }
                    className={`input-field bg-slate-50 border-none`}
                  >
                    <option value={`All`}>{`All Ranges`}</option>
                    <option value={`Below 1800 rs`}>{`Below 1800 rs`}</option>
                    <option value={`1800- 3000`}>{`1800- 3000`}</option>
                    <option value={`3000-5000`}>{`3000-5000`}</option>
                    <option value={`Above 5000`}>{`Above 5000`}</option>
                  </select>
                </div>
                <div className={`space-y-2`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                  >{`Lead Source`}</label>
                  <select
                    value={R.source}
                    onChange={(e) =>
                      z({
                        ...R,
                        source: e.target.value,
                      })
                    }
                    className={`input-field bg-slate-50 border-none w-full`}
                  >
                    <option value={`All`}>{`All Sources`}</option>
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
                <div className={`space-y-3`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2`}
                  >
                    <Mc className={`w-3.5 h-3.5`} />
                    {` Creation Timeline`}
                  </label>
                  <div className={`grid grid-cols-2 gap-3`}>
                    <div className={`space-y-1`}>
                      <p
                        className={`text-[9px] text-slate-500 font-bold uppercase ml-1`}
                      >{`From`}</p>
                      <input
                        type={`date`}
                        value={R.fromDate}
                        onChange={(e) =>
                          z({
                            ...R,
                            fromDate: e.target.value,
                          })
                        }
                        className={`input-field text-xs py-2 px-3 bg-slate-50 border-none`}
                      />
                    </div>
                    <div className={`space-y-1`}>
                      <p
                        className={`text-[9px] text-slate-500 font-bold uppercase ml-1`}
                      >{`To`}</p>
                      <input
                        type={`date`}
                        value={R.toDate}
                        onChange={(e) =>
                          z({
                            ...R,
                            toDate: e.target.value,
                          })
                        }
                        className={`input-field text-xs py-2 px-3 bg-slate-50 border-none`}
                      />
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => _(!1)}
                  className={`w-full btn-primary justify-center py-3 text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20 mt-2`}
                >{`Apply Filters`}</button>
              </div>
            </div>
          )}
        </div>
      </div>
      <div
        className={`bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden`}
      >
        <div
          className={`overflow-x-auto overflow-y-auto max-h-[60vh] custom-scrollbar relative`}
        >
          <table className={`w-full text-left border-collapse`}>
            <thead
              className={`sticky top-0 z-20 bg-slate-50 shadow-sm outline outline-1 outline-slate-200`}
            >
              <tr className={`border-b border-slate-200`}>
                <th
                  className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50`}
                  onClick={() => Te(`name`)}
                >
                  {`Lead `}
                  {Ne(`name`)}
                </th>
                <th
                  className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50`}
                  onClick={() => Te(`contact`)}
                >
                  {`Contact & Address `}
                  {Ne(`contact`)}
                </th>
                <th
                  className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50`}
                  onClick={() => Te(`ebill`)}
                >
                  {`E-Bill `}
                  {Ne(`ebill`)}
                </th>
                <th
                  className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50`}
                  onClick={() => Te(`capacity`)}
                >
                  {`Requirements `}
                  {Ne(`capacity`)}
                </th>
                <th
                  className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50`}
                  onClick={() => Te(`quotation`)}
                >
                  {`Quotation `}
                  {Ne(`quotation`)}
                </th>
                <th
                  className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50`}
                  onClick={() => Te(`assignedTo`)}
                >
                  {`Assigned To `}
                  {Ne(`assignedTo`)}
                </th>
                <th
                  className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50`}
                  onClick={() => Te(`source`)}
                >
                  {`Source `}
                  {Ne(`source`)}
                </th>
                <th
                  className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50`}
                  onClick={() => Te(`createdAt`)}
                >
                  {`Timeline `}
                  {Ne(`createdAt`)}
                </th>
                <th
                  className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50`}
                  onClick={() => Te(`status`)}
                >
                  {`Status `}
                  {Ne(`status`)}
                </th>
                <th
                  className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right bg-slate-50`}
                >{`Action`}</th>
              </tr>
            </thead>
            <tbody className={`divide-y divide-slate-50`}>
              {Ae.map((e) => {
                let t = e.status === `Closed`;
                return (
                  <tr
                    onClick={() => oe(`/dashboard/leads/${e._id}/history`)}
                    className={`hover:bg-slate-50/50 transition-colors group cursor-pointer`}
                    key={e._id}
                  >
                    <td className={`px-4 py-3.5`}>
                      <div className={`flex items-center gap-3`}>
                        <div
                          className={`w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-xs text-[#0050A0] shrink-0 shadow-sm overflow-hidden`}
                        >
                          {e.personalInfo?.profileImage ? (
                            <img
                              src={e.personalInfo.profileImage}
                              alt={e.name}
                              className={`w-full h-full object-cover`}
                            />
                          ) : (
                            e.name.charAt(0).toUpperCase()
                          )}
                        </div>
                        <div>
                          <div
                            className={`text-xs font-bold text-slate-900 uppercase tracking-tight group-hover:text-[#0050A0] transition-colors`}
                          >
                            {e.name}
                          </div>
                          <div
                            className={`text-[8px] font-black text-slate-400 uppercase tracking-widest mt-0.5`}
                          >
                            {`#`}
                            {e.leadId || e._id.slice(-6).toUpperCase()}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className={`px-4 py-3.5`}>
                      <div className={`flex flex-col gap-1`}>
                        <div
                          className={`flex items-center gap-1.5 text-xs text-slate-600 font-semibold whitespace-nowrap`}
                        >
                          <Component_uu
                            className={`w-3.5 h-3.5 text-slate-400`}
                          />
                          {ae.role === `staff` && !te.has(e._id) ? (
                            <span className={`flex items-center gap-2`}>
                              {`******`}
                              {e.phone?.slice(-4)}
                              <button
                                onClick={(t) => {
                                  (t.stopPropagation(), xe(e._id));
                                }}
                                className={`p-1 hover:bg-slate-100 rounded-md transition-colors`}
                                title={`View Number`}
                              >
                                {
                                  <Component_gl
                                    className={`w-3.5 h-3.5 text-slate-400 hover:text-[#0050A0]`}
                                  />
                                }
                              </button>
                            </span>
                          ) : (
                            e.phone
                          )}
                        </div>
                        {e.email && (
                          <div
                            className={`flex items-center gap-1.5 text-[10px] text-slate-500 font-semibold max-w-[140px] truncate`}
                            title={e.email}
                          >
                            <Jl
                              className={`w-3.5 h-3.5 text-slate-400 shrink-0`}
                            />
                            {e.email}
                          </div>
                        )}
                        <div
                          className={`flex items-center gap-1.5 text-[10px] text-slate-500 font-semibold max-w-[140px] truncate`}
                          title={e.address}
                        >
                          <Xl
                            className={`w-3.5 h-3.5 text-slate-400 shrink-0`}
                          />
                          {e.address}
                        </div>
                      </div>
                    </td>
                    <td className={`px-4 py-3.5`}>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-slate-100 text-slate-600 inline-block`}
                      >
                        {e.monthlyBill || `Below 1800 rs`}
                      </span>
                    </td>
                    <td className={`px-4 py-3.5`}>
                      <div
                        className={`flex items-center gap-1.5 font-bold text-slate-900 text-xs`}
                      >
                        <Component_gd
                          className={`w-3.5 h-3.5 text-orange-500`}
                        />
                        <span>
                          {e.solarCapacity ? `${e.solarCapacity} kW` : `---`}
                        </span>
                      </div>
                    </td>
                    <td className={`px-4 py-3.5`}>
                      <div
                        className={`flex items-center gap-1 font-bold text-slate-900 text-xs`}
                      >
                        <span
                          className={`text-emerald-600 font-black`}
                        >{`₹`}</span>
                        <span>
                          {e.quotationAmount
                            ? e.quotationAmount.toLocaleString()
                            : `---`}
                        </span>
                      </div>
                    </td>
                    <td className={`px-4 py-3.5`}>
                      <div
                        className={`flex items-center gap-1.5 font-bold text-[#0050A0] text-xs uppercase truncate max-w-[120px]`}
                        title={e.assignedTo?.name}
                      >
                        <Component_cd
                          className={`w-3.5 h-3.5 text-slate-400`}
                        />
                        <span>
                          {e.assignedTo?.name.split(` `)[0] || `NONE`}
                        </span>
                      </div>
                    </td>
                    <td className={`px-4 py-3.5`}>
                      <div className={`flex flex-col gap-0.5`}>
                        <span
                          className={`text-[10px] font-bold text-slate-700 uppercase tracking-wider bg-slate-100 px-1.5 py-0.5 rounded-md w-fit`}
                        >
                          {e.source || `Direct`}
                        </span>
                        {e.source === `Employee Referral` &&
                          e.referredByStaff && (
                            <span
                              className={`text-[9px] font-semibold text-slate-500`}
                            >
                              {`By: `}
                              {e.referredByStaff.name}
                            </span>
                          )}
                        {e.source === `Existing Customer Referral` &&
                          e.referredByCustomer && (
                            <span
                              className={`text-[9px] font-semibold text-slate-500`}
                            >
                              {`By: `}
                              {e.referredByCustomer.name}
                            </span>
                          )}
                      </div>
                    </td>
                    <td className={`px-4 py-3.5`}>
                      <div className={`flex flex-col gap-1`}>
                        {e.followUpDate ? (
                          <div
                            className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-tighter border w-fit shadow-sm animate-pulse
                            ${new Date(e.followUpDate) < new Date() ? `bg-red-50 text-red-600 border-red-100` : `bg-emerald-50 text-emerald-700 border-emerald-100`}`}
                          >
                            <Mc className={`w-2.5 h-2.5`} />
                            <span>
                              {`Next: `}
                              {new Date(e.followUpDate).toLocaleDateString(
                                `en-GB`,
                              )}
                            </span>
                          </div>
                        ) : (
                          <div
                            className={`text-[10px] text-slate-500 font-semibold`}
                          >
                            <span>
                              {`Created: `}
                              {new Date(e.createdAt).toLocaleDateString(
                                `en-GB`,
                              )}
                            </span>
                          </div>
                        )}
                        {e.history && e.history.length > 0 && (
                          <div
                            className={`flex items-center gap-1 text-[7px] font-bold text-slate-400 uppercase tracking-tighter`}
                          >
                            <Component_vu className={`w-2 h-2`} />
                            <span>
                              {`Updated: `}
                              {new Date(
                                e.history[e.history.length - 1].updatedAt,
                              ).toLocaleDateString(`en-GB`)}
                            </span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td
                      className={`px-4 py-3.5`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <select
                        value={e.status}
                        disabled={e.status === `Closed`}
                        onChange={(t) => {
                          (t.stopPropagation(), ge(e, t.target.value));
                        }}
                        className={`text-[8px] font-black px-2 py-1 rounded-md border outline-none transition-all uppercase tracking-wider shadow-sm ${Rd[e.status] || `bg-slate-50 text-slate-700 border-slate-200`} ${e.status === `Closed` ? `opacity-60 cursor-not-allowed` : `cursor-pointer`}`}
                      >
                        {!Bd.includes(e.status) && (
                          <option value={e.status}>{e.status}</option>
                        )}
                        {Bd.map((t) => (
                          <option
                            value={t}
                            disabled={e.status === `Closed`}
                            key={t}
                          >
                            {t}
                          </option>
                        ))}
                      </select>
                      {e.subStatus && (
                        <div className={`mt-1 flex w-full`}>
                          <span
                            className={`text-[8.5px] font-black text-slate-600 uppercase tracking-widest px-2 py-1 bg-slate-100/80 rounded-md border border-slate-200 shadow-sm w-full text-left truncate`}
                            title={e.subStatus}
                          >
                            {`↳ `}
                            {e.subStatus}
                          </span>
                        </div>
                      )}
                    </td>
                    <td
                      className={`px-4 py-3.5 text-right`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className={`flex justify-end items-center gap-2`}>
                        {ae.role === `staff` && !te.has(e._id) ? (
                          <button
                            onClick={(t) => {
                              (t.stopPropagation(), xe(e._id));
                            }}
                            className={`px-2 py-1 bg-sky-50 hover:bg-sky-500 text-sky-700 hover:text-white border border-sky-100 hover:border-sky-300 rounded-lg transition-all font-black text-[9px] uppercase tracking-wider flex items-center gap-1 active:scale-95 shadow-sm`}
                            title={`Reveal to Call`}
                          >
                            <Component_uu className={`w-2.5 h-2.5`} />
                            {` Call`}
                          </button>
                        ) : (
                          <a
                            href={`tel:${e.phone}`}
                            onClick={(e) => e.stopPropagation()}
                            className={`px-2 py-1 bg-sky-50 hover:bg-sky-500 text-sky-700 hover:text-white border border-sky-100 hover:border-sky-300 rounded-lg transition-all font-black text-[9px] uppercase tracking-wider flex items-center gap-1 active:scale-95 shadow-sm`}
                            title={`Call ${e.name}`}
                          >
                            <Component_uu className={`w-2.5 h-2.5`} />
                            {` Call`}
                          </a>
                        )}
                        <button
                          onClick={(t) => {
                            (t.stopPropagation(),
                              oe(`/dashboard/leads/${e._id}/history`));
                          }}
                          className={`px-2 py-1 bg-slate-50 hover:bg-[#0050A0]/5 text-slate-600 hover:text-[#0050A0] border border-slate-100 rounded-lg transition-all font-black text-[9px] uppercase tracking-wider flex items-center gap-1 active:scale-95`}
                          title={`View History`}
                        >
                          <Component_gu className={`w-2.5 h-2.5`} />
                          {`History`}
                        </button>
                        <button
                          onClick={(n) => {
                            (n.stopPropagation(), t || Ce(e));
                          }}
                          disabled={t}
                          className={`px-2 py-1 border rounded-lg transition-all font-black text-[9px] uppercase tracking-wider flex items-center gap-1 active:scale-95 ${t ? `bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed` : `bg-orange-50 hover:bg-orange-100 text-orange-700 border-orange-100`}`}
                          title={`Edit Profile`}
                        >
                          <Bu className={`w-2.5 h-2.5`} />
                          {`Profile`}
                        </button>
                        {ae.role === `admin` && (
                          <button
                            onClick={(t) => {
                              (t.stopPropagation(),
                                pe({
                                  isOpen: !0,
                                  lead: e,
                                }));
                            }}
                            className={`px-2 py-1 bg-red-50 hover:bg-red-100 text-red-600 border border-red-100 rounded-lg transition-all font-black text-[9px] uppercase tracking-wider flex items-center gap-1 active:scale-95`}
                            title={`Delete Lead`}
                          >
                            <Ju className={`w-2.5 h-2.5`} />
                            {`Delete`}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {we.length === 0 && (
                <tr>
                  <td colSpan={8} className={`p-20 text-center`}>
                    <Component_gu
                      className={`w-12 h-12 text-slate-200 mx-auto mb-4`}
                    />
                    <h3
                      className={`text-lg font-bold text-slate-800`}
                    >{`No leads found`}</h3>
                    <p
                      className={`text-slate-600 text-sm font-bold uppercase tracking-widest mt-1`}
                    >{`Create a lead or convert a contact to get started`}</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {De > 1 && (
        <div className={`flex items-center justify-center gap-3 pt-4`}>
          <button
            disabled={B === 1}
            onClick={() => ie((e) => e - 1)}
            className={`p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-30`}
          >
            <Bc className={`w-5 h-5`} />
          </button>
          <div className={`flex items-center gap-1`}>
            {[...Array(De)].map((e, t) => (
              <button
                onClick={() => ie(t + 1)}
                className={`w-9 h-9 rounded-lg font-black text-xs transition-all ${B === t + 1 ? `bg-[#0050A0] text-white shadow-sm` : `bg-white text-slate-600 border border-slate-200`}`}
                key={t}
              >
                {t + 1}
              </button>
            ))}
          </div>
          <button
            disabled={B === De}
            onClick={() => ie((e) => e + 1)}
            className={`p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 disabled:opacity-30`}
          >
            <Hc className={`w-5 h-5`} />
          </button>
        </div>
      )}
      {c && (
        <div
          className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-6`}
        >
          <div
            className={`bg-white w-full max-w-md rounded-[2rem] shadow-xl overflow-hidden`}
          >
            <div className={`p-6 border-b border-slate-100 bg-[#0050A0]/5`}>
              <h2
                className={`text-xl font-black text-[#0050A0]`}
              >{`Status Update`}</h2>
              <div className={`flex items-center justify-between mt-1`}>
                <p
                  className={`text-[10px] font-black text-slate-600 uppercase tracking-wider`}
                >
                  {`New Phase: `}
                  <span className={`text-orange-600`}>{S}</span>
                </p>
                <p
                  className={`text-[9px] font-bold text-[#0050A0] uppercase tracking-widest bg-white px-2 py-1 rounded-md border border-[#0050A0]/10`}
                >
                  {new Date().toLocaleTimeString([], {
                    hour: `2-digit`,
                    minute: `2-digit`,
                    second: `2-digit`,
                  })}
                </p>
              </div>
            </div>
            <div className={`p-6 space-y-6`}>
              <div className={`space-y-2`}>
                <label
                  className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                >{`Comment (Optional)`}</label>
                <textarea
                  value={E}
                  onChange={(e) => D(e.target.value)}
                  placeholder={`Detail the interaction outcome...`}
                  className={`input-field h-24`}
                />
              </div>
              {zd[S] && (
                <div
                  className={`space-y-2 animate-in fade-in slide-in-from-top-1 duration-200`}
                >
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                  >{`Select Sub-Phase *`}</label>
                  <select
                    value={w}
                    onChange={(e) => T(e.target.value)}
                    className={`input-field`}
                  >
                    <option value={``}>{`Select an option...`}</option>
                    {zd[S].map((e) => (
                      <option value={e} key={e}>
                        {e}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              {S === `Lead Lost` && (
                <div
                  className={`space-y-2 animate-in fade-in slide-in-from-top-1 duration-200`}
                >
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                  >{`Lost Reason *`}</label>
                  <select
                    value={M}
                    onChange={(e) => N(e.target.value)}
                    className={`input-field`}
                  >
                    <option value={``}>{`Select a reason...`}</option>
                    <option
                      value={`Lead Lost To competitor`}
                    >{`Lead Lost To competitor`}</option>
                    <option value={`Not interested`}>{`Not interested`}</option>
                    <option
                      value={`not qualified due to roof in sufficient`}
                    >{`Not qualified due to roof in sufficient`}</option>
                    <option
                      value={`due to e-bill less than 1800`}
                    >{`Due to e-bill less than 1800`}</option>
                  </select>
                </div>
              )}
              {([
                `Call Later`,
                `Call Back/DNP/Call Later`,
                `Meeting Schedule`,
                `Meeting Schedule / Follow Up`,
                `Follow up Call`,
                `Meeting Postpone`,
              ].includes(S) ||
                (S === `Contact attempt` &&
                  [`Follow up`, `Call later`, `Call back`].includes(w)) ||
                (S === `Meeting path` && w === `Meeting scheduled`)) && (
                <div
                  className={`grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-1 duration-200`}
                >
                  <div className={`space-y-2`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Scheduled Date *`}</label>
                    <input
                      type={`date`}
                      required={!0}
                      min={new Date().toISOString().split(`T`)[0]}
                      value={O}
                      onChange={(e) => k(e.target.value)}
                      className={`input-field`}
                    />
                  </div>
                  <div className={`space-y-2`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Scheduled Time *`}</label>
                    <input
                      type={`time`}
                      required={!0}
                      value={A}
                      onChange={(e) => j(e.target.value)}
                      className={`input-field`}
                    />
                  </div>
                </div>
              )}
              <div className={`flex gap-3`}>
                <button
                  onClick={() => l(!1)}
                  className={`flex-1 p-3 bg-slate-50 text-slate-600 rounded-xl font-black uppercase text-[10px] tracking-wider hover:bg-slate-100 transition-all`}
                >{`Cancel`}</button>
                <button
                  onClick={_e}
                  disabled={ue || (S === `Lead Lost` && !M) || (zd[S] && !w)}
                  className={`btn-primary flex-1 p-3 justify-center rounded-xl text-[10px] uppercase tracking-wider`}
                >
                  {ue ? <Hl className={`w-4 h-4 animate-spin`} /> : `Confirm`}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {(o || u) && (
        <div
          className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[110] flex items-center justify-center p-4 overflow-y-auto`}
        >
          <div
            className={`bg-white w-full max-w-3xl rounded-[2rem] md:rounded-[2.5rem] shadow-xl overflow-y-auto max-h-[90vh] my-auto border border-slate-100`}
          >
            <div
              className={`p-8 border-b border-slate-50 flex items-center justify-between bg-[#0050A0]/[0.01] rounded-t-[2.5rem]`}
            >
              <div>
                <h2 className={`text-2xl font-black text-slate-900`}>
                  {u ? `Edit Lead` : `Create Lead`}
                </h2>
                <p
                  className={`text-[10px] font-black text-orange-600 uppercase tracking-[0.2em] mt-1`}
                >{`Lead Onboarding & Details`}</p>
              </div>
              <button
                onClick={() => {
                  (s(!1), d(!1));
                }}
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
                onClick={() => se(`project`)}
                className={`px-6 py-4 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${V === `project` ? `border-[#0050A0] text-[#0050A0]` : `border-transparent text-slate-400 hover:text-slate-600`}`}
              >{`Project Details`}</button>
              <button
                type={`button`}
                onClick={() => se(`personal`)}
                className={`px-6 py-4 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${V === `personal` ? `border-[#0050A0] text-[#0050A0]` : `border-transparent text-slate-400 hover:text-slate-600`}`}
              >{`Personal Information`}</button>
            </div>
            <form onSubmit={ye} className={`p-8`}>
              {V === `project` ? (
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
                        value={U.name}
                        onChange={(e) =>
                          le({
                            ...U,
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
                        value={U.phone}
                        onChange={(e) =>
                          le({
                            ...U,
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
                        value={U.email}
                        onChange={(e) =>
                          le({
                            ...U,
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
                        value={U.consumerNumber}
                        onChange={(e) =>
                          le({
                            ...U,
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
                        value={U.address}
                        onChange={(e) =>
                          le({
                            ...U,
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
                        value={U.district}
                        onChange={(e) =>
                          le({
                            ...U,
                            district: e.target.value,
                          })
                        }
                        className={`input-field bg-white`}
                      >
                        <option value={``}>{`Select district`}</option>
                        {ce.map((e) => (
                          <option value={e.name} key={e._id || e.name}>
                            {e.name}
                          </option>
                        ))}
                      </select>
                      <p
                        className={`text-[9px] text-slate-400 font-medium`}
                      >{`Used to auto-assign workflow tasks to staff in this district.`}</p>
                    </div>
                    <div className={`space-y-2`}>
                      <label
                        className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                      >{`Monthly E-Bill *`}</label>
                      <select
                        required={!0}
                        value={U.monthlyBill}
                        onChange={(e) =>
                          le({
                            ...U,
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
                        value={U.solarCapacity}
                        onChange={(e) =>
                          le({
                            ...U,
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
                          value={U.roofType}
                          onChange={(e) =>
                            le({
                              ...U,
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
                          value={U.propertyType}
                          onChange={(e) =>
                            le({
                              ...U,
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
                        value={U.quotationAmount}
                        onChange={(e) =>
                          le({
                            ...U,
                            quotationAmount: e.target.value,
                          })
                        }
                        className={`input-field`}
                      />
                    </div>
                    {ae.role === `admin` && (
                      <div className={`space-y-2`}>
                        <label
                          className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                        >{`Assigned Consultant`}</label>
                        <Component_kd
                          value={U.assignedTo}
                          onChange={(e) =>
                            le({
                              ...U,
                              assignedTo: e,
                            })
                          }
                          options={n
                            .filter(
                              (e) =>
                                e.role === `staff` && e.status === `active`,
                            )
                            .map((e) => ({
                              value: e._id,
                              label: e.name.toUpperCase(),
                            }))}
                          placeholder={`Select Consultant...`}
                          searchPlaceholder={`Search consultant...`}
                        />
                      </div>
                    )}
                  </div>
                  <div className={`md:col-span-2 space-y-2`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                    >{`Technical Remarks`}</label>
                    <textarea
                      value={U.technicalRemarks}
                      onChange={(e) =>
                        le({
                          ...U,
                          technicalRemarks: e.target.value,
                        })
                      }
                      className={`input-field h-24`}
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
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${U.paymentMode === e ? `border-[#0050A0]` : `border-slate-300 group-hover:border-[#0050A0]`}`}
                          >
                            {U.paymentMode === e && (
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
                            checked={U.paymentMode === e}
                            onChange={(e) =>
                              le({
                                ...U,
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
                      value={U.source}
                      onChange={(e) =>
                        le({
                          ...U,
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
                  {U.source === `Employee Referral` && (
                    <div
                      className={`space-y-2 animate-in fade-in slide-in-from-top-1`}
                    >
                      <label
                        className={`text-[10px] font-black text-[#0050A0] uppercase tracking-widest`}
                      >{`Select Employee`}</label>
                      <Component_kd
                        options={n.map((e) => ({
                          value: e._id,
                          label: `${e.name} (${e.role})`,
                        }))}
                        value={U.referredByStaff}
                        onChange={(e) =>
                          le({
                            ...U,
                            referredByStaff: e,
                          })
                        }
                        placeholder={`-- Choose Employee --`}
                      />
                    </div>
                  )}
                  {U.source === `Existing Customer Referral` && (
                    <div
                      className={`space-y-1.5 animate-in fade-in slide-in-from-top-1`}
                    >
                      <label
                        className={`text-[10px] font-black text-[#0050A0] uppercase tracking-widest ml-1`}
                      >{`Select Customer / Lead`}</label>
                      <Component_kd
                        options={fe.map((e) => ({
                          value: e._id,
                          label: `${e.name} - ${e.phone}`,
                        }))}
                        value={U.referredByCustomer}
                        onChange={(e) =>
                          le({
                            ...U,
                            referredByCustomer: e,
                          })
                        }
                        placeholder={`-- Choose Customer --`}
                      />
                    </div>
                  )}
                  {U.propertyType === `Commercial` && (
                    <div
                      className={`md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-[#0050A0]/5 rounded-[2rem] border border-[#0050A0]/10 animate-in zoom-in-95 duration-300`}
                    >
                      <div className={`space-y-2`}>
                        <label
                          className={`text-[10px] font-black text-[#0050A0] uppercase tracking-widest`}
                        >{`Company Name`}</label>
                        <input
                          type={`text`}
                          value={U.companyName}
                          onChange={(e) =>
                            le({
                              ...U,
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
                          value={U.gstNumber}
                          onChange={(e) =>
                            le({
                              ...U,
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
                          value={U.companyAddress}
                          onChange={(e) =>
                            le({
                              ...U,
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
                            {U.personalInfo.profileImage ? (
                              <img
                                src={U.personalInfo.profileImage}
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
                              onChange={Se}
                            />
                          </label>
                        </div>
                        <div
                          className={`text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5`}
                        >
                          {U.roofType || `N/A`}
                          {` • `}
                          {U.monthlyBill}
                        </div>
                        <div
                          className={`text-[9px] font-bold text-[#E07000] uppercase tracking-widest mt-0.5`}
                        >
                          {`Payment: `}
                          {U.paymentMode || `Direct`}
                        </div>
                      </div>
                      <Ld
                        items={U.personalInfo?.additionalImages || []}
                        userToken={ae.token}
                        onChange={(e) =>
                          le((t) => ({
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
                      <div className={`space-y-2`}>
                        <label
                          className={`text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2`}
                        >
                          <Iu className={`w-3.5 h-3.5`} />
                          {` Alt. Phone Number`}
                        </label>
                        <input
                          type={`text`}
                          value={U.personalInfo.alternatePhone}
                          onChange={(e) =>
                            le({
                              ...U,
                              personalInfo: {
                                ...U.personalInfo,
                                alternatePhone: e.target.value,
                              },
                            })
                          }
                          className={`input-field`}
                          placeholder={`e.g. +91 00000 00000`}
                        />
                      </div>
                      <div className={`space-y-2`}>
                        <label
                          className={`text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2`}
                        >
                          <Component_gd className={`w-3.5 h-3.5`} />
                          {` WhatsApp Number`}
                        </label>
                        <input
                          type={`text`}
                          value={U.personalInfo.whatsappNumber}
                          onChange={(e) =>
                            le({
                              ...U,
                              personalInfo: {
                                ...U.personalInfo,
                                whatsappNumber: e.target.value,
                              },
                            })
                          }
                          className={`input-field`}
                          placeholder={`Same as primary?`}
                        />
                      </div>
                      <div className={`grid grid-cols-2 gap-4`}>
                        <div className={`space-y-2`}>
                          <label
                            className={`text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2`}
                          >
                            <Component_cd className={`w-3.5 h-3.5`} />
                            {` Gender`}
                          </label>
                          <select
                            value={U.personalInfo.gender}
                            onChange={(e) =>
                              le({
                                ...U,
                                personalInfo: {
                                  ...U.personalInfo,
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
                            className={`text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2`}
                          >
                            <Oc className={`w-3.5 h-3.5`} />
                            {` Occupation`}
                          </label>
                          <input
                            type={`text`}
                            value={U.personalInfo.occupation}
                            onChange={(e) =>
                              le({
                                ...U,
                                personalInfo: {
                                  ...U.personalInfo,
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
                          className={`text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2`}
                        >
                          <Mc className={`w-3.5 h-3.5`} />
                          {` Date of Birth`}
                        </label>
                        <input
                          type={`date`}
                          value={U.personalInfo.dob}
                          onChange={(e) =>
                            le({
                              ...U,
                              personalInfo: {
                                ...U.personalInfo,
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
                            className={`text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2`}
                          >
                            <Ku className={`w-3.5 h-3.5`} />
                            {` Aadhaar Number`}
                          </label>
                          <input
                            type={`text`}
                            value={U.personalInfo.aadhaarNumber}
                            onChange={(e) =>
                              le({
                                ...U,
                                personalInfo: {
                                  ...U.personalInfo,
                                  aadhaarNumber: e.target.value,
                                },
                              })
                            }
                            className={`input-field`}
                            placeholder={`12 Digit No.`}
                          />
                        </div>
                        <div className={`space-y-2`}>
                          <label
                            className={`text-[10px] font-black text-slate-600 uppercase tracking-widest flex items-center gap-2`}
                          >
                            <Component_cl className={`w-3.5 h-3.5`} />
                            {` PAN Card No.`}
                          </label>
                          <input
                            type={`text`}
                            value={U.personalInfo.panNumber}
                            onChange={(e) =>
                              le({
                                ...U,
                                personalInfo: {
                                  ...U.personalInfo,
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
              <div className={`flex gap-4 pt-10`}>
                <button
                  type={`button`}
                  onClick={() => {
                    (s(!1), d(!1));
                  }}
                  className={`flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-slate-100 transition-all`}
                >{`Cancel`}</button>
                <button
                  type={`submit`}
                  disabled={ue}
                  className={`btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-[#0050A0]/20 transition-all hover:-translate-y-0.5 active:translate-y-0`}
                >
                  {ue ? (
                    <Hl className={`w-5 h-5 animate-spin`} />
                  ) : u ? (
                    `Update Lead Profile`
                  ) : (
                    `Confirm & Save Lead`
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {f && (
        <div
          className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-6`}
        >
          <div
            className={`bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300`}
          >
            <div className={`p-8 border-b border-slate-100 bg-[#0050A0]/5`}>
              <div className={`flex items-center gap-3 mb-2`}>
                <div
                  className={`w-10 h-10 rounded-2xl bg-[#0050A0] text-white flex items-center justify-center shadow-lg shadow-[#0050A0]/20`}
                >
                  <Mc className={`w-5 h-5`} />
                </div>
                <h2
                  className={`text-xl font-black text-slate-900`}
                >{`Schedule Follow-up`}</h2>
              </div>
              <p
                className={`text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
              >
                {`Plan your next meeting with `}
                <span className={`text-[#0050A0]`}>{b?.name}</span>
              </p>
            </div>
            <div className={`p-8 space-y-6`}>
              <div className={`grid grid-cols-2 gap-4`}>
                <div className={`space-y-2`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                  >{`Next Date *`}</label>
                  <input
                    type={`date`}
                    min={new Date().toISOString().split(`T`)[0]}
                    value={m.date}
                    onChange={(e) =>
                      h({
                        ...m,
                        date: e.target.value,
                      })
                    }
                    className={`input-field`}
                  />
                </div>
                <div className={`space-y-2`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                  >{`Next Time *`}</label>
                  <input
                    type={`time`}
                    value={m.time}
                    onChange={(e) =>
                      h({
                        ...m,
                        time: e.target.value,
                      })
                    }
                    className={`input-field`}
                  />
                </div>
              </div>
              <div className={`space-y-2`}>
                <label
                  className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                >{`Follow-up Remarks`}</label>
                <textarea
                  value={m.remarks}
                  onChange={(e) =>
                    h({
                      ...m,
                      remarks: e.target.value,
                    })
                  }
                  className={`input-field h-24 pt-3`}
                  placeholder={`What needs to be discussed in the next meeting?`}
                />
              </div>
              <div className={`flex gap-4 pt-2`}>
                <button
                  onClick={() => p(!1)}
                  className={`flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-slate-100 transition-all`}
                >{`Cancel`}</button>
                <button
                  onClick={ve}
                  disabled={ue}
                  className={`btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-[#0050A0]/20 transition-all hover:-translate-y-0.5 active:translate-y-0`}
                >
                  {ue ? (
                    <Hl className={`w-5 h-5 animate-spin`} />
                  ) : (
                    `Save Follow-up`
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <Dd
        isOpen={G.isOpen}
        onClose={() =>
          pe({
            isOpen: !1,
            lead: null,
          })
        }
        onConfirm={me}
        title={`Delete Lead?`}
        message={`Delete ${G.lead?.name || `this lead`} and its workflow tasks? This action cannot be undone.`}
        type={`danger`}
        confirmText={`Delete Lead`}
        isLoading={ue}
      />
    </div>
  );
};
export default Leads;
