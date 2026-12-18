import { API_BASE } from "./backend.js";
import {
  useNavigate,
  useParams,
  useAuth,
  useLocation,
  React,
  axios,
  J,
  Hl,
  gc as Component_gc,
  Y,
  Sl,
  kd as Component_kd,
  gd as Component_gd,
  Au,
  Eu,
  Rc,
  cl as Component_cl,
  eU,
  Ac,
  Jc,
  bu as Component_bu,
} from "./shared.jsx";
const QuotationForm = () => {
  let e = useNavigate(),
    { id: t } = useParams(),
    { user: n } = useAuth(),
    r = useLocation(),
    [i, a] = React.useState([]),
    [o, s] = React.useState([]),
    [c, l] = React.useState(!0),
    [u, d] = React.useState(!1),
    [f, p] = React.useState(!1),
    [m, h] = React.useState({
      leadId: ``,
      billingName: ``,
      pricingMode: `Dynamic`,
      customPrices: {
        systemSize: ``,
        solarPanels: ``,
        inverter: ``,
      },
      systemSize: ``,
      solarPanels: ``,
      solarPanelsMake: `Adani/Luminous`,
      solarPanelsQty: `As per capacity`,
      solarPanelsWarranty: `10 Years`,
      inverter: ``,
      inverterMake: `Solis`,
      inverterQty: `1 Unit`,
      inverterWarranty: `5 Years`,
      structureType: `Pre-fabricated HDGI Elevated`,
      structureMake: `Approved Make`,
      structureQty: `For panels`,
      acdbDetails: `For Safe AC Distribution, IP65`,
      acdbMake: `Polycab`,
      acdbQty: `1 Unit`,
      dcdbDetails: `For Safe DC Distribution, IP65`,
      dcdbMake: `Polycab`,
      dcdbQty: `1 Unit`,
      earthingDetails: `Standard earthing for electrical safety`,
      earthingMake: `True Power`,
      earthingQty: `3 Unit`,
      wiringDetails: `For safe and secure wiring`,
      wiringMake: ``,
      wiringQty: `As per Requirement`,
      cablesDetails: `Cu wire 4mm`,
      cablesMake: `Polycab`,
      cablesQty: `1 Set`,
      lightningDetails: `Safely grounds lighting, protecting structure and equipment.`,
      lightningMake: `Approved Make`,
      lightningQty: `1 Set`,
      installationDetails: `Complete Installation & Setup`,
      installationMake: ``,
      installationQty: `Each`,
      offering: `Advertrone Solar Solutions`,
      gsmBased: `Yes`,
      cleaningFrequency: `NO`,
      floorHeight: `G+0`,
      inverterLocation: `Ground`,
      inverterHybrid: `No`,
      battery: `No`,
      batteryRemark: ``,
      baseAmount: ``,
      earlyBirdDiscount: ``,
      additionalDiscount: ``,
      gstPercentage: 8.9,
      includeGST: !0,
      centralSubsidy: ``,
      stateSubsidy: ``,
      terms: `Once the commissioning is completed by MNRE, the subsidy amount will be directly transferred to the beneficiary's account.`,
      validUntil: new Date(Date.now() + 2592e6).toISOString().split(`T`)[0],
      loanDetails: {
        required: !1,
        bankName: ``,
        bankAddress: ``,
        loanAmount: ``,
        tenureMonths: ``,
        interestRate: ``,
        emiAmount: ``,
        processingFees: ``,
        downPayment: ``,
        remarks: ``,
      },
    }),
    [g, _] = React.useState({
      gstAmount: 0,
      netPrice: 0,
      netEffectivePrice: 0,
    });
  return (
    React.useEffect(() => {
      (async () => {
        try {
          let e = {
              headers: {
                Authorization: `Bearer ${n.token}`,
              },
            },
            [r, i] = await Promise.all([
              axios.get(`${API_BASE}/leads`, e),
              axios.get(`${API_BASE}/product-prices`, e).catch(() => ({
                data: [],
              })),
            ]);
          if ((a(r.data), s(i.data), t)) {
            let n = (await axios.get(`${API_BASE}/quotations/${t}`, e)).data;
            n &&
              h({
                leadId: n.lead?._id || n.lead || ``,
                billingName: n.billingName || ``,
                pricingMode: n.pricingMode || `Dynamic`,
                customPrices: {
                  systemSize: n.customPrices?.systemSize || ``,
                  solarPanels: n.customPrices?.solarPanels || ``,
                  inverter: n.customPrices?.inverter || ``,
                },
                systemSize: n.systemSize || ``,
                solarPanels: n.solarPanels || ``,
                solarPanelsMake: n.solarPanelsMake || `Adani/Luminous`,
                solarPanelsQty: n.solarPanelsQty || `As per capacity`,
                solarPanelsWarranty: n.solarPanelsWarranty || `10 Years`,
                inverter: n.inverter || ``,
                inverterMake: n.inverterMake || `Solis`,
                inverterQty: n.inverterQty || `1 Unit`,
                inverterWarranty: n.inverterWarranty || `5 Years`,
                structureType:
                  n.structureType || `Pre-fabricated HDGI Elevated`,
                structureMake: n.structureMake || `Approved Make`,
                structureQty: n.structureQty || `For panels`,
                acdbDetails: n.acdbDetails || `For Safe AC Distribution, IP65`,
                acdbMake: n.acdbMake || `Polycab`,
                acdbQty: n.acdbQty || `1 Unit`,
                dcdbDetails: n.dcdbDetails || `For Safe DC Distribution, IP65`,
                dcdbMake: n.dcdbMake || `Polycab`,
                dcdbQty: n.dcdbQty || `1 Unit`,
                earthingDetails:
                  n.earthingDetails ||
                  `Standard earthing for electrical safety`,
                earthingMake: n.earthingMake || `True Power`,
                earthingQty: n.earthingQty || `3 Unit`,
                wiringDetails: n.wiringDetails || `For safe and secure wiring`,
                wiringMake: n.wiringMake || ``,
                wiringQty: n.wiringQty || `As per Requirement`,
                cablesDetails: n.cablesDetails || `Cu wire 4mm`,
                cablesMake: n.cablesMake || `Polycab`,
                cablesQty: n.cablesQty || `1 Set`,
                lightningDetails:
                  n.lightningDetails ||
                  `Safely grounds lighting, protecting structure and equipment.`,
                lightningMake: n.lightningMake || `Approved Make`,
                lightningQty: n.lightningQty || `1 Set`,
                installationDetails:
                  n.installationDetails || `Complete Installation & Setup`,
                installationMake: n.installationMake || ``,
                installationQty: n.installationQty || `Each`,
                offering: n.offering || `Advertrone Solar Solutions`,
                gsmBased: n.gsmBased || `Yes`,
                cleaningFrequency: n.cleaningFrequency || `NO`,
                floorHeight: n.floorHeight || `G+0`,
                inverterLocation: n.inverterLocation || `Ground`,
                inverterHybrid: n.inverterHybrid || `No`,
                battery: n.battery || `No`,
                batteryRemark: n.batteryRemark || ``,
                baseAmount: n.baseAmount || ``,
                earlyBirdDiscount: n.earlyBirdDiscount || ``,
                additionalDiscount: n.additionalDiscount || ``,
                gstPercentage: n.gstPercentage || 8.9,
                includeGST: !n.isGstInclusive,
                centralSubsidy: n.centralSubsidy || ``,
                stateSubsidy: n.stateSubsidy || ``,
                terms: n.terms || ``,
                validUntil: n.validUntil
                  ? new Date(n.validUntil).toISOString().split(`T`)[0]
                  : new Date(Date.now() + 2592e6).toISOString().split(`T`)[0],
                loanDetails: {
                  required: n.loanDetails?.required || !1,
                  bankName: n.loanDetails?.bankName || ``,
                  bankAddress: n.loanDetails?.bankAddress || ``,
                  loanAmount: n.loanDetails?.loanAmount || ``,
                  tenureMonths: n.loanDetails?.tenureMonths || ``,
                  interestRate: n.loanDetails?.interestRate || ``,
                  emiAmount: n.loanDetails?.emiAmount || ``,
                  processingFees: n.loanDetails?.processingFees || ``,
                  downPayment: n.loanDetails?.downPayment || ``,
                  remarks: n.loanDetails?.remarks || ``,
                },
              });
          }
        } catch (e) {
          console.error(e);
        } finally {
          l(!1);
        }
      })();
    }, [t, n.token]),
    React.useEffect(() => {
      let e = new URLSearchParams(r.search).get(`leadId`);
      e &&
        h((t) => ({
          ...t,
          leadId: e,
        }));
    }, [r.search]),
    React.useEffect(() => {
      if (m.pricingMode === `Dynamic`) {
        let e =
            o.find(
              (e) => e.category === `System Size` && e.name === m.systemSize,
            )?.price || 0,
          t =
            o.find(
              (e) => e.category === `Solar Panel` && e.name === m.solarPanels,
            )?.price || 0,
          n =
            o.find(
              (e) => e.category === `Inverter Details` && e.name === m.inverter,
            )?.price || 0;
        (e > 0 || t > 0 || n > 0) &&
          h((r) => ({
            ...r,
            baseAmount: (e + t + n).toString(),
          }));
      } else if (m.pricingMode === `Custom`) {
        let e = Number(m.customPrices.systemSize) || 0,
          t = Number(m.customPrices.solarPanels) || 0,
          n = Number(m.customPrices.inverter) || 0;
        h((r) => ({
          ...r,
          baseAmount: (e + t + n).toString(),
        }));
      }
    }, [
      m.systemSize,
      m.solarPanels,
      m.inverter,
      m.pricingMode,
      m.customPrices,
      o,
    ]),
    React.useEffect(() => {
      if (m.solarPanels) {
        let e = o.find(
          (e) => e.category === `Solar Panel` && e.name === m.solarPanels,
        );
        e &&
          e.warranty &&
          h((t) => ({
            ...t,
            solarPanelsWarranty: e.warranty,
          }));
      }
    }, [m.solarPanels, o]),
    React.useEffect(() => {
      if (m.inverter) {
        let e = o.find(
          (e) => e.category === `Inverter Details` && e.name === m.inverter,
        );
        e &&
          e.warranty &&
          h((t) => ({
            ...t,
            inverterWarranty: e.warranty,
          }));
      }
    }, [m.inverter, o]),
    React.useEffect(() => {
      let e = Number(m.baseAmount) || 0,
        t =
          (Number(m.earlyBirdDiscount) || 0) +
          (Number(m.additionalDiscount) || 0),
        n = Math.max(0, e - t),
        r = 0,
        i = 0,
        a = Number(m.gstPercentage) || 0;
      m.includeGST
        ? ((r = (n * a) / 100), (i = n + r))
        : ((r = (n * a) / (100 + a)), (i = n));
      let o = Number(m.centralSubsidy) || 0,
        s = Number(m.stateSubsidy) || 0,
        c = Math.max(0, i - o - s);
      _({
        gstAmount: r,
        netPrice: i,
        netEffectivePrice: c,
      });
    }, [
      m.baseAmount,
      m.earlyBirdDiscount,
      m.additionalDiscount,
      m.includeGST,
      m.gstPercentage,
      m.centralSubsidy,
      m.stateSubsidy,
    ]),
    React.useEffect(() => {
      if (m.loanDetails.required) {
        let e = Number(m.loanDetails.loanAmount) || 0,
          t = g.netPrice || 0;
        if (e > 0 && t > 0) {
          let n = Math.max(0, Math.round(t - e)).toString();
          n !== m.loanDetails.downPayment &&
            h((e) => ({
              ...e,
              loanDetails: {
                ...e.loanDetails,
                downPayment: n,
              },
            }));
        }
      }
    }, [g.netPrice, m.loanDetails.required]),
    c ? (
      <div className={`flex flex-col items-center justify-center h-64 gap-4`}>
        <Hl className={`w-8 h-8 text-[#0050A0] animate-spin`} />
        <p
          className={`text-xs font-black text-slate-400 uppercase tracking-widest`}
        >{`Waking up components...`}</p>
      </div>
    ) : (
      <div
        className={`space-y-6 lg:space-y-8 animate-in fade-in duration-500 pb-20 max-w-[1400px] mx-auto`}
      >
        <div className={`flex items-center justify-between`}>
          <div className={`flex items-center gap-6`}>
            <button
              onClick={() => e(`/dashboard/quotations`)}
              className={`p-4 bg-white border border-slate-200 rounded-[1.25rem] shadow-sm hover:bg-slate-50 transition-all text-slate-500 group`}
            >
              {
                <Component_gc
                  className={`w-6 h-6 group-hover:-translate-x-1 transition-transform`}
                />
              }
            </button>
            <div>
              <h1
                className={`text-3xl font-black text-slate-950 tracking-tighter uppercase leading-none mb-1`}
              >
                {t ? `Edit Proposal` : `Technical Offer`}
              </h1>
              <p className={`text-slate-500 font-bold text-sm`}>
                {t
                  ? `Update project design & commercial terms for proposal`
                  : `Configure project design & commercial terms`}
              </p>
            </div>
          </div>
        </div>
        <form
          onSubmit={async (r) => {
            if ((r.preventDefault(), !m.leadId))
              return Y.error(`Please select a lead`);
            let i = Y.loading(`Engineering your proposal...`);
            d(!0);
            let a = {
              ...m,
              billingName: m.billingName,
              pricingMode: m.pricingMode,
              customPrices: m.customPrices,
              isGstInclusive: !m.includeGST,
              gstPercentage: Number(m.gstPercentage) || 0,
              baseAmount: Number(m.baseAmount) || 0,
              earlyBirdDiscount: Number(m.earlyBirdDiscount) || 0,
              additionalDiscount: Number(m.additionalDiscount) || 0,
              centralSubsidy: Number(m.centralSubsidy) || 0,
              stateSubsidy: Number(m.stateSubsidy) || 0,
              loanDetails: {
                ...m.loanDetails,
                loanAmount: Number(m.loanDetails.loanAmount) || 0,
                tenureMonths: Number(m.loanDetails.tenureMonths) || 0,
                interestRate: Number(m.loanDetails.interestRate) || 0,
                emiAmount: Number(m.loanDetails.emiAmount) || 0,
                processingFees: Number(m.loanDetails.processingFees) || 0,
                downPayment: Number(m.loanDetails.downPayment) || 0,
              },
            };
            try {
              let r = {
                headers: {
                  Authorization: `Bearer ${n.token}`,
                },
              };
              (t
                ? (await axios.put(`${API_BASE}/quotations/${t}`, a, r),
                  Y.success(`Proposal Updated Successfully!`, {
                    id: i,
                  }))
                : (await axios.post(`${API_BASE}/quotations`, a, r),
                  Y.success(`Proposal Launched Successfully!`, {
                    id: i,
                  })),
                e(`/dashboard/quotations`));
            } catch (e) {
              console.error(e);
              let t = e.response?.data?.message || e.message;
              Y.error(`Launch Failed: ` + t, {
                id: i,
              });
            } finally {
              d(!1);
            }
          }}
          className={`grid grid-cols-1 lg:grid-cols-3 gap-8`}
        >
          <div className={`lg:col-span-2 space-y-8`}>
            <div
              className={`bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-8`}
            >
              <div className={`flex items-center gap-4`}>
                <div
                  className={`w-12 h-12 rounded-2xl bg-[#0050A0]/10 flex items-center justify-center text-[#0050A0]`}
                >
                  <Sl className={`w-6 h-6`} />
                </div>
                <div>
                  <h3
                    className={`font-black text-slate-900 uppercase tracking-tighter text-lg leading-none`}
                  >{`Target Customer`}</h3>
                  <p
                    className={`text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1`}
                  >{`Lead & Timeline`}</p>
                </div>
              </div>
              <div className={`grid grid-cols-1 md:grid-cols-3 gap-8`}>
                <div className={`space-y-2`}>
                  <label
                    className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                  >{`Select Active Lead *`}</label>
                  <Component_kd
                    required={!0}
                    value={m.leadId}
                    onChange={(e) => {
                      let t = i.find((t) => t._id === e);
                      h({
                        ...m,
                        leadId: e,
                        billingName: t ? t.name : ``,
                      });
                    }}
                    options={i.map((e) => ({
                      value: e._id,
                      label: `${e.name} (${e.phone})`,
                    }))}
                    placeholder={`Choose a Lead...`}
                    searchPlaceholder={`Search leads by name or phone...`}
                  />
                </div>
                <div className={`space-y-2`}>
                  <label
                    className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                  >{`Quotation Billing Name`}</label>
                  <input
                    type={`text`}
                    value={m.billingName}
                    onChange={(e) =>
                      h({
                        ...m,
                        billingName: e.target.value,
                      })
                    }
                    placeholder={`Enter alternate name`}
                    className={`w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#0050A0] transition-all`}
                  />
                </div>
                <div className={`space-y-2`}>
                  <label
                    className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                  >{`Offer Validity`}</label>
                  <input
                    type={`date`}
                    value={m.validUntil}
                    onChange={(e) =>
                      h({
                        ...m,
                        validUntil: e.target.value,
                      })
                    }
                    className={`w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#0050A0] transition-all`}
                  />
                </div>
              </div>
              {m.leadId && (
                <div
                  className={`animate-in fade-in slide-in-from-top-4 duration-500`}
                >
                  {(() => {
                    let e = i.find((e) => e._id === m.leadId);
                    return e ? (
                      <div
                        className={`bg-slate-50/80 border border-slate-100 rounded-[1.25rem] p-4 relative overflow-hidden group`}
                      >
                        <div
                          className={`flex items-center justify-between gap-6 relative z-10`}
                        >
                          <div className={`flex items-center gap-4 shrink-0`}>
                            <div
                              className={`w-10 h-10 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center text-[#0050A0] font-black text-sm overflow-hidden shrink-0`}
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
                              <h4
                                className={`font-black text-slate-900 uppercase tracking-tight text-sm leading-none mb-1`}
                              >
                                {e.name}
                              </h4>
                              <span
                                className={`px-1.5 py-0.5 bg-white text-[8px] font-black text-slate-400 rounded-md border border-slate-100 uppercase tracking-widest`}
                              >
                                {e.status}
                              </span>
                            </div>
                          </div>
                          <div
                            className={`hidden md:block h-8 w-[1px] bg-slate-200`}
                          />
                          <div
                            className={`flex-1 flex items-center justify-between gap-4`}
                          >
                            <div className={`text-center`}>
                              <p
                                className={`text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5`}
                              >{`Contact`}</p>
                              <p
                                className={`text-[10px] font-bold text-slate-700`}
                              >
                                {e.phone}
                              </p>
                            </div>
                            <div className={`text-center`}>
                              <p
                                className={`text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5`}
                              >{`Capacity`}</p>
                              <p
                                className={`text-[10px] font-bold text-slate-700`}
                              >
                                {e.solarCapacity || `N/A`}
                              </p>
                            </div>
                            <div
                              className={`flex-1 max-w-[200px] hidden sm:block`}
                            >
                              <p
                                className={`text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5`}
                              >{`Address`}</p>
                              <p
                                className={`text-[10px] font-bold text-slate-700 truncate uppercase`}
                              >
                                {e.address}
                              </p>
                            </div>
                          </div>
                          <div className={`flex items-center gap-2 shrink-0`}>
                            {e.personalInfo?.whatsappNumber && (
                              <div
                                className={`w-6 h-6 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center`}
                                title={`WhatsApp Active`}
                              >
                                {
                                  <Component_gd
                                    className={`w-3.5 h-3.5 fill-emerald-600`}
                                  />
                                }
                              </div>
                            )}
                            {e.personalInfo?.aadhaarNumber && (
                              <div
                                className={`w-6 h-6 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center`}
                                title={`KYC Verified`}
                              >
                                <Au className={`w-3.5 h-3.5`} />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : null;
                  })()}
                </div>
              )}
            </div>
            <div
              className={`bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-8`}
            >
              <div className={`flex items-center justify-between gap-4`}>
                <div className={`flex items-center gap-4`}>
                  <div
                    className={`w-12 h-12 rounded-2xl bg-[#E07000]/10 flex items-center justify-center text-[#E07000]`}
                  >
                    <Eu className={`w-6 h-6`} />
                  </div>
                  <div>
                    <h3
                      className={`font-black text-slate-900 uppercase tracking-tighter text-lg leading-none`}
                    >{`Technical Specifications`}</h3>
                    <p
                      className={`text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1`}
                    >{`Hardware & Engineering`}</p>
                  </div>
                </div>
                <div className={`flex bg-slate-100 p-1 rounded-xl`}>
                  <button
                    type={`button`}
                    onClick={() =>
                      h({
                        ...m,
                        pricingMode: `Dynamic`,
                      })
                    }
                    className={`px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg transition-all ${m.pricingMode === `Dynamic` ? `bg-white shadow-sm text-[#E07000]` : `text-slate-500 hover:text-slate-700`}`}
                  >{`Dynamic`}</button>
                  <button
                    type={`button`}
                    onClick={() =>
                      h({
                        ...m,
                        pricingMode: `Custom`,
                      })
                    }
                    className={`px-4 py-2 text-xs font-black uppercase tracking-wider rounded-lg transition-all ${m.pricingMode === `Custom` ? `bg-white shadow-sm text-[#E07000]` : `text-slate-500 hover:text-slate-700`}`}
                  >{`Custom`}</button>
                </div>
              </div>
              <div className={`grid grid-cols-1 md:grid-cols-2 gap-8`}>
                <div className={`space-y-2`}>
                  <label
                    className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                  >{`System Size (kWp) *`}</label>
                  {m.pricingMode === `Dynamic` ? (
                    <div className={`relative`}>
                      <select
                        required={!0}
                        value={m.systemSize}
                        onChange={(e) =>
                          h({
                            ...m,
                            systemSize: e.target.value,
                          })
                        }
                        className={`w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all appearance-none cursor-pointer text-sm`}
                      >
                        <option value={``}>{`Select System Size...`}</option>
                        {(() => {
                          let e = [
                            ...o.filter((e) => e.category === `System Size`),
                          ];
                          return (
                            m.systemSize &&
                              !e.some((e) => e.name === m.systemSize) &&
                              e.push({
                                name: m.systemSize,
                                price: 0,
                              }),
                            e.map((e, t) => (
                              <option value={e.name} key={t}>
                                {e.name}
                                {` `}
                                {e.price > 0
                                  ? `(₹${e.price.toLocaleString(`en-IN`)})`
                                  : ``}
                              </option>
                            ))
                          );
                        })()}
                      </select>
                      <Rc
                        className={`absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none`}
                      />
                    </div>
                  ) : (
                    <div className={`flex gap-2`}>
                      <input
                        required={!0}
                        type={`text`}
                        placeholder={`Name (e.g. 5kWp)`}
                        value={m.systemSize}
                        onChange={(e) =>
                          h({
                            ...m,
                            systemSize: e.target.value,
                          })
                        }
                        className={`w-2/3 px-6 py-4 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm`}
                      />
                      <input
                        required={!0}
                        type={`number`}
                        placeholder={`Price`}
                        value={m.customPrices.systemSize}
                        onChange={(e) =>
                          h({
                            ...m,
                            customPrices: {
                              ...m.customPrices,
                              systemSize: e.target.value,
                            },
                          })
                        }
                        className={`w-1/3 px-4 py-4 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm`}
                      />
                    </div>
                  )}
                </div>
                <div className={`space-y-2`}>
                  <label
                    className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                  >{`Solar Panels *`}</label>
                  {m.pricingMode === `Dynamic` ? (
                    <div className={`relative`}>
                      <select
                        required={!0}
                        value={m.solarPanels}
                        onChange={(e) =>
                          h({
                            ...m,
                            solarPanels: e.target.value,
                          })
                        }
                        className={`w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all appearance-none cursor-pointer text-sm`}
                      >
                        <option value={``}>{`Select Solar Panel...`}</option>
                        {(() => {
                          let e = [
                            ...o.filter((e) => e.category === `Solar Panel`),
                          ];
                          return (
                            m.solarPanels &&
                              !e.some((e) => e.name === m.solarPanels) &&
                              e.push({
                                name: m.solarPanels,
                                price: 0,
                              }),
                            e.map((e, t) => (
                              <option value={e.name} key={t}>
                                {e.name}
                                {` `}
                                {e.price > 0
                                  ? `(₹${e.price.toLocaleString(`en-IN`)})`
                                  : ``}
                              </option>
                            ))
                          );
                        })()}
                      </select>
                      <Rc
                        className={`absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none`}
                      />
                    </div>
                  ) : (
                    <div className={`flex gap-2`}>
                      <input
                        required={!0}
                        type={`text`}
                        placeholder={`Name (e.g. Adani 540Wp)`}
                        value={m.solarPanels}
                        onChange={(e) =>
                          h({
                            ...m,
                            solarPanels: e.target.value,
                          })
                        }
                        className={`w-2/3 px-6 py-4 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm`}
                      />
                      <input
                        required={!0}
                        type={`number`}
                        placeholder={`Price`}
                        value={m.customPrices.solarPanels}
                        onChange={(e) =>
                          h({
                            ...m,
                            customPrices: {
                              ...m.customPrices,
                              solarPanels: e.target.value,
                            },
                          })
                        }
                        className={`w-1/3 px-4 py-4 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm`}
                      />
                    </div>
                  )}
                </div>
                <div
                  className={`space-y-4 bg-slate-50 p-6 rounded-[2rem] border border-slate-100`}
                >
                  <div className={`space-y-2`}>
                    <label
                      className={`block text-[10px] font-black text-[#0050A0] uppercase tracking-widest ml-1`}
                    >{`Inverter Details *`}</label>
                    {m.pricingMode === `Dynamic` ? (
                      <div className={`relative`}>
                        <select
                          required={!0}
                          value={m.inverter}
                          onChange={(e) =>
                            h({
                              ...m,
                              inverter: e.target.value,
                            })
                          }
                          className={`w-full px-6 py-4.5 bg-white border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:border-[#E07000] transition-all appearance-none cursor-pointer text-sm`}
                        >
                          <option value={``}>{`Select Inverter...`}</option>
                          {(() => {
                            let e = [
                              ...o.filter(
                                (e) => e.category === `Inverter Details`,
                              ),
                            ];
                            return (
                              m.inverter &&
                                !e.some((e) => e.name === m.inverter) &&
                                e.push({
                                  name: m.inverter,
                                  price: 0,
                                }),
                              e.map((e, t) => (
                                <option value={e.name} key={t}>
                                  {e.name}
                                  {` `}
                                  {e.price > 0
                                    ? `(₹${e.price.toLocaleString(`en-IN`)})`
                                    : ``}
                                </option>
                              ))
                            );
                          })()}
                        </select>
                        <Rc
                          className={`absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none`}
                        />
                      </div>
                    ) : (
                      <div className={`flex gap-2`}>
                        <input
                          required={!0}
                          type={`text`}
                          placeholder={`Name (e.g. Solis 5kW)`}
                          value={m.inverter}
                          onChange={(e) =>
                            h({
                              ...m,
                              inverter: e.target.value,
                            })
                          }
                          className={`w-2/3 px-6 py-4 bg-white border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:border-[#E07000] transition-all text-sm`}
                        />
                        <input
                          required={!0}
                          type={`number`}
                          placeholder={`Price`}
                          value={m.customPrices.inverter}
                          onChange={(e) =>
                            h({
                              ...m,
                              customPrices: {
                                ...m.customPrices,
                                inverter: e.target.value,
                              },
                            })
                          }
                          className={`w-1/3 px-4 py-4 bg-white border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:border-[#E07000] transition-all text-sm`}
                        />
                      </div>
                    )}
                  </div>
                  <div className={`grid grid-cols-1 md:grid-cols-3 gap-4`}>
                    <div className={`space-y-2`}>
                      <label
                        className={`block text-[10px] font-black text-[#0050A0] uppercase tracking-widest ml-1`}
                      >{`Inverter Hybrid?`}</label>
                      <div className={`relative`}>
                        <select
                          value={m.inverterHybrid}
                          onChange={(e) =>
                            h({
                              ...m,
                              inverterHybrid: e.target.value,
                            })
                          }
                          className={`w-full px-5 py-3.5 bg-white border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:border-[#E07000] transition-all appearance-none cursor-pointer text-sm`}
                        >
                          <option value={`Yes`}>{`Yes`}</option>
                          <option value={`No`}>{`No`}</option>
                        </select>
                        <Rc
                          className={`absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none`}
                        />
                      </div>
                    </div>
                    <div className={`space-y-2`}>
                      <label
                        className={`block text-[10px] font-black text-[#0050A0] uppercase tracking-widest ml-1`}
                      >{`Battery Option`}</label>
                      <div className={`relative`}>
                        <select
                          value={m.battery}
                          onChange={(e) =>
                            h({
                              ...m,
                              battery: e.target.value,
                            })
                          }
                          className={`w-full px-5 py-3.5 bg-white border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:border-[#E07000] transition-all appearance-none cursor-pointer text-sm`}
                        >
                          <option value={`Yes`}>{`Yes`}</option>
                          <option value={`No`}>{`No`}</option>
                        </select>
                        <Rc
                          className={`absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none`}
                        />
                      </div>
                    </div>
                    <div className={`space-y-2`}>
                      <label
                        className={`block text-[10px] font-black text-[#0050A0] uppercase tracking-widest ml-1`}
                      >{`Remark / Capacity`}</label>
                      <input
                        type={`text`}
                        value={m.batteryRemark}
                        onChange={(e) =>
                          h({
                            ...m,
                            batteryRemark: e.target.value,
                          })
                        }
                        placeholder={
                          m.battery === `Yes` ? `e.g. 5kW Pack` : `No battery`
                        }
                        disabled={m.battery !== `Yes`}
                        className={`w-full px-5 py-3.5 bg-white border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:border-[#E07000] transition-all disabled:opacity-50 text-sm`}
                      />
                    </div>
                  </div>
                </div>
                <div className={`space-y-2`}>
                  <label
                    className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                  >{`Structure Type`}</label>
                  <input
                    type={`text`}
                    value={m.structureType}
                    onChange={(e) =>
                      h({
                        ...m,
                        structureType: e.target.value,
                      })
                    }
                    className={`w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all`}
                  />
                </div>
                <div className={`grid grid-cols-2 gap-6`}>
                  <div className={`space-y-2`}>
                    <label
                      className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                    >{`Offering`}</label>
                    <input
                      type={`text`}
                      value={m.offering}
                      onChange={(e) =>
                        h({
                          ...m,
                          offering: e.target.value,
                        })
                      }
                      className={`w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all`}
                    />
                  </div>
                  <div className={`space-y-2`}>
                    <label
                      className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                    >{`GSM Based`}</label>
                    <div className={`relative`}>
                      <select
                        value={m.gsmBased}
                        onChange={(e) =>
                          h({
                            ...m,
                            gsmBased: e.target.value,
                          })
                        }
                        className={`w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all appearance-none cursor-pointer`}
                      >
                        <option>{`Yes`}</option>
                        <option>{`No`}</option>
                      </select>
                      <Rc
                        className={`absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none`}
                      />
                    </div>
                  </div>
                </div>
                <div className={`grid grid-cols-2 gap-6`}>
                  <div className={`space-y-2`}>
                    <label
                      className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                    >{`Cleaning Freq`}</label>
                    <input
                      type={`text`}
                      value={m.cleaningFrequency}
                      onChange={(e) =>
                        h({
                          ...m,
                          cleaningFrequency: e.target.value,
                        })
                      }
                      className={`w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all`}
                    />
                  </div>
                  <div className={`space-y-2`}>
                    <label
                      className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                    >{`Floor Height`}</label>
                    <input
                      type={`text`}
                      value={m.floorHeight}
                      onChange={(e) =>
                        h({
                          ...m,
                          floorHeight: e.target.value,
                        })
                      }
                      className={`w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all`}
                    />
                  </div>
                </div>
                <div
                  className={`col-span-1 md:col-span-2 space-y-6 pt-6 border-t border-slate-100 mt-6`}
                >
                  <button
                    type={`button`}
                    onClick={() => p(!f)}
                    className={`w-full flex items-center justify-between py-4 px-6 bg-slate-50 hover:bg-slate-100/85 rounded-[1.25rem] transition-all`}
                  >
                    <div className={`flex items-center gap-3`}>
                      <Eu className={`w-5 h-5 text-[#E07000]`} />
                      <span
                        className={`font-black text-slate-800 uppercase tracking-widest text-xs`}
                      >{`Advanced Component Specs (Makes & Qty)`}</span>
                    </div>
                    <Rc
                      className={`w-5 h-5 text-slate-500 transition-transform duration-300 ${f ? `rotate-180` : ``}`}
                    />
                  </button>
                  {f && (
                    <div
                      className={`space-y-8 animate-in zoom-in-95 duration-200 p-2`}
                    >
                      <div className={`space-y-4`}>
                        <h4
                          className={`text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pb-1 border-b border-slate-100`}
                        >{`1. Primary System Components`}</h4>
                        <div
                          className={`grid grid-cols-1 md:grid-cols-3 gap-4`}
                        >
                          <div className={`space-y-2`}>
                            <label
                              className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                            >{`Solar Panels Make / Brand`}</label>
                            <input
                              type={`text`}
                              list={`solarBrands`}
                              value={m.solarPanelsMake}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  solarPanelsMake: e.target.value,
                                })
                              }
                              placeholder={`e.g. Adani/Luminous`}
                              className={`w-full px-5 py-3.5 bg-slate-50 border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm`}
                            />
                          </div>
                          <div className={`space-y-2`}>
                            <label
                              className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                            >{`Solar Panels Quantity`}</label>
                            <input
                              type={`text`}
                              value={m.solarPanelsQty}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  solarPanelsQty: e.target.value,
                                })
                              }
                              placeholder={`e.g. As per capacity`}
                              className={`w-full px-5 py-3.5 bg-slate-50 border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm`}
                            />
                          </div>
                          <div className={`space-y-2`}>
                            <label
                              className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                            >{`Panel Warranty`}</label>
                            <input
                              type={`text`}
                              value={m.solarPanelsWarranty}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  solarPanelsWarranty: e.target.value,
                                })
                              }
                              placeholder={`e.g. 10 Years`}
                              className={`w-full px-5 py-3.5 bg-slate-50 border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm`}
                            />
                          </div>
                        </div>
                        <div
                          className={`grid grid-cols-1 md:grid-cols-3 gap-4`}
                        >
                          <div className={`space-y-2`}>
                            <label
                              className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                            >{`Inverter Make / Brand`}</label>
                            <input
                              type={`text`}
                              list={`inverterBrands`}
                              value={m.inverterMake}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  inverterMake: e.target.value,
                                })
                              }
                              placeholder={`e.g. Solis`}
                              className={`w-full px-5 py-3.5 bg-slate-50 border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm`}
                            />
                          </div>
                          <div className={`space-y-2`}>
                            <label
                              className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                            >{`Inverter Quantity`}</label>
                            <input
                              type={`text`}
                              value={m.inverterQty}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  inverterQty: e.target.value,
                                })
                              }
                              placeholder={`e.g. 1 Unit`}
                              className={`w-full px-5 py-3.5 bg-slate-50 border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm`}
                            />
                          </div>
                          <div className={`space-y-2`}>
                            <label
                              className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                            >{`Inverter Warranty`}</label>
                            <input
                              type={`text`}
                              value={m.inverterWarranty}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  inverterWarranty: e.target.value,
                                })
                              }
                              placeholder={`e.g. 5 Years`}
                              className={`w-full px-5 py-3.5 bg-slate-50 border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm`}
                            />
                          </div>
                        </div>
                        <div
                          className={`grid grid-cols-1 md:grid-cols-2 gap-4`}
                        >
                          <div className={`space-y-2`}>
                            <label
                              className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                            >{`Structure Make / Brand`}</label>
                            <input
                              type={`text`}
                              list={`structureBrands`}
                              value={m.structureMake}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  structureMake: e.target.value,
                                })
                              }
                              placeholder={`e.g. Approved Make`}
                              className={`w-full px-5 py-3.5 bg-slate-50 border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm`}
                            />
                          </div>
                          <div className={`space-y-2`}>
                            <label
                              className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                            >{`Structure Quantity`}</label>
                            <input
                              type={`text`}
                              value={m.structureQty}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  structureQty: e.target.value,
                                })
                              }
                              placeholder={`e.g. For panels`}
                              className={`w-full px-5 py-3.5 bg-slate-50 border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-sm`}
                            />
                          </div>
                        </div>
                      </div>
                      <div className={`space-y-4`}>
                        <h4
                          className={`text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pb-1 border-b border-slate-100`}
                        >{`2. Distribution & Protection`}</h4>
                        <div className={`space-y-2`}>
                          <span
                            className={`text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                          >{`ACDB (AC Distribution Box)`}</span>
                          <div
                            className={`grid grid-cols-1 md:grid-cols-3 gap-3`}
                          >
                            <input
                              type={`text`}
                              value={m.acdbDetails}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  acdbDetails: e.target.value,
                                })
                              }
                              placeholder={`Details (e.g. For Safe AC Distribution, IP65)`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                            <input
                              type={`text`}
                              list={`acdbBrands`}
                              value={m.acdbMake}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  acdbMake: e.target.value,
                                })
                              }
                              placeholder={`Make (e.g. Polycab)`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                            <input
                              type={`text`}
                              value={m.acdbQty}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  acdbQty: e.target.value,
                                })
                              }
                              placeholder={`Qty (e.g. 1 Unit)`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                          </div>
                        </div>
                        <div className={`space-y-2`}>
                          <span
                            className={`text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                          >{`DCDB (DC Distribution Box)`}</span>
                          <div
                            className={`grid grid-cols-1 md:grid-cols-3 gap-3`}
                          >
                            <input
                              type={`text`}
                              value={m.dcdbDetails}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  dcdbDetails: e.target.value,
                                })
                              }
                              placeholder={`Details (e.g. For Safe DC Distribution, IP65)`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                            <input
                              type={`text`}
                              list={`dcdbBrands`}
                              value={m.dcdbMake}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  dcdbMake: e.target.value,
                                })
                              }
                              placeholder={`Make (e.g. Polycab)`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                            <input
                              type={`text`}
                              value={m.dcdbQty}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  dcdbQty: e.target.value,
                                })
                              }
                              placeholder={`Qty (e.g. 1 Unit)`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                          </div>
                        </div>
                        <div className={`space-y-2`}>
                          <span
                            className={`text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                          >{`Lightning Arrestor`}</span>
                          <div
                            className={`grid grid-cols-1 md:grid-cols-3 gap-3`}
                          >
                            <input
                              type={`text`}
                              value={m.lightningDetails}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  lightningDetails: e.target.value,
                                })
                              }
                              placeholder={`Details`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                            <input
                              type={`text`}
                              list={`lightningBrands`}
                              value={m.lightningMake}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  lightningMake: e.target.value,
                                })
                              }
                              placeholder={`Make`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                            <input
                              type={`text`}
                              value={m.lightningQty}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  lightningQty: e.target.value,
                                })
                              }
                              placeholder={`Qty`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                          </div>
                        </div>
                      </div>
                      <div className={`space-y-4`}>
                        <h4
                          className={`text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pb-1 border-b border-slate-100`}
                        >{`3. Earthing, Wiring & Cables`}</h4>
                        <div className={`space-y-2`}>
                          <span
                            className={`text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                          >{`3 Copper Earthing`}</span>
                          <div
                            className={`grid grid-cols-1 md:grid-cols-3 gap-3`}
                          >
                            <input
                              type={`text`}
                              value={m.earthingDetails}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  earthingDetails: e.target.value,
                                })
                              }
                              placeholder={`Details`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                            <input
                              type={`text`}
                              list={`earthingBrands`}
                              value={m.earthingMake}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  earthingMake: e.target.value,
                                })
                              }
                              placeholder={`Make`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                            <input
                              type={`text`}
                              value={m.earthingQty}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  earthingQty: e.target.value,
                                })
                              }
                              placeholder={`Qty`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                          </div>
                        </div>
                        <div className={`space-y-2`}>
                          <span
                            className={`text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                          >{`Closed Wiring in PVC Conduit Pipe`}</span>
                          <div
                            className={`grid grid-cols-1 md:grid-cols-3 gap-3`}
                          >
                            <input
                              type={`text`}
                              value={m.wiringDetails}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  wiringDetails: e.target.value,
                                })
                              }
                              placeholder={`Details`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                            <input
                              type={`text`}
                              list={`wiringBrands`}
                              value={m.wiringMake}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  wiringMake: e.target.value,
                                })
                              }
                              placeholder={`Make`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                            <input
                              type={`text`}
                              value={m.wiringQty}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  wiringQty: e.target.value,
                                })
                              }
                              placeholder={`Qty`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                          </div>
                        </div>
                        <div className={`space-y-2`}>
                          <span
                            className={`text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                          >{`Cables & Accessories`}</span>
                          <div
                            className={`grid grid-cols-1 md:grid-cols-3 gap-3`}
                          >
                            <input
                              type={`text`}
                              value={m.cablesDetails}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  cablesDetails: e.target.value,
                                })
                              }
                              placeholder={`Details`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                            <input
                              type={`text`}
                              list={`cablesBrands`}
                              value={m.cablesMake}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  cablesMake: e.target.value,
                                })
                              }
                              placeholder={`Make`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                            <input
                              type={`text`}
                              value={m.cablesQty}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  cablesQty: e.target.value,
                                })
                              }
                              placeholder={`Qty`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                          </div>
                        </div>
                      </div>
                      <div className={`space-y-4`}>
                        <h4
                          className={`text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pb-1 border-b border-slate-100`}
                        >{`4. Labor & Installation`}</h4>
                        <div className={`space-y-2`}>
                          <span
                            className={`text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                          >{`Installation & Labour`}</span>
                          <div
                            className={`grid grid-cols-1 md:grid-cols-3 gap-3`}
                          >
                            <input
                              type={`text`}
                              value={m.installationDetails}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  installationDetails: e.target.value,
                                })
                              }
                              placeholder={`Details`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                            <input
                              type={`text`}
                              list={`installationBrands`}
                              value={m.installationMake}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  installationMake: e.target.value,
                                })
                              }
                              placeholder={`Make (Optional)`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                            <input
                              type={`text`}
                              value={m.installationQty}
                              onChange={(e) =>
                                h({
                                  ...m,
                                  installationQty: e.target.value,
                                })
                              }
                              placeholder={`Qty`}
                              className={`w-full px-4 py-3 bg-slate-50 border-2 border-transparent rounded-xl outline-none font-bold text-slate-900 focus:bg-white focus:border-[#E07000] transition-all text-xs`}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <datalist id={`solarBrands`}>
                  <option value={`Adani/Luminous`} />
                  <option value={`Adani`} />
                  <option value={`Luminous`} />
                  <option value={`Tata Solar`} />
                  <option value={`Waaree`} />
                  <option value={`Vikram Solar`} />
                  <option value={`Goldi Solar`} />
                </datalist>
                <datalist id={`inverterBrands`}>
                  <option value={`Solis`} />
                  <option value={`Growatt`} />
                  <option value={`Sofar`} />
                  <option value={`Sungrow`} />
                  <option value={`Fronius`} />
                  <option value={`Polycab`} />
                  <option value={`Havells`} />
                  <option value={`Luminous`} />
                </datalist>
                <datalist id={`structureBrands`}>
                  <option value={`Approved Make`} />
                  <option value={`HDGI Rust-free solar structure`} />
                  <option value={`Galvanized Iron`} />
                </datalist>
                <datalist id={`acdbBrands`}>
                  <option value={`Polycab`} />
                  <option value={`Schneider`} />
                  <option value={`Havells`} />
                  <option value={`Luminous`} />
                  <option value={`Legrand`} />
                </datalist>
                <datalist id={`dcdbBrands`}>
                  <option value={`Polycab`} />
                  <option value={`Schneider`} />
                  <option value={`Havells`} />
                  <option value={`Luminous`} />
                  <option value={`Legrand`} />
                </datalist>
                <datalist id={`earthingBrands`}>
                  <option value={`True Power`} />
                  <option value={`Approved Make`} />
                  <option value={`Standard Copper`} />
                </datalist>
                <datalist id={`wiringBrands`}>
                  <option value={`Polycab`} />
                  <option value={`RR Kabel`} />
                  <option value={`Finolex`} />
                  <option value={`Havells`} />
                  <option value={`KEI`} />
                </datalist>
                <datalist id={`cablesBrands`}>
                  <option value={`Polycab`} />
                  <option value={`RR Kabel`} />
                  <option value={`Finolex`} />
                  <option value={`Havells`} />
                  <option value={`KEI`} />
                </datalist>
                <datalist id={`lightningBrands`}>
                  <option value={`Approved Make`} />
                  <option value={`Standard`} />
                </datalist>
                <datalist id={`installationBrands`}>
                  <option value={`Advertrone Solar Solutions`} />
                  <option value={`Complete Installation & Setup`} />
                </datalist>
              </div>
            </div>
            <div
              className={`bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 space-y-8 mt-8`}
            >
              <div className={`flex items-center justify-between`}>
                <div className={`flex items-center gap-4`}>
                  <div
                    className={`w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-600`}
                  >
                    {<Component_cl className={`w-6 h-6`} />}
                  </div>
                  <div>
                    <h3
                      className={`font-black text-slate-900 uppercase tracking-tighter text-lg leading-none`}
                    >{`Financing Options`}</h3>
                    <p
                      className={`text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1`}
                    >{`Loan & Bank Details`}</p>
                  </div>
                </div>
                <label
                  className={`relative inline-flex items-center cursor-pointer`}
                >
                  <input
                    type={`checkbox`}
                    className={`sr-only peer`}
                    checked={m.loanDetails.required}
                    onChange={(e) =>
                      h({
                        ...m,
                        loanDetails: {
                          ...m.loanDetails,
                          required: e.target.checked,
                        },
                      })
                    }
                  />
                  <div
                    className={`w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500`}
                  />
                  <span
                    className={`ml-3 text-[10px] font-black text-slate-500 uppercase tracking-widest`}
                  >{`Required`}</span>
                </label>
              </div>
              {m.loanDetails.required && (
                <div
                  className={`grid grid-cols-1 md:grid-cols-2 gap-8 animate-in zoom-in-95 duration-300`}
                >
                  <div className={`space-y-2`}>
                    <label
                      className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                    >{`Bank Name`}</label>
                    <input
                      type={`text`}
                      value={m.loanDetails.bankName}
                      onChange={(e) =>
                        h({
                          ...m,
                          loanDetails: {
                            ...m.loanDetails,
                            bankName: e.target.value,
                          },
                        })
                      }
                      placeholder={`e.g. State Bank of India`}
                      className={`w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-emerald-500 transition-all`}
                    />
                  </div>
                  <div className={`space-y-2`}>
                    <label
                      className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                    >{`Bank Address`}</label>
                    <input
                      type={`text`}
                      value={m.loanDetails.bankAddress}
                      onChange={(e) =>
                        h({
                          ...m,
                          loanDetails: {
                            ...m.loanDetails,
                            bankAddress: e.target.value,
                          },
                        })
                      }
                      placeholder={`Branch location`}
                      className={`w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-emerald-500 transition-all`}
                    />
                  </div>
                  <div className={`space-y-2`}>
                    <label
                      className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                    >{`Loan Amount (₹)`}</label>
                    <input
                      type={`number`}
                      value={m.loanDetails.loanAmount}
                      onChange={(e) => {
                        let t = e.target.value,
                          n = m.loanDetails.tenureMonths,
                          r = m.loanDetails.interestRate,
                          i = m.loanDetails.emiAmount;
                        Number(t) > 0 && Number(n) > 0 && (i = eU(t, r, n));
                        let a = m.loanDetails.downPayment;
                        (g.netPrice > 0 &&
                          Number(t) > 0 &&
                          (a = Math.max(
                            0,
                            Math.round(g.netPrice - Number(t)),
                          ).toString()),
                          h({
                            ...m,
                            loanDetails: {
                              ...m.loanDetails,
                              loanAmount: t,
                              emiAmount: i,
                              downPayment: a,
                            },
                          }));
                      }}
                      placeholder={`0.00`}
                      className={`w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-emerald-500 transition-all`}
                    />
                  </div>
                  <div className={`grid grid-cols-2 gap-6`}>
                    <div className={`space-y-2`}>
                      <label
                        className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                      >{`Tenure (Months)`}</label>
                      <input
                        type={`number`}
                        value={m.loanDetails.tenureMonths}
                        onChange={(e) => {
                          let t = e.target.value,
                            n = m.loanDetails.loanAmount,
                            r = m.loanDetails.interestRate,
                            i = m.loanDetails.emiAmount;
                          (Number(n) > 0 && Number(t) > 0 && (i = eU(n, r, t)),
                            h({
                              ...m,
                              loanDetails: {
                                ...m.loanDetails,
                                tenureMonths: t,
                                emiAmount: i,
                              },
                            }));
                        }}
                        placeholder={`e.g. 60`}
                        className={`w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-emerald-500 transition-all`}
                      />
                    </div>
                    <div className={`space-y-2`}>
                      <label
                        className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                      >{`Interest Rate (%)`}</label>
                      <input
                        type={`number`}
                        step={`0.01`}
                        value={m.loanDetails.interestRate}
                        onChange={(e) => {
                          let t = e.target.value,
                            n = m.loanDetails.loanAmount,
                            r = m.loanDetails.tenureMonths,
                            i = m.loanDetails.emiAmount;
                          (Number(n) > 0 && Number(r) > 0 && (i = eU(n, t, r)),
                            h({
                              ...m,
                              loanDetails: {
                                ...m.loanDetails,
                                interestRate: t,
                                emiAmount: i,
                              },
                            }));
                        }}
                        placeholder={`8.5`}
                        className={`w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-emerald-500 transition-all`}
                      />
                    </div>
                  </div>
                  <div className={`space-y-2`}>
                    <label
                      className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                    >{`EMI Amount (₹)`}</label>
                    <input
                      type={`number`}
                      value={m.loanDetails.emiAmount}
                      onChange={(e) =>
                        h({
                          ...m,
                          loanDetails: {
                            ...m.loanDetails,
                            emiAmount: e.target.value,
                          },
                        })
                      }
                      placeholder={`Monthly Payment`}
                      className={`w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-emerald-500 transition-all`}
                    />
                  </div>
                  <div className={`space-y-2`}>
                    <label
                      className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                    >{`Processing Fees (₹)`}</label>
                    <input
                      type={`number`}
                      value={m.loanDetails.processingFees}
                      onChange={(e) =>
                        h({
                          ...m,
                          loanDetails: {
                            ...m.loanDetails,
                            processingFees: e.target.value,
                          },
                        })
                      }
                      placeholder={`Bank Charges`}
                      className={`w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-emerald-500 transition-all`}
                    />
                  </div>
                  <div className={`space-y-2`}>
                    <label
                      className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                    >{`Down Payment (₹)`}</label>
                    <input
                      type={`number`}
                      value={m.loanDetails.downPayment}
                      onChange={(e) => {
                        let t = e.target.value,
                          n = g.netPrice || 0,
                          r = m.loanDetails.loanAmount,
                          i = m.loanDetails.emiAmount;
                        if (n > 0 && Number(t) >= 0) {
                          r = Math.max(0, Math.round(n - Number(t))).toString();
                          let e = m.loanDetails.tenureMonths,
                            a = m.loanDetails.interestRate;
                          Number(r) > 0 && Number(e) > 0 && (i = eU(r, a, e));
                        }
                        h({
                          ...m,
                          loanDetails: {
                            ...m.loanDetails,
                            downPayment: t,
                            loanAmount: r,
                            emiAmount: i,
                          },
                        });
                      }}
                      placeholder={`Paid to Bank`}
                      className={`w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-emerald-500 transition-all`}
                    />
                  </div>
                  <div className={`space-y-2`}>
                    <label
                      className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                    >{`Loan Remarks`}</label>
                    <input
                      type={`text`}
                      value={m.loanDetails.remarks}
                      onChange={(e) =>
                        h({
                          ...m,
                          loanDetails: {
                            ...m.loanDetails,
                            remarks: e.target.value,
                          },
                        })
                      }
                      placeholder={`Any specific notes`}
                      className={`w-full px-6 py-4.5 bg-slate-50 border-2 border-transparent rounded-[1.5rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-emerald-500 transition-all`}
                    />
                  </div>
                </div>
              )}
              <div
                className={`space-y-4 p-6 bg-[#E07000]/5 rounded-[1.75rem] border border-[#E07000]/10 mt-8`}
              >
                <p
                  className={`text-[10px] font-black text-[#E07000] uppercase tracking-[0.2em] flex items-center gap-2 mb-4`}
                >
                  <Component_gd className={`w-3 h-3 fill-[#E07000]`} />
                  {` Expected Subsidies (Reference Only)`}
                </p>
                <div className={`grid grid-cols-1 md:grid-cols-2 gap-8`}>
                  <div className={`flex flex-col gap-2`}>
                    <span
                      className={`text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                    >{`Central Govt DBT`}</span>
                    <input
                      type={`number`}
                      placeholder={`0`}
                      value={m.centralSubsidy}
                      onChange={(e) =>
                        h({
                          ...m,
                          centralSubsidy: e.target.value,
                        })
                      }
                      className={`w-full bg-slate-50 border-2 border-transparent rounded-[1.5rem] px-6 py-4 text-left font-bold text-slate-900 outline-none focus:bg-white focus:border-[#E07000] transition-all`}
                    />
                  </div>
                  <div className={`flex flex-col gap-2`}>
                    <span
                      className={`text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                    >{`State (UPNEEDA)`}</span>
                    <input
                      type={`number`}
                      placeholder={`0`}
                      value={m.stateSubsidy}
                      onChange={(e) =>
                        h({
                          ...m,
                          stateSubsidy: e.target.value,
                        })
                      }
                      className={`w-full bg-slate-50 border-2 border-transparent rounded-[1.5rem] px-6 py-4 text-left font-bold text-slate-900 outline-none focus:bg-white focus:border-[#E07000] transition-all`}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={`space-y-8`}>
            <div
              className={`bg-white rounded-[2.5rem] shadow-2xl p-8 border-4 border-[#0050A0]/5 space-y-8 sticky top-6`}
            >
              <div className={`flex items-center gap-4`}>
                <div
                  className={`p-4 bg-[#0050A0] rounded-[1.5rem] shadow-lg shadow-[#0050A0]/20`}
                >
                  <Ac className={`w-6 h-6 text-white`} />
                </div>
                <div>
                  <h3
                    className={`font-black uppercase tracking-tighter text-2xl text-slate-900 leading-none`}
                  >{`Commercials`}</h3>
                  <p
                    className={`text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1`}
                  >{`Financial Analysis`}</p>
                </div>
              </div>
              <div className={`space-y-6`}>
                <div className={`space-y-2`}>
                  <label
                    className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                  >{`Base Amount (System Cost) *`}</label>
                  <div className={`relative group`}>
                    <div
                      className={`absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-900 font-black`}
                    >{`₹`}</div>
                    <input
                      type={`number`}
                      required={!0}
                      placeholder={`0.00`}
                      value={m.baseAmount}
                      onChange={(e) =>
                        h({
                          ...m,
                          baseAmount: e.target.value,
                        })
                      }
                      className={`w-full pl-20 pr-6 py-5 bg-slate-50 border-2 border-transparent rounded-[1.75rem] outline-none font-black text-2xl text-slate-900 focus:bg-white focus:border-[#0050A0] transition-all placeholder:text-slate-300`}
                    />
                  </div>
                </div>
                <div className={`grid grid-cols-2 gap-6`}>
                  <div className={`space-y-2`}>
                    <label
                      className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                    >{`Early Bird Disc`}</label>
                    <input
                      type={`number`}
                      placeholder={`0`}
                      value={m.earlyBirdDiscount}
                      onChange={(e) => {
                        if ((Number(e.target.value) || 0) > 1e4) {
                          Y.error(`Early bird discount cannot exceed ₹10,000`);
                          return;
                        }
                        h({
                          ...m,
                          earlyBirdDiscount: e.target.value,
                        });
                      }}
                      className={`w-full px-6 py-4 bg-slate-50 border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#0050A0] transition-all`}
                    />
                  </div>
                  <div className={`space-y-2`}>
                    <label
                      className={`block text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1`}
                    >{`Add. Discount`}</label>
                    <input
                      type={`number`}
                      placeholder={`0`}
                      value={m.additionalDiscount}
                      onChange={(e) => {
                        if ((Number(e.target.value) || 0) > 5e3) {
                          Y.error(`Additional discount cannot exceed ₹5,000`);
                          return;
                        }
                        h({
                          ...m,
                          additionalDiscount: e.target.value,
                        });
                      }}
                      className={`w-full px-6 py-4 bg-slate-50 border-2 border-transparent rounded-[1.25rem] outline-none font-bold text-slate-900 focus:bg-white focus:border-[#0050A0] transition-all`}
                    />
                  </div>
                </div>
                <div className={`flex items-center justify-between px-2`}>
                  <div className={`flex flex-col`}>
                    <span
                      className={`text-[10px] font-black text-slate-500 uppercase tracking-widest`}
                    >
                      {m.includeGST
                        ? `GST Added on Top (Exclusive)`
                        : `Included GST (Inclusive)`}
                    </span>
                    <span className={`text-[9px] font-bold text-slate-400`}>
                      {m.includeGST
                        ? `GST will be added on top (Exclusive)`
                        : `GST is already included in price (Inclusive)`}
                    </span>
                  </div>
                  <label
                    className={`relative inline-flex items-center cursor-pointer`}
                  >
                    <input
                      type={`checkbox`}
                      className={`sr-only peer`}
                      checked={m.includeGST}
                      onChange={(e) =>
                        h({
                          ...m,
                          includeGST: e.target.checked,
                        })
                      }
                    />
                    <div
                      className={`w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#E07000]`}
                    />
                  </label>
                </div>
                <div
                  className={`grid grid-cols-2 gap-6 p-6 rounded-[1.75rem] border animate-in zoom-in-95 duration-200 ${m.includeGST ? `bg-slate-50 border-slate-100` : `bg-emerald-50/20 border-emerald-100/40`}`}
                >
                  <div className={`space-y-2`}>
                    <label
                      className={`block text-[10px] font-black uppercase tracking-widest ml-1 ${m.includeGST ? `text-[#E07000]` : `text-emerald-600`}`}
                    >
                      {m.includeGST ? `GST (%) (Extra)` : `GST (%) (Included)`}
                    </label>
                    <input
                      type={`number`}
                      step={`0.1`}
                      value={m.gstPercentage}
                      onChange={(e) =>
                        h({
                          ...m,
                          gstPercentage: e.target.value,
                        })
                      }
                      className={`w-full px-4 py-3 bg-white border-2 rounded-xl outline-none font-black text-lg transition-all ${m.includeGST ? `border-[#E07000]/20 text-[#E07000] focus:border-[#E07000]` : `border-emerald-600/20 text-emerald-600 focus:border-emerald-600 bg-slate-50`}`}
                    />
                  </div>
                  <div className={`flex flex-col justify-center`}>
                    <p
                      className={`text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1`}
                    >
                      {m.includeGST
                        ? `GST Tax Amount (Extra)`
                        : `GST Tax Amount (Inward)`}
                    </p>
                    <p className={`font-black text-xl text-slate-900`}>
                      {`₹ `}
                      {g.gstAmount.toLocaleString(`en-IN`, {
                        maximumFractionDigits: 0,
                      })}
                    </p>
                  </div>
                </div>
                <div className={`py-6 border-y-2 border-slate-50`}>
                  <div className={`flex justify-between items-center`}>
                    <div className={`space-y-0.5`}>
                      <span
                        className={`text-[10px] font-black text-slate-400 uppercase tracking-widest`}
                      >
                        {m.includeGST
                          ? `Net Quotation Value`
                          : `Net Price (Inclusive of 8.9% GST)`}
                      </span>
                      <p className={`text-xs font-bold text-slate-500 italic`}>
                        {m.includeGST
                          ? `(Inclusive of all Taxes)`
                          : `(GST Included)`}
                      </p>
                    </div>
                    <span className={`font-black text-2xl text-[#0050A0]`}>
                      {`₹ `}
                      {g.netPrice.toLocaleString(`en-IN`, {
                        maximumFractionDigits: 0,
                      })}
                    </span>
                  </div>
                </div>
                <div className={`pt-8 mt-4`}>
                  <div
                    className={`bg-slate-950 p-8 rounded-[2rem] shadow-xl shadow-slate-200 group hover:scale-[1.02] transition-all duration-500 relative overflow-hidden`}
                  >
                    <div
                      className={`absolute top-0 right-0 w-32 h-32 bg-[#0050A0]/20 rounded-full blur-3xl -mr-16 -mt-16`}
                    />
                    <div className={`relative z-10`}>
                      <p
                        className={`text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2`}
                      >{`Final Effective Price`}</p>
                      <p
                        className={`text-5xl font-black tracking-tighter text-white`}
                      >
                        {`₹ `}
                        {g.netEffectivePrice.toLocaleString(`en-IN`, {
                          maximumFractionDigits: 0,
                        })}
                      </p>
                      <p
                        className={`text-[9px] font-bold text-[#E07000] uppercase tracking-widest mt-4 flex items-center gap-2`}
                      >
                        <Jc className={`w-3 h-3`} />
                        {` Guaranteed Solar Savings`}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <button
                type={`submit`}
                disabled={u}
                className={`w-full py-6 bg-[#0050A0] text-white rounded-[2rem] font-black uppercase tracking-widest shadow-2xl shadow-[#0050A0]/40 hover:bg-[#003B78] hover:translate-y-[-2px] transition-all flex items-center justify-center gap-3 mt-8 active:scale-95 disabled:opacity-50 disabled:pointer-events-none`}
              >
                {u ? (
                  <Hl className={`w-6 h-6 animate-spin`} />
                ) : (
                  <J.Fragment>
                    <Component_bu className={`w-5 h-5`} />
                    {t ? `Update Proposal` : `Launch Proposal`}
                  </J.Fragment>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    )
  );
};
export default QuotationForm;
