import { API_BASE } from "./backend.js";
import {
  useParams,
  useNavigate,
  useLocation,
  useAuth,
  React,
  lQ,
  mX,
  u$,
  Qs,
  axios,
  J,
  Hl,
  Wc,
  gc as Component_gc,
  vl as Component_vl,
  Jl,
  uu as Component_uu,
  Xl,
  gd as Component_gd,
} from "./shared.jsx";
const InvoiceView = () => {
  let { id: e } = useParams(),
    t = useNavigate(),
    n = useLocation(),
    { user: r } = useAuth(),
    [i, a] = React.useState(null),
    [o, s] = React.useState(!0),
    [c, l] = React.useState(!1),
    [u, d] = React.useState(``),
    [f, p] = React.useState(``),
    [m, h] = React.useState(``),
    g = React.useRef(),
    _ = (e) => {
      let t = [
          ``,
          `One`,
          `Two`,
          `Three`,
          `Four`,
          `Five`,
          `Six`,
          `Seven`,
          `Eight`,
          `Nine`,
          `Ten`,
          `Eleven`,
          `Twelve`,
          `Thirteen`,
          `Fourteen`,
          `Fifteen`,
          `Sixteen`,
          `Seventeen`,
          `Eighteen`,
          `Nineteen`,
        ],
        n = [
          ``,
          ``,
          `Twenty`,
          `Thirty`,
          `Forty`,
          `Fifty`,
          `Sixty`,
          `Seventy`,
          `Eighty`,
          `Ninety`,
        ],
        r = (e) =>
          e < 20
            ? t[e]
            : e < 100
              ? n[Math.floor(e / 10)] + (e % 10 == 0 ? `` : ` ` + t[e % 10])
              : e < 1e3
                ? t[Math.floor(e / 100)] +
                  ` Hundred` +
                  (e % 100 == 0 ? `` : ` and ` + r(e % 100))
                : e < 1e5
                  ? r(Math.floor(e / 1e3)) +
                    ` Thousand` +
                    (e % 1e3 == 0 ? `` : ` ` + r(e % 1e3))
                  : e < 1e7
                    ? r(Math.floor(e / 1e5)) +
                      ` Lakh` +
                      (e % 1e5 == 0 ? `` : ` ` + r(e % 1e5))
                    : r(Math.floor(e / 1e7)) +
                      ` Crore` +
                      (e % 1e7 == 0 ? `` : ` ` + r(e % 1e7));
      return e === 0 ? `Zero` : r(e);
    },
    y = async () => {
      if (g.current) {
        l(!0);
        try {
          let e = g.current,
            r = await (0, lQ.default)(e, {
              scale: 3,
              useCORS: !0,
              backgroundColor: `#ffffff`,
            }),
            a = r.toDataURL(`image/png`, 1),
            o = new mX(`p`, `mm`, `a4`),
            s = o.internal.pageSize.getWidth(),
            c = (r.height * s) / r.width;
          (o.addImage(a, `PNG`, 0, 0, s, c),
            o.save(`Tax-Invoice-${u$(i?.invoiceNo) || `Document`}.pdf`),
            new URLSearchParams(n.search).get(`download`) === `true` &&
              setTimeout(() => t(-1), 1500));
        } catch (e) {
          console.error(e);
        } finally {
          l(!1);
        }
      }
    };
  if (
    (React.useEffect(() => {
      ((async () => {
        try {
          let e = await (await fetch(Qs)).blob(),
            t = new FileReader();
          ((t.onloadend = () => d(t.result)), t.readAsDataURL(e));
        } catch (e) {
          console.error(e);
        }
      })(),
        (async () => {
          try {
            let t = {
                headers: {
                  Authorization: `Bearer ${r.token}`,
                },
              },
              [n, i, o] = await Promise.all([
                axios.get(`${API_BASE}/invoices`, t),
                axios.get(`${API_BASE}/payments`, t),
                axios.get(`${API_BASE}/quotations`, t),
              ]),
              s = n.data.find((t) => t._id === e);
            if (s) {
              let e = i.data
                .filter((e) => e.leadId?._id === s.lead?._id)
                .reduce((e, t) => e + t.amount, 0);
              ((s.isFullyPaid = Math.max(0, s.totalAmount - e) <= 0 && e > 0),
                (s.computedStatus = s.isFullyPaid
                  ? `Paid`
                  : e > 0
                    ? `Partially Paid`
                    : `Unpaid`));
              let t = o.data.find(
                (e) => (e.lead?._id || e.lead) === (s.lead?._id || s.lead),
              );
              t && t.billingName && (s.billingName = t.billingName);
            }
            a(s);
          } catch (e) {
            console.error(e);
          } finally {
            s(!1);
          }
        })());
    }, [e, r.token]),
    React.useEffect(() => {
      !o &&
        i &&
        new URLSearchParams(n.search).get(`download`) === `true` &&
        setTimeout(y, 1e3);
    }, [o, i, n.search]),
    o)
  )
    return (
      <div
        className={`flex flex-col items-center justify-center h-screen gap-4`}
      >
        <Hl className={`w-10 h-10 text-[#0050A0] animate-spin`} />
        <p
          className={`text-xs font-black text-slate-400 uppercase tracking-widest`}
        >{`Generating Tax Invoice...`}</p>
      </div>
    );
  if (!i)
    return (
      <div
        className={`text-center py-20 font-bold text-slate-400`}
      >{`Invoice not found`}</div>
    );
  if (!i.isFullyPaid)
    return (
      <div
        className={`flex flex-col items-center justify-center h-screen bg-slate-50 gap-4 p-6 font-sans`}
      >
        <div
          className={`w-16 h-16 rounded-[1.5rem] bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 shadow-sm mb-2`}
        >
          <Wc className={`w-8 h-8`} />
        </div>
        <h2
          className={`text-xl font-black text-slate-800 uppercase tracking-tight`}
        >{`Access Restricted`}</h2>
        <p
          className={`text-xs font-black text-slate-500 max-w-sm text-center uppercase tracking-widest leading-relaxed`}
        >{`This invoice has not been fully paid yet. GST and Non-GST bills can only be generated and viewed after receiving full payment.`}</p>
        <button
          onClick={() => t(`/dashboard/invoices`)}
          className={`mt-4 px-6 py-3 bg-[#0050A0] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-[#0050A0]/20 hover:bg-[#003B78] transition-all active:scale-95`}
        >{`Return to Ledger`}</button>
      </div>
    );
  let b = new URLSearchParams(n.search).get(`gst`) !== `false`,
    x = i.baseAmount || 0;
  i.gstAmount;
  let S = b ? i.totalAmount || 0 : x,
    C = S / 1.089,
    w = C * 0.7,
    T = C * 0.3,
    E = w * 0.025,
    D = w * 0.025,
    O = w + E + D,
    k = T * 0.09,
    A = T * 0.09,
    j = T + k + A,
    M = {
      container: {
        width: `794px`,
        minHeight: `1123px`,
        paddingBottom: `80px`,
        backgroundColor: `#ffffff`,
        fontFamily: `'Plus Jakarta Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif`,
        color: `#1e293b`,
        textAlign: `left`,
        position: `relative`,
      },
      header: {
        backgroundColor: `#ffffff`,
        padding: `30px 40px 15px 40px`,
        color: `#111111`,
        display: `flex`,
        justifyContent: `space-between`,
        alignItems: `flex-start`,
        borderBottom: `2px solid #cbd5e1`,
      },
      logoBox: {
        display: `inline-block`,
      },
      invoiceBadge: {
        border: `1px solid #cbd5e1`,
        borderRadius: `8px`,
        padding: `10px 20px`,
        textAlign: `center`,
        backgroundColor: `#f8fafc`,
      },
      bar: {
        backgroundColor: `#f1f5f9`,
        padding: `15px 40px`,
        borderBottom: `2px solid #0050A0`,
        display: `flex`,
        justifyContent: `space-between`,
        fontSize: `12.5px`,
        fontWeight: `800`,
        color: `#111111`,
      },
      customerSection: {
        padding: `30px 40px`,
        borderBottom: `1px solid #cbd5e1`,
      },
      sectionTitle: {
        fontSize: `12.5px`,
        fontWeight: `900`,
        color: `#0050A0`,
        borderBottom: `2px solid #e2e8f0`,
        paddingBottom: `8px`,
        marginBottom: `20px`,
        textTransform: `uppercase`,
        letterSpacing: `0.05em`,
      },
      table: {
        width: `100%`,
        borderCollapse: `collapse`,
      },
      th: {
        backgroundColor: `#0050A0`,
        color: `#ffffff`,
        padding: `12px 15px`,
        textAlign: `left`,
        fontSize: `11.5px`,
        fontWeight: `900`,
        textTransform: `uppercase`,
      },
      td: {
        padding: `15px`,
        borderBottom: `1px solid #cbd5e1`,
        fontSize: `12.5px`,
        fontWeight: `700`,
        color: `#111111`,
      },
      summarySection: {
        padding: `30px 40px`,
        display: `flex`,
        justifyContent: `space-between`,
        alignItems: `flex-start`,
      },
      totalBox: {
        width: `320px`,
        backgroundColor: `#f8fafc`,
        padding: `20px`,
        borderRadius: `16px`,
        border: `1px solid #e2e8f0`,
      },
      footer: {
        position: `absolute`,
        bottom: `0`,
        left: `0`,
        right: `0`,
        backgroundColor: `#0050A0`,
        padding: `12px 40px`,
        color: `#ffffff`,
        textAlign: `center`,
        fontSize: `9px`,
        fontWeight: `600`,
        opacity: 0.9,
      },
    };
  return (
    <div className={`bg-slate-100 min-h-screen py-10 print:p-0 print:bg-white`}>
      <div
        className={`flex items-center justify-between max-w-[850px] mx-auto mb-8 px-4 print:hidden`}
      >
        <button
          onClick={() => t(`/dashboard/invoices`)}
          className={`p-3 bg-white border border-slate-200 rounded-2xl shadow-sm hover:bg-slate-50 transition-all text-slate-500`}
        >
          {<Component_gc className={`w-6 h-6`} />}
        </button>
        <div className={`flex items-center gap-3`}>
          <button
            disabled={c}
            onClick={y}
            className={`flex items-center gap-2 px-8 py-4 bg-[#0050A0] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-[#0050A0]/30 hover:bg-[#003B78] transition-all`}
          >
            {c ? (
              <Hl className={`w-4 h-4 animate-spin`} />
            ) : (
              <Component_vl className={`w-4 h-4`} />
            )}
            {c ? `Downloading...` : `Download PDF`}
          </button>
          <button
            onClick={() => window.print()}
            className={`px-6 py-4 bg-white border border-slate-200 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all`}
          >{`Print`}</button>
        </div>
      </div>
      <div
        className={`w-full overflow-x-auto pb-6`}
        style={{
          display: `flex`,
          justifyContent: `center`,
        }}
      >
        <div
          style={{
            minWidth: `794px`,
            display: `flex`,
            justifyContent: `center`,
          }}
        >
          <div
            ref={g}
            style={M.container}
            className={`shadow-2xl print:shadow-none`}
          >
            <div style={M.header}>
              <div
                style={{
                  display: `flex`,
                  alignItems: `center`,
                  gap: `25px`,
                }}
              >
                <div style={M.logoBox}>
                  {u && (
                    <img
                      src={u}
                      alt={`Logo`}
                      style={{
                        height: `55px`,
                      }}
                    />
                  )}
                </div>
                <div
                  style={{
                    maxWidth: `400px`,
                  }}
                >
                  <h1
                    style={{
                      fontSize: `22px`,
                      fontWeight: `900`,
                      margin: `0`,
                      letterSpacing: `-0.02em`,
                      color: `#1B3A6B`,
                    }}
                  >{`ADVERTRONE SOLAR SOLUTIONS`}</h1>
                  <p
                    style={{
                      fontSize: `11px`,
                      marginTop: `6px`,
                      color: `#1e293b`,
                      lineHeight: `1.5`,
                      fontWeight: `750`,
                    }}
                  >
                    {`Shop No. 9, Ananta Complex, Ananta Complex Road, Kiyampur Mod, Aligarh, Uttar Pradesh – 202001`}
                    <br />
                    {`Mob: 9927452635 | Email: advertronesolarsolutions@gmail.com`}
                  </p>
                </div>
              </div>
              <div style={M.invoiceBadge}>
                <h2
                  style={{
                    fontSize: `14px`,
                    fontWeight: `900`,
                    margin: `0`,
                    letterSpacing: `0.1em`,
                    color: `#0050A0`,
                  }}
                >{`TAX INVOICE`}</h2>
                <p
                  style={{
                    fontSize: `9px`,
                    margin: `4px 0 0 0`,
                    color: `#475569`,
                    fontWeight: `bold`,
                  }}
                >{`Official Bill`}</p>
              </div>
            </div>
            <div style={M.bar}>
              <div
                style={{
                  display: `flex`,
                  gap: `5px`,
                }}
              >
                {`INVOICE NO: `}
                <span
                  style={{
                    color: `#0050A0`,
                  }}
                >
                  {u$(i.invoiceNo)}
                </span>
              </div>
              <div
                style={{
                  display: `flex`,
                  gap: `5px`,
                }}
              >
                {`BILL DATE: `}
                <span
                  style={{
                    color: `#0050A0`,
                  }}
                >
                  {new Date(i.date).toLocaleDateString(`en-GB`)}
                </span>
              </div>
              <div
                style={{
                  display: `flex`,
                  gap: `5px`,
                }}
              >
                {`STATUS: `}
                <span
                  style={{
                    backgroundColor: `#dcfce7`,
                    color: `#166534`,
                    padding: `2px 8px`,
                    borderRadius: `4px`,
                  }}
                >
                  {i.computedStatus?.toUpperCase()}
                </span>
              </div>
            </div>
            <div style={M.customerSection}>
              <div
                style={{
                  display: `grid`,
                  gridTemplateColumns: `1fr 1fr`,
                  gap: `20px`,
                }}
              >
                <div
                  style={{
                    background: `#f8fafc`,
                    padding: `14px 18px`,
                    borderRadius: `16px`,
                    border: `1px solid #cbd5e1`,
                  }}
                >
                  <h3
                    style={{
                      fontSize: `11px`,
                      fontWeight: `900`,
                      color: `#E07000`,
                      textTransform: `uppercase`,
                      letterSpacing: `1px`,
                      marginBottom: `8px`,
                    }}
                  >{`Billed To (Client)`}</h3>
                  <div
                    style={{
                      fontSize: `14px`,
                      fontWeight: `800`,
                      color: `#1e293b`,
                      marginBottom: `6px`,
                    }}
                  >
                    {(
                      i.billingName ||
                      i.lead?.name ||
                      `Valued Customer`
                    ).toUpperCase()}
                  </div>
                  {i.lead?.email && (
                    <div
                      style={{
                        fontSize: `11px`,
                        color: `#64748b`,
                        display: `flex`,
                        alignItems: `center`,
                        gap: `6px`,
                        marginBottom: `4px`,
                      }}
                    >
                      <Jl size={11} className={`text-[#0050A0]`} />
                      {` `}
                      {i.lead.email}
                    </div>
                  )}
                  {i.lead?.phone && (
                    <div
                      style={{
                        fontSize: `11px`,
                        color: `#64748b`,
                        display: `flex`,
                        alignItems: `center`,
                        gap: `6px`,
                        marginBottom: `4px`,
                      }}
                    >
                      <Component_uu size={11} className={`text-[#0050A0]`} />
                      {` `}
                      {i.lead.phone}
                    </div>
                  )}
                  {i.lead?.address && (
                    <div
                      style={{
                        fontSize: `10px`,
                        color: `#64748b`,
                        display: `flex`,
                        alignItems: `flex-start`,
                        gap: `6px`,
                        marginBottom: `4px`,
                        lineHeight: `1.4`,
                      }}
                    >
                      <Xl
                        size={11}
                        style={{
                          marginTop: `2px`,
                          flexShrink: 0,
                        }}
                        className={`text-[#0050A0]`}
                      />
                      <span>{i.lead.address.toUpperCase()}</span>
                    </div>
                  )}
                  <div
                    style={{
                      fontSize: `11px`,
                      color: `#1e293b`,
                      fontWeight: `bold`,
                      display: `flex`,
                      alignItems: `center`,
                      gap: `6px`,
                      borderTop: `1px dashed #cbd5e1`,
                      paddingTop: `6px`,
                      marginTop: `6px`,
                    }}
                  >
                    <Component_gd size={11} className={`text-[#E07000]`} />
                    <span>
                      {`Consumer No: `}
                      {i.lead?.consumerNumber || `N/A`}
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    background: `#f8fafc`,
                    padding: `14px 18px`,
                    borderRadius: `16px`,
                    border: `1px solid #cbd5e1`,
                  }}
                >
                  <h3
                    style={{
                      fontSize: `11px`,
                      fontWeight: `900`,
                      color: `#0050A0`,
                      textTransform: `uppercase`,
                      letterSpacing: `1px`,
                      marginBottom: `8px`,
                    }}
                  >{`Billed By`}</h3>
                  <div
                    style={{
                      fontSize: `14px`,
                      fontWeight: `800`,
                      color: `#1e293b`,
                      marginBottom: `6px`,
                    }}
                  >{`ADVERTRONE SOLAR SOLUTIONS`}</div>
                  <div
                    style={{
                      fontSize: `11px`,
                      color: `#64748b`,
                      display: `flex`,
                      alignItems: `flex-start`,
                      gap: `6px`,
                      lineHeight: `1.4`,
                    }}
                  >
                    <Xl
                      size={11}
                      style={{
                        marginTop: `2px`,
                        flexShrink: 0,
                      }}
                      className={`text-[#E07000]`}
                    />
                    <span>{`Shop No. 9, Ananta Complex, Ananta Complex Road, Kiyampur Mod, Aligarh, Uttar Pradesh – 202001`}</span>
                  </div>
                  <div
                    style={{
                      fontSize: `11px`,
                      color: `#64748b`,
                      marginTop: `4px`,
                      fontWeight: `700`,
                    }}
                  >{`GSTIN: 09DTQPB6720Q1ZY`}</div>
                </div>
              </div>
            </div>
            <div
              style={{
                padding: `0 40px`,
              }}
            >
              <table style={M.table}>
                <thead>
                  <tr style={M.th}>
                    <th
                      style={{
                        ...M.th,
                        borderTopLeftRadius: `4px`,
                        textAlign: `left`,
                      }}
                    >{`SL`}</th>
                    <th
                      style={{
                        ...M.th,
                        textAlign: `left`,
                      }}
                    >{`Description`}</th>
                    <th
                      style={{
                        ...M.th,
                        textAlign: `right`,
                      }}
                    >{`Base (₹)`}</th>
                    {b && (
                      <th
                        style={{
                          ...M.th,
                          textAlign: `right`,
                        }}
                      >{`CGST (₹)`}</th>
                    )}
                    {b && (
                      <th
                        style={{
                          ...M.th,
                          textAlign: `right`,
                        }}
                      >{`SGST (₹)`}</th>
                    )}
                    <th
                      style={{
                        ...M.th,
                        textAlign: `right`,
                        borderTopRightRadius: `4px`,
                      }}
                    >{`Total (₹)`}</th>
                  </tr>
                </thead>
                <tbody>
                  {b ? (
                    <J.Fragment>
                      <tr
                        style={{
                          borderBottom: `1px solid #cbd5e1`,
                        }}
                      >
                        <td
                          style={{
                            ...M.td,
                            textAlign: `left`,
                            width: `30px`,
                          }}
                        >{`1`}</td>
                        <td style={M.td}>
                          <strong>
                            {`Supply of `}
                            {i.systemSize}
                            {` Grid Connected Rooftop Solar PV System`}
                          </strong>
                          <div
                            style={{
                              fontSize: `11px`,
                              color: `#333333`,
                              marginTop: `2px`,
                            }}
                          >{`70% Value of composite supply (Goods portion)`}</div>
                        </td>
                        <td
                          style={{
                            ...M.td,
                            textAlign: `right`,
                          }}
                        >
                          {w.toLocaleString(`en-IN`, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </td>
                        <td
                          style={{
                            ...M.td,
                            textAlign: `right`,
                          }}
                        >
                          <div>
                            {E.toLocaleString(`en-IN`, {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </div>
                          <div
                            style={{
                              fontSize: `10px`,
                              color: `#333333`,
                            }}
                          >{`2.5%`}</div>
                        </td>
                        <td
                          style={{
                            ...M.td,
                            textAlign: `right`,
                          }}
                        >
                          <div>
                            {D.toLocaleString(`en-IN`, {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </div>
                          <div
                            style={{
                              fontSize: `10px`,
                              color: `#333333`,
                            }}
                          >{`2.5%`}</div>
                        </td>
                        <td
                          style={{
                            ...M.td,
                            textAlign: `right`,
                            color: `#0050A0`,
                            fontWeight: `bold`,
                          }}
                        >
                          {O.toLocaleString(`en-IN`, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </td>
                      </tr>
                      <tr
                        style={{
                          borderBottom: `1px solid #cbd5e1`,
                        }}
                      >
                        <td
                          style={{
                            ...M.td,
                            textAlign: `left`,
                            width: `30px`,
                          }}
                        >{`2`}</td>
                        <td style={M.td}>
                          <strong>
                            {`Design, Engineering, I&C with Testing of `}
                            {i.systemSize}
                            {` Solar PV System`}
                          </strong>
                          <div
                            style={{
                              fontSize: `11px`,
                              color: `#333333`,
                              marginTop: `2px`,
                            }}
                          >{`30% Value of composite supply (Services portion)`}</div>
                        </td>
                        <td
                          style={{
                            ...M.td,
                            textAlign: `right`,
                          }}
                        >
                          {T.toLocaleString(`en-IN`, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </td>
                        <td
                          style={{
                            ...M.td,
                            textAlign: `right`,
                          }}
                        >
                          <div>
                            {k.toLocaleString(`en-IN`, {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </div>
                          <div
                            style={{
                              fontSize: `10px`,
                              color: `#333333`,
                            }}
                          >{`9.0%`}</div>
                        </td>
                        <td
                          style={{
                            ...M.td,
                            textAlign: `right`,
                          }}
                        >
                          <div>
                            {A.toLocaleString(`en-IN`, {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </div>
                          <div
                            style={{
                              fontSize: `10px`,
                              color: `#333333`,
                            }}
                          >{`9.0%`}</div>
                        </td>
                        <td
                          style={{
                            ...M.td,
                            textAlign: `right`,
                            color: `#0050A0`,
                            fontWeight: `bold`,
                          }}
                        >
                          {j.toLocaleString(`en-IN`, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </td>
                      </tr>
                    </J.Fragment>
                  ) : (
                    <tr>
                      <td
                        style={{
                          ...M.td,
                          textAlign: `left`,
                          width: `30px`,
                        }}
                      >{`1`}</td>
                      <td style={M.td}>
                        {`DESIGN, SUPPLY & INSTALLATION OF SOLAR PV SYSTEM (`}
                        {i.systemSize}
                        {`)`}
                      </td>
                      <td
                        style={{
                          ...M.td,
                          textAlign: `right`,
                        }}
                      >
                        {x.toLocaleString(`en-IN`, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </td>
                      <td
                        colSpan={2}
                        style={{
                          ...M.td,
                          textAlign: `right`,
                          color: `#0050A0`,
                          fontWeight: `bold`,
                        }}
                      >
                        {x.toLocaleString(`en-IN`, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div style={M.summarySection}>
              <div
                style={{
                  width: `380px`,
                }}
              >
                <p
                  style={{
                    fontSize: `11px`,
                    fontWeight: `900`,
                    color: `#1e293b`,
                    textTransform: `uppercase`,
                    marginBottom: `10px`,
                  }}
                >{`Amount in Words`}</p>
                <p
                  style={{
                    fontSize: `12.5px`,
                    fontWeight: `700`,
                    color: `#0050A0`,
                    fontStyle: `italic`,
                    lineHeight: `1.4`,
                  }}
                >
                  {`Rupees `}
                  {_(S)}
                  {` Only`}
                </p>
                <div
                  style={{
                    marginTop: `20px`,
                    display: `flex`,
                    gap: `15px`,
                  }}
                >
                  <div
                    style={{
                      flex: `1`,
                      padding: `15px`,
                      backgroundColor: `#f0f9ff`,
                      borderRadius: `12px`,
                      border: `1px solid #bae6fd`,
                    }}
                  >
                    <p
                      style={{
                        fontSize: `10.5px`,
                        fontWeight: `900`,
                        color: `#0c4a10`,
                        marginBottom: `6px`,
                        textTransform: `uppercase`,
                        letterSpacing: `0.05em`,
                      }}
                    >{`Bank Remittance`}</p>
                    <table
                      style={{
                        fontSize: `10px`,
                        fontWeight: `800`,
                        color: `#0050A0`,
                        lineHeight: `1.5`,
                        borderCollapse: `collapse`,
                        width: `100%`,
                      }}
                    >
                      <tbody>
                        <tr>
                          <td
                            style={{
                              paddingRight: `8px`,
                              opacity: 0.8,
                            }}
                          >{`Account Name:`}</td>
                          <td>{`ADVERTRONE SOLAR SOLUTIONS`}</td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              paddingRight: `8px`,
                              opacity: 0.8,
                            }}
                          >{`Bank Name:`}</td>
                          <td>{`INDIAN OVERSEAS BANK, ALIGARH`}</td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              paddingRight: `8px`,
                              opacity: 0.8,
                            }}
                          >{`Account No:`}</td>
                          <td>{`056402000002422`}</td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              paddingRight: `8px`,
                              opacity: 0.8,
                            }}
                          >{`IFSC Code:`}</td>
                          <td>{`IOBA0000564`}</td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              paddingRight: `8px`,
                              opacity: 0.8,
                            }}
                          >{`GSTIN:`}</td>
                          <td>{`09DTQPB6720Q1ZY`}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div style={M.totalBox}>
                {b && (
                  <J.Fragment>
                    <div
                      style={{
                        display: `flex`,
                        justifyContent: `space-between`,
                        marginBottom: `8px`,
                        fontSize: `12.5px`,
                        fontWeight: `700`,
                      }}
                    >
                      <span
                        style={{
                          color: `#1e293b`,
                        }}
                      >{`Sub Total`}</span>
                      <span>
                        {`₹`}
                        {C.toLocaleString(`en-IN`, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    </div>
                    <div
                      style={{
                        display: `flex`,
                        justifyContent: `space-between`,
                        marginBottom: `15px`,
                        fontSize: `12.5px`,
                        fontWeight: `700`,
                      }}
                    >
                      <span
                        style={{
                          color: `#1e293b`,
                        }}
                      >{`Total GST`}</span>
                      <span>
                        {`₹`}
                        {(E + D + k + A).toLocaleString(`en-IN`, {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </span>
                    </div>
                  </J.Fragment>
                )}
                <div
                  style={{
                    display: `flex`,
                    justifyContent: `space-between`,
                    paddingTop: b ? `15px` : `0`,
                    borderTop: b ? `2px solid #cbd5e1` : `none`,
                    fontSize: `16px`,
                    fontWeight: `900`,
                    color: `#0050A0`,
                  }}
                >
                  <span>
                    {`Grand Total `}
                    {b && i.isGstInclusive && `(Inclusive of GST)`}
                  </span>
                  <span>
                    {`₹`}
                    {S.toLocaleString(`en-IN`, {
                      minimumFractionDigits: 2,
                    })}
                  </span>
                </div>
              </div>
            </div>
            <div
              style={{
                padding: `60px 40px 100px 40px`,
                display: `flex`,
                justifyContent: `flex-end`,
                alignItems: `flex-end`,
              }}
            >
              <div
                style={{
                  textAlign: `right`,
                  position: `relative`,
                }}
              >
                <p
                  style={{
                    fontSize: `11px`,
                    fontWeight: `900`,
                    color: `#1B3A6B`,
                    marginBottom: `5px`,
                  }}
                >{`For ADVERTRONE SOLAR SOLUTIONS`}</p>
                <div
                  style={{
                    height: `110px`,
                    margin: `5px 0`,
                    position: `relative`,
                  }}
                />
                <div
                  style={{
                    borderTop: `1px solid #cbd5e1`,
                    width: `200px`,
                    marginLeft: `auto`,
                  }}
                />
                <p
                  style={{
                    fontSize: `11.5px`,
                    color: `#1e293b`,
                    marginTop: `8px`,
                    fontWeight: `800`,
                  }}
                >{`Authorized Signatory`}</p>
              </div>
            </div>
            <div style={M.footer}>
              <p
                style={{
                  margin: `4px 0 0 0`,
                  opacity: 0.9,
                  fontSize: `10.5px`,
                }}
              >{`This is a computer-generated tax invoice. | GSTIN: 09DTQPB6720Q1ZY`}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default InvoiceView;
