import { API_BASE } from "./backend.js";
import {
  useParams,
  useNavigate,
  useLocation,
  useAuth,
  React,
  e$,
  YQ,
  HQ,
  ZQ,
  $Q,
  s$,
  Qs,
  o$,
  uQ,
  dQ,
  fQ,
  pQ,
  mQ,
  hQ,
  axios,
  mX,
  lQ,
  DQ,
  kQ,
  OQ,
  a$,
  J,
  Hl,
  md as Component_md,
  EQ,
  yQ,
  _Q,
  wQ,
  TQ,
  bQ,
  CQ,
  gc as Component_gc,
  vl as Component_vl,
  r$ as Component_r$,
  vQ,
  i$ as Component_i$,
  gQ,
  SQ,
  xQ,
} from "./shared.jsx";
const QuotationView = () => {
  let { id: e } = useParams(),
    t = useNavigate(),
    n = useLocation(),
    { user: r } = useAuth(),
    [i, a] = React.useState(null),
    [o, s] = React.useState(!0),
    [c, l] = React.useState(!1),
    [u, d] = React.useState(``),
    [f, p] = React.useState(``),
    [m, h] = React.useState({}),
    [g, _] = React.useState({}),
    [y, b] = React.useState(``),
    [x, S] = React.useState({
      badges: [],
      tab: ``,
    }),
    [C, w] = React.useState(!1),
    T = React.useRef([]),
    E = React.useRef(!1);
  React.useEffect(() => {
    ((async () => {
      try {
        let [, e, t, n] = await Promise.all([
          e$(),
          YQ(),
          Promise.all(HQ.map(ZQ)),
          $Q(),
        ]);
        (b(e),
          S({
            badges: t,
            tab: n,
          }));
        let r = await s$(Qs);
        (d(await o$(r, 1)), p(await o$(r, 0.07)));
        let [i, a, o, s, c, l] = await Promise.all([
          s$(uQ),
          s$(dQ),
          s$(fQ),
          s$(pQ),
          s$(mQ),
          s$(hQ),
        ]);
        h({
          roof: i,
          install: a,
          array: o,
        });
        let [u, f, m] = await Promise.all(
          [s, c, l].map((e) => o$(e, 1).catch(() => e)),
        );
        _({
          upneda: u,
          mnre: f,
          msme: m,
        });
      } catch (e) {
        console.error(e);
      } finally {
        w(!0);
      }
    })(),
      (async () => {
        try {
          let t = {
              headers: {
                Authorization: `Bearer ${r.token}`,
              },
            },
            { data: n } = await axios.get(`${API_BASE}/quotations/${e}`, t);
          a(n);
        } catch (e) {
          console.error(e);
        } finally {
          s(!1);
        }
      })());
  }, [e, r.token]);
  let D = async () => {
    if (!i || E.current) return;
    ((E.current = !0), l(!0));
    let e = document.createElement(`style`);
    ((e.textContent = `img { display: inline-block; }`),
      document.head.appendChild(e));
    try {
      (document.fonts?.ready && (await document.fonts.ready),
        await new Promise((e) => setTimeout(e, 50)));
      let e = new mX({
          orientation: `p`,
          unit: `mm`,
          format: `a4`,
          compress: !0,
        }),
        r = e.internal.pageSize.getWidth(),
        a = e.internal.pageSize.getHeight(),
        o = T.current.length,
        s = 0;
      for (let t = 0; t < o; t++) {
        let n = T.current[t];
        if (!n) continue;
        let i = await (0, lQ.default)(n, {
            scale: DQ,
            useCORS: !0,
            backgroundColor: `#ffffff`,
            logging: !1,
          }),
          o = i.toDataURL(`image/png`),
          c = o.length <= kQ,
          l = c ? o : i.toDataURL(`image/jpeg`, OQ);
        (s > 0 && e.addPage(),
          (s += 1),
          e.addImage(l, c ? `PNG` : `JPEG`, 0, 0, r, a, void 0, `FAST`),
          (i.width = 0),
          (i.height = 0),
          await new Promise((e) => setTimeout(e, 0)));
      }
      (e.save(`Proposal-${a$(i.quotationNo)}.pdf`),
        new URLSearchParams(n.search).get(`download`) === `true` &&
          setTimeout(() => t(-1), 1e3));
    } catch (e) {
      (console.error(e), alert(`Download Failed: ` + e.message));
    } finally {
      (e.remove(), (E.current = !1), l(!1));
    }
  };
  if (
    (React.useEffect(() => {
      if (
        !o &&
        i &&
        C &&
        new URLSearchParams(n.search).get(`download`) === `true`
      ) {
        let e = setTimeout(D, 300);
        return () => clearTimeout(e);
      }
    }, [o, i, C, n.search]),
    o)
  )
    return (
      <div
        className={`flex flex-col items-center justify-center h-screen gap-4`}
      >
        <Hl className={`w-12 h-12 text-[#E39A24] animate-spin`} />
        <p
          className={`text-slate-400 font-bold uppercase tracking-widest text-xs`}
        >{`Generating Proposal...`}</p>
      </div>
    );
  if (!i)
    return (
      <div
        className={`flex flex-col items-center justify-center h-screen gap-6 text-center`}
      >
        <Component_md size={40} className={`text-slate-300`} />
        <h2
          className={`text-slate-400 uppercase tracking-widest`}
        >{`Proposal Not Found`}</h2>
      </div>
    );
  let O = Number(i.netPrice) || 0,
    k =
      i.netEffectivePrice != null && i.netEffectivePrice !== ``
        ? Number(i.netEffectivePrice)
        : Math.max(
            0,
            O - (Number(i.centralSubsidy) || 0) - (Number(i.stateSubsidy) || 0),
          ),
    A = i.lead || {},
    j = (e) =>
      typeof e == `string` || typeof e == `number` ? String(e).trim() : ``,
    M = (e) => j(e) || `—`,
    N = O / 1.089,
    P = N * 0.7,
    F = N * 0.3,
    I = P * 0.025,
    ee = P * 0.025,
    te = P + I + ee,
    L = F * 0.09,
    R = F * 0.09,
    z = F + L + R,
    ne = (e) =>
      Number(e || 0).toLocaleString(`en-IN`, {
        maximumFractionDigits: 2,
        minimumFractionDigits: 2,
      }),
    re = a$(i.quotationNo),
    B = Number(i.centralSubsidy) || 0,
    ie = Number(i.stateSubsidy) || 0,
    ae = i.quotationDate || i.createdAt,
    oe =
      ae && !isNaN(new Date(ae))
        ? new Date(ae).toLocaleDateString(`en-IN`, {
            day: `2-digit`,
            month: `short`,
            year: `numeric`,
          })
        : ``,
    V = {
      name: j(i.billingName || A.name) || `Customer`,
      address:
        j(i.billingAddress || A.address) ||
        [j(A.city), j(A.state)].filter(Boolean).join(`, `),
      mobile: j(A.mobile || A.phone || A.contactNumber),
      facts: [
        [`Lead ID`, A.leadId ? `#${A.leadId}` : ``],
        [`Quote No`, re],
        [`Date`, oe],
        [`System Size`, j(i.systemSize)],
      ].filter(([, e]) => e),
    },
    se = [
      {
        sn: 1,
        desc: `Name Change / Category Change / Phase Change in Electricity bill`,
        provider: `Customer`,
      },
      {
        sn: 2,
        desc: `Load Enhancement (if required)`,
        provider: `Customer`,
      },
      {
        sn: 3,
        desc: `Safe and clear access to the site for installation and material movement`,
        provider: `Customer`,
      },
      {
        sn: 4,
        desc: `Detailed engineering design, layout, and shadow analysis`,
        provider: `Company`,
      },
      {
        sn: 5,
        desc: `Supply of all rooftop solar PV system components (as per DPR)`,
        provider: `Company`,
      },
      {
        sn: 6,
        desc: `Supply of portable fire extinguisher for safety`,
        provider: `Customer`,
      },
      {
        sn: 7,
        desc: `Civil works for mounting structure foundations (including concrete pedestals)`,
        provider: `Company`,
      },
      {
        sn: 8,
        desc: `Mechanical assembly and installation of structure and modules`,
        provider: `Company`,
      },
      {
        sn: 9,
        desc: `Earthing system installation (on non-concrete/normal soil flooring)`,
        provider: `Company`,
      },
      {
        sn: 10,
        desc: `Concrete cutting, drilling and repair work for earthing routing (if needed)`,
        provider: `Customer`,
      },
      {
        sn: 11,
        desc: `Internet connection with minimum 1Mbps speed at inverter location (for monitoring)`,
        provider: `Customer`,
      },
      {
        sn: 12,
        desc: `Testing, commissioning, net metering coordination and utility integration`,
        provider: `Company`,
      },
      {
        sn: 13,
        desc: `Removal of project-related debris and cleaning of work area`,
        provider: `Company`,
      },
      {
        sn: 14,
        desc: `Liaisoning and document processing for netmetering and subsidy approvals`,
        provider: `Company`,
      },
      {
        sn: 15,
        desc: `Regular cleaning of the solar panels (post commissioning)`,
        provider: `Customer`,
      },
      {
        sn: 16,
        desc: `Warranty certificate and equipment documentation handover`,
        provider: `Company`,
      },
      {
        sn: 17,
        desc: `Downloading and setup of mobile monitoring app for customer`,
        provider: `Company`,
      },
      {
        sn: 18,
        desc: `Pressurised water pump and pipeline setup for sprinkler system`,
        provider: `Customer`,
      },
    ],
    ce = [
      {
        sn: 1,
        component: `Solar PV Modules`,
        description:
          [j(i.solarPanels), i.systemSize ? `${i.systemSize}` : ``]
            .filter(Boolean)
            .join(` — `) || `Grid-connected rooftop modules`,
        make: i.solarPanelsMake,
        qty: i.solarPanelsQty,
        warranty: i.solarPanelsWarranty,
      },
      {
        sn: 2,
        component: `Solar Inverter`,
        description: M(i.inverter),
        make: i.inverterMake,
        qty: i.inverterQty,
        warranty: i.inverterWarranty,
      },
      {
        sn: 3,
        component: `Mounting Structure`,
        description: M(i.structureType),
        make: i.structureMake,
        qty: i.structureQty,
        warranty: ``,
      },
      {
        sn: 4,
        component: `ACDB`,
        description: M(i.acdbDetails),
        make: i.acdbMake,
        qty: i.acdbQty,
        warranty: ``,
      },
      {
        sn: 5,
        component: `DCDB`,
        description: M(i.dcdbDetails),
        make: i.dcdbMake,
        qty: i.dcdbQty,
        warranty: ``,
      },
      {
        sn: 6,
        component: `Earthing`,
        description: M(i.earthingDetails),
        make: i.earthingMake,
        qty: i.earthingQty,
        warranty: ``,
      },
      {
        sn: 7,
        component: `Cables & Wiring`,
        description:
          [M(i.cablesDetails), M(i.wiringDetails)]
            .filter((e) => e !== `—`)
            .join(`; `) || `—`,
        make:
          [j(i.cablesMake), j(i.wiringMake)].filter(Boolean).join(` / `) ||
          i.cablesMake,
        qty:
          [j(i.cablesQty), j(i.wiringQty)].filter(Boolean).join(` / `) ||
          i.cablesQty,
        warranty: ``,
      },
      {
        sn: 8,
        component: `Lightning Arrestor`,
        description: M(i.lightningDetails),
        make: i.lightningMake,
        qty: i.lightningQty,
        warranty: ``,
      },
      {
        sn: 9,
        component: `Installation & I&C`,
        description: M(i.installationDetails),
        make: i.installationMake,
        qty: i.installationQty,
        warranty: ``,
      },
    ],
    H = [
      [`Name On A/c`, `ADVERTRONE SOLAR SOLUTIONS`],
      [`A/c No`, `056402000002422`],
      [`Bank Name`, `INDIAN OVERSEAS BANK, ALIGARH`],
      [`IFS Code`, `IOBA0000564`],
      [`GSTIN No`, `09DTQPB6720Q1ZY`],
    ],
    U = {
      width: `210mm`,
      height: `297mm`,
      backgroundColor: `#ffffff`,
      position: `relative`,
      overflow: `hidden`,
      flexShrink: 0,
      boxSizing: `border-box`,
      fontFamily: `Arial, Helvetica, sans-serif`,
      color: EQ,
    },
    le = ({ index: e, watermark: t = !0, fullBleed: n = !1, children: r }) => (
      <div
        ref={(t) => {
          T.current[e] = t;
        }}
        data-proposal-page={e}
        style={U}
      >
        {n ? (
          <div
            style={{
              position: `relative`,
              height: `100%`,
              boxSizing: `border-box`,
              overflow: `hidden`,
            }}
          >
            {r}
          </div>
        ) : (
          <div
            style={{
              position: `absolute`,
              top: `12mm`,
              right: `12mm`,
              bottom: `12mm`,
              left: `12mm`,
              border: `2px solid ${yQ}`,
              boxSizing: `border-box`,
              overflow: `hidden`,
            }}
          >
            <div
              style={{
                position: `relative`,
                height: `100%`,
                boxSizing: `border-box`,
              }}
            >
              {r}
            </div>
            {t && f && (
              <img
                src={f}
                alt={``}
                style={{
                  position: `absolute`,
                  left: `15%`,
                  top: `36%`,
                  width: `70%`,
                  zIndex: 1,
                  pointerEvents: `none`,
                }}
              />
            )}
          </div>
        )}
      </div>
    ),
    ue = ({ children: e }) => (
      <div
        style={{
          background: _Q,
          color: `#fff`,
          textAlign: `center`,
          fontWeight: 700,
          fontSize: `19px`,
          padding: `9px 10px`,
        }}
      >
        {e}
      </div>
    ),
    de = ({ lines: e }) => (
      <div
        style={{
          display: `flex`,
          alignItems: `center`,
          gap: `18px`,
        }}
      >
        <div
          style={{
            flex: 1,
            background: wQ,
            color: TQ,
            fontWeight: 700,
            fontSize: `27px`,
            lineHeight: 1.2,
            textTransform: `uppercase`,
            padding: `8px 22px`,
          }}
        >
          {e.map((e) => (
            <div key={e}>{e}</div>
          ))}
        </div>
        {u && (
          <img
            src={u}
            alt={`Advertrone Solar Solutions`}
            style={{
              width: `112px`,
              flexShrink: 0,
            }}
          />
        )}
      </div>
    ),
    fe = ({ fontSize: e = `11px` }) => {
      let t = {
          fontWeight: 700,
          padding: `1px 4px 1px 0`,
          whiteSpace: `nowrap`,
          verticalAlign: `top`,
        },
        n = {
          padding: `1px 8px 1px 0`,
          verticalAlign: `top`,
        },
        r = [];
      for (let e = 0; e < H.length; e += 2) r.push([H[e], H[e + 1] || null]);
      return (
        <table
          style={{
            borderCollapse: `collapse`,
            width: `100%`,
            fontSize: e,
            lineHeight: 1.3,
          }}
        >
          <tbody>
            {r.map(([e, r], i) => (
              <tr key={i}>
                <td style={t}>{e[0]}</td>
                <td
                  style={{
                    ...n,
                    width: `38%`,
                  }}
                >
                  {`: `}
                  {e[1]}
                </td>
                {r ? (
                  <J.Fragment>
                    <td style={t}>{r[0]}</td>
                    <td style={n}>
                      {`: `}
                      {r[1]}
                    </td>
                  </J.Fragment>
                ) : (
                  <td colSpan={2} />
                )}
              </tr>
            ))}
          </tbody>
        </table>
      );
    },
    W = {
      background: _Q,
      color: `#fff`,
      fontWeight: 700,
      textAlign: `center`,
      padding: `8px 6px`,
      border: `1px solid ${bQ}`,
    },
    G = {
      padding: `7px 6px`,
      textAlign: `center`,
      border: `1px solid ${bQ}`,
    },
    pe = {
      ...G,
      textAlign: `left`,
      fontSize: `11px`,
      padding: `4px 5px`,
      verticalAlign: `middle`,
    },
    me = {
      ...W,
      fontSize: `11px`,
      padding: `5px 4px`,
      lineHeight: 1.2,
    },
    he = {
      ...W,
      width: `104px`,
      minWidth: `104px`,
      padding: `8px 8px`,
    },
    ge = {
      ...G,
      width: `104px`,
      minWidth: `104px`,
      padding: `7px 8px`,
      whiteSpace: `normal`,
      lineHeight: 1.25,
    },
    _e = {
      fontSize: `15px`,
      fontWeight: 500,
      color: CQ,
      margin: `0 0 4px`,
    },
    ve = [
      `Component / Service`,
      `Warranty Duration`,
      `Warranty Provider`,
      `Key Details / Conditions`,
    ];
  return (
    <div className={`space-y-8 pb-20 font-sans bg-slate-100 p-8`}>
      <div
        className={`flex items-center justify-between max-w-5xl mx-auto px-4 print:hidden`}
      >
        <button
          onClick={() => t(`/dashboard/quotations`)}
          className={`p-3 bg-white border border-slate-200 rounded-2xl shadow-sm hover:bg-slate-50 text-slate-500`}
        >
          {<Component_gc className={`w-6 h-6`} />}
        </button>
        <div className={`flex items-center gap-3`}>
          {i?.status === `Pending` && (
            <button
              onClick={() => t(`/dashboard/quotations/edit/${i._id}`)}
              className={`px-6 py-5 bg-amber-50 text-amber-600 rounded-2xl font-black text-xs uppercase tracking-widest`}
            >{`Edit Proposal`}</button>
          )}
          <button
            disabled={c || !C}
            onClick={D}
            className={`flex items-center gap-2 px-10 py-5 bg-[#E39A24] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl`}
          >
            {c ? (
              <Hl className={`w-4 h-4 animate-spin`} />
            ) : (
              <Component_vl className={`w-4 h-4`} />
            )}
            {c ? `Downloading...` : `Download Full Proposal`}
          </button>
        </div>
      </div>
      <div className={`w-full overflow-x-auto pb-6 flex justify-center`}>
        <div className={`flex flex-col gap-10 items-center min-w-[794px]`}>
          {(0, J.jsx)(le, {
            index: 0,
            watermark: !1,
            fullBleed: !0,
            children: (
              <Component_r$
                background={y}
                logo={u}
                partnerLogos={g}
                client={V}
              />
            ),
          })}
          {(0, J.jsx)(le, {
            index: 1,
            children: (
              <div
                style={{
                  height: `100%`,
                  padding: `24px 26px 22px`,
                  boxSizing: `border-box`,
                  display: `flex`,
                  flexDirection: `column`,
                }}
              >
                <div
                  style={{
                    position: `relative`,
                    textAlign: `center`,
                    marginBottom: `16px`,
                  }}
                >
                  <h1
                    style={{
                      fontSize: `23px`,
                      fontWeight: 700,
                      margin: 0,
                      textDecoration: `underline`,
                    }}
                  >{`About Us`}</h1>
                  <div
                    style={{
                      fontSize: `16px`,
                      fontWeight: 700,
                      color: vQ,
                      marginTop: `5px`,
                    }}
                  >{`Harness the Sun. Power Your Future.`}</div>
                  {u && (
                    <img
                      src={u}
                      alt={`Advertrone Solar Solutions`}
                      style={{
                        position: `absolute`,
                        right: 0,
                        top: `-6px`,
                        width: `84px`,
                      }}
                    />
                  )}
                </div>
                <p
                  style={{
                    fontSize: `17.5px`,
                    lineHeight: 1.45,
                    margin: `0 0 10px`,
                  }}
                >{`Advertrone Solar Solutions is an Aligarh-based clean energy company dedicated to providing reliable, affordable, and sustainable solar solutions across Uttar Pradesh. We offer end-to-end solar services, including consultation, system design, installation, commissioning, and maintenance for residential, commercial, and industrial customers.`}</p>
                <p
                  style={{
                    fontSize: `17.5px`,
                    lineHeight: 1.45,
                    margin: `0 0 10px`,
                  }}
                >{`We also support eligible residential customers with rooftop solar solutions under the PM Surya Ghar: Muft Bijli Yojana, subject to applicable scheme guidelines and requirements.`}</p>
                <p
                  style={{
                    fontSize: `17.5px`,
                    lineHeight: 1.45,
                    margin: `0 0 10px`,
                  }}
                >{`With modern technology, skilled professionals, and industry best practices, we help customers achieve energy savings and contribute to a greener and more sustainable future.`}</p>
                <p
                  style={{
                    fontSize: `17.5px`,
                    lineHeight: 1.45,
                    margin: `0 0 14px`,
                  }}
                >{`Advertrone Solar Solutions hereby declares that we have sufficient skilled and regular personnel having the requisite experience and expertise in the installation and commissioning of rooftop solar plant systems.`}</p>
                <Component_i$ art={x} />
                <div
                  style={{
                    marginTop: `auto`,
                    textAlign: `center`,
                    paddingTop: `12px`,
                  }}
                >
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: `22px`,
                      color: vQ,
                      marginBottom: `14px`,
                    }}
                  >{`ADVERTRONE SOLAR SOLUTIONS`}</div>
                  <div
                    style={{
                      fontSize: `15.5px`,
                      lineHeight: 1.35,
                    }}
                  >
                    <div>{`Clean Energy. Smart Savings. Sustainable Future.`}</div>
                    <div>{`Solar EPC | Rooftop Solar | Off-Grid Solar | O&M`}</div>
                    <div>{`Aligarh, Uttar Pradesh`}</div>
                  </div>
                </div>
              </div>
            ),
          })}
          {(0, J.jsx)(le, {
            index: 2,
            children: (
              <div
                style={{
                  height: `100%`,
                  padding: `12px 12px 14px`,
                  display: `flex`,
                  flexDirection: `column`,
                  boxSizing: `border-box`,
                }}
              >
                {(0, J.jsx)(ue, {
                  children: `Technical Specs & Commercial Offer`,
                })}
                <table
                  style={{
                    width: `100%`,
                    borderCollapse: `collapse`,
                    marginTop: `12px`,
                    tableLayout: `auto`,
                  }}
                >
                  <tbody>
                    <tr
                      style={{
                        fontSize: `13px`,
                        lineHeight: 1.25,
                      }}
                    >
                      <td
                        style={{
                          ...G,
                          textAlign: `left`,
                          background: _Q,
                          color: `#fff`,
                          fontWeight: 700,
                          fontSize: `11px`,
                          textTransform: `uppercase`,
                          letterSpacing: `0.04em`,
                          whiteSpace: `nowrap`,
                          width: `1%`,
                          padding: `8px 10px`,
                        }}
                      >{`For`}</td>
                      <td
                        style={{
                          ...G,
                          textAlign: `left`,
                          fontWeight: 700,
                          fontSize: `15px`,
                          color: EQ,
                          maxWidth: `200px`,
                          overflow: `hidden`,
                          textOverflow: `ellipsis`,
                          whiteSpace: `nowrap`,
                          padding: `8px 12px`,
                        }}
                      >
                        {i.billingName || i.lead?.name}
                      </td>
                      {i.lead?.leadId && (
                        <J.Fragment>
                          <td
                            style={{
                              ...G,
                              textAlign: `left`,
                              background: gQ,
                              fontWeight: 700,
                              fontSize: `10px`,
                              textTransform: `uppercase`,
                              letterSpacing: `0.04em`,
                              color: wQ,
                              whiteSpace: `nowrap`,
                              width: `1%`,
                              padding: `8px 10px`,
                            }}
                          >{`Lead ID`}</td>
                          <td
                            style={{
                              ...G,
                              textAlign: `left`,
                              fontWeight: 700,
                              fontSize: `14px`,
                              color: vQ,
                              whiteSpace: `nowrap`,
                              padding: `8px 10px`,
                            }}
                          >
                            {`#`}
                            {i.lead.leadId}
                          </td>
                        </J.Fragment>
                      )}
                      {j(i.orderId) && (
                        <J.Fragment>
                          <td
                            style={{
                              ...G,
                              textAlign: `left`,
                              background: gQ,
                              fontWeight: 700,
                              fontSize: `10px`,
                              textTransform: `uppercase`,
                              letterSpacing: `0.04em`,
                              color: wQ,
                              whiteSpace: `nowrap`,
                              width: `1%`,
                              padding: `8px 10px`,
                            }}
                          >{`Order ID`}</td>
                          <td
                            style={{
                              ...G,
                              textAlign: `left`,
                              fontWeight: 700,
                              fontSize: `14px`,
                              color: vQ,
                              whiteSpace: `nowrap`,
                              padding: `8px 10px`,
                            }}
                          >
                            {i.orderId}
                          </td>
                        </J.Fragment>
                      )}
                      <td
                        style={{
                          ...G,
                          textAlign: `left`,
                          background: gQ,
                          fontWeight: 700,
                          fontSize: `10px`,
                          textTransform: `uppercase`,
                          letterSpacing: `0.04em`,
                          color: wQ,
                          whiteSpace: `nowrap`,
                          width: `1%`,
                          padding: `8px 10px`,
                        }}
                      >{`Quote No.`}</td>
                      <td
                        style={{
                          ...G,
                          textAlign: `left`,
                          fontWeight: 700,
                          fontSize: `14px`,
                          color: vQ,
                          whiteSpace: `nowrap`,
                          padding: `8px 12px`,
                        }}
                      >
                        {re}
                      </td>
                      {u && (
                        <td
                          style={{
                            ...G,
                            width: `76px`,
                            padding: `4px 8px`,
                            verticalAlign: `middle`,
                            textAlign: `center`,
                          }}
                        >
                          <img
                            src={u}
                            alt={`Advertrone Solar Solutions`}
                            style={{
                              width: `64px`,
                              height: `auto`,
                              display: `block`,
                              margin: `0 auto`,
                            }}
                          />
                        </td>
                      )}
                    </tr>
                  </tbody>
                </table>
                <table
                  style={{
                    width: `100%`,
                    borderCollapse: `collapse`,
                    marginTop: `10px`,
                    tableLayout: `fixed`,
                  }}
                >
                  <thead>
                    <tr>
                      {[
                        `SL`,
                        `Component`,
                        `Description / Specification`,
                        `Make / Brand`,
                        `Qty`,
                        `Warranty`,
                      ].map((e, t) => (
                        <th
                          style={{
                            ...me,
                            width:
                              t === 0
                                ? `28px`
                                : t === 1
                                  ? `20%`
                                  : t === 2
                                    ? `38%`
                                    : t === 3
                                      ? `16%`
                                      : `12%`,
                          }}
                          key={e}
                        >
                          {e}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {ce.map((e) => (
                      <tr key={e.sn}>
                        <td
                          style={{
                            ...G,
                            fontSize: `11px`,
                            padding: `4px 3px`,
                          }}
                        >
                          {e.sn}
                        </td>
                        <td
                          style={{
                            ...pe,
                            fontWeight: 700,
                          }}
                        >
                          {e.component}
                        </td>
                        <td style={pe}>{M(e.description)}</td>
                        <td
                          style={{
                            ...pe,
                            fontWeight: 700,
                          }}
                        >
                          {M(e.make)}
                        </td>
                        <td style={pe}>{M(e.qty)}</td>
                        <td style={pe}>{M(e.warranty)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <table
                  style={{
                    width: `100%`,
                    borderCollapse: `collapse`,
                    marginTop: `10px`,
                    tableLayout: `fixed`,
                  }}
                >
                  <colgroup>
                    <col
                      style={{
                        width: `32px`,
                      }}
                    />
                    <col />
                    <col
                      style={{
                        width: `88px`,
                      }}
                    />
                    <col
                      style={{
                        width: `104px`,
                      }}
                    />
                    <col
                      style={{
                        width: `104px`,
                      }}
                    />
                    <col
                      style={{
                        width: `88px`,
                      }}
                    />
                  </colgroup>
                  <thead>
                    <tr
                      style={{
                        fontSize: `13px`,
                      }}
                    >
                      {[
                        `SL`,
                        `Description`,
                        `Price (₹)`,
                        `CGST (₹)`,
                        `SGST (₹)`,
                        `Total (₹)`,
                      ].map((e, t) => (
                        <th
                          style={
                            t === 3 || t === 4
                              ? he
                              : t === 0
                                ? {
                                    ...W,
                                    width: `32px`,
                                    padding: `8px 4px`,
                                  }
                                : W
                          }
                          key={e}
                        >
                          {e}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody
                    style={{
                      fontSize: `12.5px`,
                      lineHeight: 1.35,
                    }}
                  >
                    <tr>
                      <td style={G}>{`1`}</td>
                      <td
                        style={{
                          ...G,
                          textAlign: `left`,
                        }}
                      >
                        {`Supply of `}
                        {i.systemSize}
                        {` Grid Connected Rooftop Solar PV System (70% Goods portion)`}
                      </td>
                      <td style={G}>{ne(P)}</td>
                      <td style={ge}>
                        {ne(I)}
                        <div
                          style={{
                            fontSize: `10px`,
                          }}
                        >{`2.5%`}</div>
                      </td>
                      <td style={ge}>
                        {ne(ee)}
                        <div
                          style={{
                            fontSize: `10px`,
                          }}
                        >{`2.5%`}</div>
                      </td>
                      <td
                        style={{
                          ...G,
                          fontWeight: 700,
                        }}
                      >
                        {ne(te)}
                      </td>
                    </tr>
                    <tr>
                      <td style={G}>{`2`}</td>
                      <td
                        style={{
                          ...G,
                          textAlign: `left`,
                        }}
                      >
                        {`Design, Engineering, I&C with Testing of `}
                        {i.systemSize}
                        {` Solar PV System (30% Services portion)`}
                      </td>
                      <td style={G}>{ne(F)}</td>
                      <td style={ge}>
                        {ne(L)}
                        <div
                          style={{
                            fontSize: `10px`,
                          }}
                        >{`9.0%`}</div>
                      </td>
                      <td style={ge}>
                        {ne(R)}
                        <div
                          style={{
                            fontSize: `10px`,
                          }}
                        >{`9.0%`}</div>
                      </td>
                      <td
                        style={{
                          ...G,
                          fontWeight: 700,
                        }}
                      >
                        {ne(z)}
                      </td>
                    </tr>
                    {(i.earlyBirdDiscount > 0 || i.additionalDiscount > 0) && (
                      <tr>
                        <td
                          colSpan={5}
                          style={{
                            ...G,
                            textAlign: `right`,
                            fontWeight: 700,
                          }}
                        >{`Total Discounts:`}</td>
                        <td
                          style={{
                            ...G,
                            fontWeight: 700,
                            color: `#dc2626`,
                          }}
                        >
                          {`- `}
                          {(
                            (i.earlyBirdDiscount || 0) +
                            (i.additionalDiscount || 0)
                          ).toLocaleString(`en-IN`)}
                        </td>
                      </tr>
                    )}
                    <tr
                      style={{
                        fontSize: `14px`,
                      }}
                    >
                      <td
                        colSpan={5}
                        style={{
                          ...W,
                          textAlign: `left`,
                          padding: `8px 10px`,
                        }}
                      >{`NET PAYABLE AMOUNT (With GST)`}</td>
                      <td style={W}>
                        {`₹`}
                        {ne(O)}
                      </td>
                    </tr>
                    <tr>
                      <td
                        colSpan={5}
                        style={{
                          ...G,
                          textAlign: `right`,
                        }}
                      >{`Central Govt. Direct Benefit Transfer (Subsidy)`}</td>
                      <td
                        style={{
                          ...G,
                          fontWeight: 700,
                          color: B > 0 ? SQ : EQ,
                        }}
                      >
                        {B > 0 ? `- ${B.toLocaleString(`en-IN`)}` : `—`}
                      </td>
                    </tr>
                    <tr>
                      <td
                        colSpan={5}
                        style={{
                          ...G,
                          textAlign: `right`,
                        }}
                      >{`State Govt. (UPNEEDA) Subsidy`}</td>
                      <td
                        style={{
                          ...G,
                          fontWeight: 700,
                          color: ie > 0 ? SQ : EQ,
                        }}
                      >
                        {ie > 0 ? `- ${ie.toLocaleString(`en-IN`)}` : `—`}
                      </td>
                    </tr>
                    <tr
                      style={{
                        fontSize: `14px`,
                      }}
                    >
                      <td
                        colSpan={5}
                        style={{
                          ...W,
                          background: xQ,
                          textAlign: `left`,
                          padding: `8px 10px`,
                        }}
                      >{`NET EFFECTIVE CUSTOMER COST*`}</td>
                      <td
                        style={{
                          ...W,
                          background: xQ,
                        }}
                      >
                        {`₹`}
                        {ne(k)}
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div
                  style={{
                    fontSize: `12.5px`,
                    marginTop: `4px`,
                    lineHeight: 1.45,
                  }}
                >
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: `13px`,
                    }}
                  >{`Note:`}</div>
                  <div>{`1. Subsidy will be directly transferred to the beneficiary's account post MNRE commissioning.`}</div>
                  <div>{`2. Subsidy is determined by MNRE declarations.`}</div>
                  <div>{`3. Advance payment is non-refundable.`}</div>
                  <div>{`4. Quote valid for 7 days.`}</div>
                  <div>{`5. Eligible residential rooftop systems may be considered under PM Surya Ghar: Muft Bijli Yojana, subject to applicable scheme guidelines.`}</div>
                </div>
                <div
                  style={{
                    marginTop: `auto`,
                  }}
                >
                  <div
                    style={{
                      ..._e,
                      margin: `0 0 4px`,
                    }}
                  >{`Dear Customer you can pay directly to us-`}</div>
                  {(0, J.jsx)(fe, {})}
                </div>
                <div
                  style={{
                    textAlign: `center`,
                    color: vQ,
                    fontSize: `17px`,
                    fontWeight: 700,
                    marginTop: `14px`,
                  }}
                >{`THANK YOU FOR CHOOSING ADVERTRONE SOLAR SOLUTIONS`}</div>
              </div>
            ),
          })}
          {(0, J.jsx)(le, {
            index: 3,
            children: (
              <div
                style={{
                  height: `100%`,
                  padding: `22px 22px 14px`,
                  display: `flex`,
                  flexDirection: `column`,
                  boxSizing: `border-box`,
                }}
              >
                {(0, J.jsx)(de, {
                  lines: [`Scope of Work &`, `Responsibilities Matrix`],
                })}
                <p
                  style={{
                    fontSize: `16px`,
                    margin: `16px 0 12px`,
                    lineHeight: 1.4,
                  }}
                >
                  {`Detailed breakdown of activities and allocation of responsibilities between `}
                  <b>{`ADVERTRONE SOLAR SOLUTIONS`}</b>
                  {` and the `}
                  <b>{`Customer`}</b>
                  {`.`}
                </p>
                <table
                  style={{
                    width: `100%`,
                    borderCollapse: `collapse`,
                    fontSize: `14.5px`,
                    lineHeight: 1.3,
                  }}
                >
                  <thead>
                    <tr>
                      <th
                        style={{
                          ...W,
                          width: `42px`,
                          fontSize: `13.5px`,
                        }}
                      >{`S.N.`}</th>
                      <th
                        style={W}
                      >{`Description of Activities / Milestones`}</th>
                      <th
                        style={{
                          ...W,
                          width: `100px`,
                        }}
                      >{`Advertrone`}</th>
                      <th
                        style={{
                          ...W,
                          width: `84px`,
                        }}
                      >{`Customer`}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {se.map((e) => (
                      <tr key={e.sn}>
                        <td style={G}>{e.sn}</td>
                        <td style={G}>{e.desc}</td>
                        <td
                          style={{
                            ...G,
                            color: e.provider === `Company` ? SQ : `#cbd5e1`,
                            fontWeight: 800,
                          }}
                        >
                          {e.provider === `Company` ? `✓` : `—`}
                        </td>
                        <td
                          style={{
                            ...G,
                            color:
                              e.provider === `Customer` ? `#dc2626` : `#cbd5e1`,
                            fontWeight: 800,
                          }}
                        >
                          {e.provider === `Customer` ? `✓` : `—`}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div
                  style={{
                    marginTop: `auto`,
                    paddingTop: `8px`,
                    display: `flex`,
                    justifyContent: `space-between`,
                    fontSize: `12.5px`,
                    fontWeight: 700,
                  }}
                >
                  <div>{`Aligarh, Uttar Pradesh`}</div>
                  <div
                    style={{
                      color: vQ,
                    }}
                  >{`ADVERTRONE SOLAR SOLUTIONS`}</div>
                  <div>{`GSTIN: 09DTQPB6720Q1ZY`}</div>
                </div>
              </div>
            ),
          })}
          {(0, J.jsx)(le, {
            index: 5,
            children: (
              <div
                style={{
                  height: `100%`,
                  padding: `24px 26px 18px`,
                  display: `flex`,
                  flexDirection: `column`,
                  boxSizing: `border-box`,
                }}
              >
                <div
                  style={{
                    position: `relative`,
                    textAlign: `center`,
                    marginBottom: `20px`,
                  }}
                >
                  <h1
                    style={{
                      fontSize: `22px`,
                      fontWeight: 700,
                      margin: 0,
                      textDecoration: `underline`,
                    }}
                  >{`Project Execution & Warranty Terms`}</h1>
                  <div
                    style={{
                      fontSize: `17px`,
                      fontWeight: 700,
                      color: vQ,
                      marginTop: `5px`,
                    }}
                  >{`ADVERTRONE SOLAR SOLUTIONS`}</div>
                  {u && (
                    <img
                      src={u}
                      alt={`Advertrone Solar Solutions`}
                      style={{
                        position: `absolute`,
                        right: 0,
                        top: `-6px`,
                        width: `84px`,
                      }}
                    />
                  )}
                </div>
                <div
                  style={{
                    display: `flex`,
                    flexDirection: `column`,
                    gap: `14px`,
                    fontSize: `17px`,
                    lineHeight: 1.4,
                  }}
                >
                  <div>
                    <h3 style={_e}>{`1. Material Availability`}</h3>
                    <p
                      style={{
                        margin: 0,
                      }}
                    >{`Supply of committed materials is subject to availability. Unforeseen material shortages may impact project timelines.`}</p>
                  </div>
                  <div>
                    <h3 style={_e}>{`2. Project Completion Timeline`}</h3>
                    <p
                      style={{
                        margin: 0,
                      }}
                    >
                      <strong>{`Installation:`}</strong>
                      {` Will be completed within a maximum of 45 business days after receipt of full payment and subject to material availability.`}
                    </p>
                    <p
                      style={{
                        margin: 0,
                      }}
                    >
                      <strong>{`Commissioning:`}</strong>
                      {` Will be completed within 60 business days after receipt of written DISCOM feasibility approval, subject to successful installation and site readiness.`}
                    </p>
                  </div>
                  <div>
                    <h3 style={_e}>{`3. Payment Dependency`}</h3>
                    <p
                      style={{
                        margin: 0,
                      }}
                    >{`All project milestones, including installation and commissioning commencement, are contingent upon the timely receipt of agreed payments as per the payment terms.`}</p>
                  </div>
                  <div>
                    <h3
                      style={{
                        ..._e,
                        margin: `0 0 7px`,
                      }}
                    >{`4. Warranty Coverage`}</h3>
                    <table
                      style={{
                        width: `100%`,
                        borderCollapse: `collapse`,
                        fontSize: `13.5px`,
                        lineHeight: 1.3,
                      }}
                    >
                      <thead>
                        <tr>
                          {ve.map((e) => (
                            <th
                              style={{
                                ...W,
                                padding: `7px 6px`,
                              }}
                              key={e}
                            >
                              {e}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td
                            style={{
                              ...G,
                              fontWeight: 700,
                            }}
                          >{`Solar Panels Product`}</td>
                          <td
                            style={{
                              ...G,
                              fontWeight: 700,
                            }}
                          >
                            {i.solarPanelsWarranty || `10 Years`}
                          </td>
                          <td style={G}>{`Panel Manufacturer`}</td>
                          <td
                            style={G}
                          >{`As per manufacturer's warranty guidelines.`}</td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              ...G,
                              fontWeight: 700,
                            }}
                          >{`Power Performance`}</td>
                          <td
                            style={{
                              ...G,
                              fontWeight: 700,
                            }}
                          >{`Up to 25 Years`}</td>
                          <td style={G}>{`Panel Manufacturer`}</td>
                          <td
                            style={G}
                          >{`As per manufacturer's warranty guidelines.`}</td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              ...G,
                              fontWeight: 700,
                            }}
                          >{`Solar Inverter`}</td>
                          <td
                            style={{
                              ...G,
                              fontWeight: 700,
                            }}
                          >
                            {i.inverterWarranty || `5 Years`}
                          </td>
                          <td style={G}>{`Inverter Manufacturer`}</td>
                          <td
                            style={G}
                          >{`Product warranty as per manufacturer guidelines.`}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div>
                    <h3
                      style={{
                        ..._e,
                        margin: `0 0 7px`,
                      }}
                    >{`5. Other System Components`}</h3>
                    <table
                      style={{
                        width: `100%`,
                        borderCollapse: `collapse`,
                        fontSize: `13.5px`,
                        lineHeight: 1.3,
                      }}
                    >
                      <thead>
                        <tr>
                          {ve.map((e) => (
                            <th
                              style={{
                                ...W,
                                padding: `7px 6px`,
                              }}
                              key={e}
                            >
                              {e}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td
                            style={{
                              ...G,
                              fontWeight: 700,
                            }}
                          >{`Workmanship & Installation`}</td>
                          <td style={G}>{`5 Years`}</td>
                          <td style={G}>{`Advertrone Solar Solutions`}</td>
                          <td
                            style={G}
                          >{`Covers defects in materials and workmanship provided by Advertrone Solar Solutions.`}</td>
                        </tr>
                        <tr>
                          <td
                            style={{
                              ...G,
                              fontWeight: 700,
                            }}
                          >{`O&M Spares (if supplied)`}</td>
                          <td style={G}>{`1 Year`}</td>
                          <td style={G}>{`Advertrone Solar Solutions`}</td>
                          <td
                            style={G}
                          >{`Covers supplied spare parts for O&M.`}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div
                  style={{
                    marginTop: `auto`,
                    display: `flex`,
                    justifyContent: `space-between`,
                    alignItems: `flex-end`,
                  }}
                >
                  <div>
                    <h4
                      style={{
                        ..._e,
                        margin: `0 0 5px`,
                      }}
                    >{`Contact Details`}</h4>
                    <div
                      style={{
                        fontSize: `14px`,
                        lineHeight: 1.4,
                      }}
                    >
                      <strong>{`Advertrone Solar Solutions`}</strong>
                      <br />
                      {`Aligarh, Uttar Pradesh`}
                      <br />
                      <strong>{`GSTIN:`}</strong>
                      {` 09DTQPB6720Q1ZY`}
                    </div>
                  </div>
                  <div
                    style={{
                      textAlign: `center`,
                    }}
                  >
                    <div
                      style={{
                        borderBottom: `1px solid ${EQ}`,
                        width: `170px`,
                        height: `36px`,
                        margin: `0 auto 5px`,
                      }}
                    />
                    <div
                      style={{
                        fontSize: `12.5px`,
                        fontWeight: 700,
                        textTransform: `uppercase`,
                      }}
                    >{`Authorized Signatory`}</div>
                    <div
                      style={{
                        fontSize: `14px`,
                        fontWeight: 700,
                        color: vQ,
                        marginTop: `2px`,
                      }}
                    >{`ADVERTRONE SOLAR SOLUTIONS`}</div>
                  </div>
                </div>
              </div>
            ),
          })}
        </div>
      </div>
    </div>
  );
};
export default QuotationView;
