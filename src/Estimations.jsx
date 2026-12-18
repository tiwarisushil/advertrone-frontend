import { API_BASE } from "./backend.js";
import {
  React,
  useAuth,
  axios,
  Y,
  lQ,
  mX,
  J,
  Hl,
  fu as Component_fu,
  Su,
  cd as Component_cd,
  gl as Component_gl,
  fl as Component_fl,
  Kc,
  Qc,
  md as Component_md,
  Pu,
  Ju,
  jve as Component_jve,
} from "./shared.jsx";
const Estimations = () => {
  let [e, t] = React.useState([]),
    [n, r] = React.useState([]),
    [i, a] = React.useState([]),
    [o, s] = React.useState([]),
    [c, l] = React.useState(!0),
    [u, d] = React.useState(!1),
    [f, p] = React.useState(``),
    [m, h] = React.useState(!1),
    [g, _] = React.useState(null),
    [y, b] = React.useState(!1),
    x = React.useRef(null),
    { user: S } = useAuth(),
    [C, w] = React.useState({
      customerType: `Lead`,
      customerId: ``,
      customerName: ``,
      notes: ``,
      items: [],
    }),
    T = async () => {
      try {
        let e = {
            headers: {
              Authorization: `Bearer ${S.token}`,
            },
          },
          [n, i, o, c] = await Promise.all([
            axios.get(`${API_BASE}/estimations`, e),
            axios.get(`${API_BASE}/inventory`, e),
            axios.get(`${API_BASE}/contacts`, e),
            axios.get(`${API_BASE}/leads`, e),
          ]);
        (t(n.data), r(i.data), a(o.data), s(c.data));
      } catch (e) {
        (console.error(e), Y.error(`Failed to load data`));
      } finally {
        l(!1);
      }
    };
  React.useEffect(() => {
    T();
  }, []);
  let E = () => {
      w({
        customerType: `Lead`,
        customerId: ``,
        customerName: ``,
        notes: ``,
        items: [],
      });
    },
    D = (e) => {
      let t = e.target.value,
        n = o.find((e) => e._id === t);
      w((e) => ({
        ...e,
        customerId: t,
        customerName: n ? n.name : ``,
        customerType: `Lead`,
      }));
    },
    O = () => {
      w((e) => ({
        ...e,
        items: [
          ...e.items,
          {
            product: ``,
            quantity: 1,
            price: 0,
            name: ``,
          },
        ],
      }));
    },
    k = (e, t, r) => {
      let i = [...C.items];
      if (t === `product`) {
        let t = n.find((e) => e._id === r);
        i[e] = {
          ...i[e],
          product: r,
          price: t ? t.price : 0,
          name: t ? t.productName : ``,
        };
      } else
        i[e] = {
          ...i[e],
          [t]: r,
        };
      w({
        ...C,
        items: i,
      });
    },
    A = (e) => {
      let t = [...C.items];
      (t.splice(e, 1),
        w({
          ...C,
          items: t,
        }));
    },
    j = () => C.items.reduce((e, t) => e + t.quantity * t.price, 0),
    M = async (e, t = `Draft`) => {
      if ((e.preventDefault(), C.items.length === 0))
        return Y.error(`Please add at least one item`);
      if (t === `Finalized`)
        for (let e of C.items) {
          let t = n.find((t) => t._id === e.product);
          if (t && e.quantity > t.quantity)
            return Y.error(
              `Not enough stock for ${e.name}. Available: ${t.quantity}`,
            );
        }
      let r = Y.loading(`Creating estimation...`);
      h(!0);
      try {
        let e = {
            headers: {
              Authorization: `Bearer ${S.token}`,
            },
          },
          n = {
            ...C,
            status: t,
          };
        (await axios.post(`${API_BASE}/estimations`, n, e),
          Y.success(`Estimation saved successfully`, {
            id: r,
          }),
          d(!1),
          E(),
          T());
      } catch (e) {
        Y.error(
          `Operation Failed: ` + (e.response?.data?.message || e.message),
          {
            id: r,
          },
        );
      } finally {
        h(!1);
      }
    },
    N = async (e, t) => {
      let n = Y.loading(`Updating status...`);
      try {
        let r = {
          headers: {
            Authorization: `Bearer ${S.token}`,
          },
        };
        (await axios.patch(
          `${API_BASE}/estimations/${e}/status`,
          {
            status: t,
          },
          r,
        ),
          Y.success(`Estimation marked as ${t}`, {
            id: n,
          }),
          T());
      } catch {
        Y.error(`Failed to update`, {
          id: n,
        });
      }
    },
    P = async (e) => {
      (_(e), b(!0));
    };
  React.useEffect(() => {
    y &&
      g &&
      x.current &&
      setTimeout(() => {
        (F(), b(!1), _(null));
      }, 500);
  }, [y, g]);
  let F = async () => {
      let e = x.current;
      if (!e) return;
      let t = Y.loading(`Generating PDF...`);
      try {
        let n = await (0, lQ.default)(e, {
            scale: 2,
            useCORS: !0,
          }),
          r = n.toDataURL(`image/png`),
          i = new mX(`p`, `mm`, `a4`),
          a = i.internal.pageSize.getWidth(),
          o = (n.height * a) / n.width;
        (i.addImage(r, `PNG`, 0, 0, a, o),
          i.save(`Estimate_${g._id.slice(-6).toUpperCase()}.pdf`),
          Y.success(`PDF downloaded!`, {
            id: t,
          }));
      } catch (e) {
        (console.error(e),
          Y.error(`Failed to generate PDF`, {
            id: t,
          }));
      }
    },
    I = e.filter((e) => e.customerName.toLowerCase().includes(f.toLowerCase()));
  return c ? (
    <div className={`flex flex-col items-center justify-center h-64 gap-4`}>
      <Hl className={`w-8 h-8 text-[#0050A0] animate-spin`} />
      <p
        className={`text-xs font-bold text-slate-600 uppercase tracking-widest`}
      >{`Loading Estimations...`}</p>
    </div>
  ) : (
    <div className={`space-y-6 animate-in fade-in duration-500 pb-20`}>
      <div
        className={`flex flex-col md:flex-row md:items-center justify-between gap-4`}
      >
        <div>
          <h1
            className={`text-2xl font-black text-slate-900 tracking-tight`}
          >{`Estimations`}</h1>
          <p
            className={`text-slate-600 text-sm font-bold tracking-tight`}
          >{`Create estimates and manage inventory allocation`}</p>
        </div>
        <button
          onClick={() => {
            (E(), d(!0));
          }}
          className={`btn-secondary`}
        >
          <Component_fu className={`w-5 h-5`} />
          {`Create Estimation`}
        </button>
      </div>
      <div className={`glass-card p-4 flex items-center gap-4`}>
        <div className={`relative flex-1`}>
          <Su
            className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500`}
          />
          <input
            type={`text`}
            placeholder={`Search estimations by customer...`}
            value={f}
            onChange={(e) => p(e.target.value)}
            className={`input-field pl-10`}
          />
        </div>
      </div>
      <div
        className={`bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden`}
      >
        <div
          className={`overflow-x-auto overflow-y-auto max-h-[60vh] custom-scrollbar`}
        >
          <table className={`w-full text-left border-collapse`}>
            <thead>
              <tr className={`bg-slate-50/75 border-b border-slate-100`}>
                <th
                  className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest`}
                >{`Customer`}</th>
                <th
                  className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest`}
                >{`Items`}</th>
                <th
                  className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest`}
                >{`Total Amount`}</th>
                <th
                  className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest`}
                >{`Status`}</th>
                <th
                  className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right`}
                >{`Actions`}</th>
              </tr>
            </thead>
            <tbody className={`divide-y divide-slate-50`}>
              {I.map((e) => (
                <tr
                  className={`hover:bg-slate-50/50 transition-colors group`}
                  key={e._id}
                >
                  <td className={`px-4 py-3.5`}>
                    <div className={`flex items-center gap-3`}>
                      <div
                        className={`w-8 h-8 rounded-lg bg-[#0050A0]/10 flex items-center justify-center font-bold text-[#0050A0]`}
                      >
                        {<Component_cd className={`w-4 h-4`} />}
                      </div>
                      <div>
                        <div
                          className={`text-xs font-bold text-slate-900 uppercase tracking-tight`}
                        >
                          {e.customerName}
                        </div>
                        <div
                          className={`text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5`}
                        >
                          {e.customerType}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className={`px-4 py-3.5`}>
                    <div
                      className={`text-[10px] text-slate-600 font-semibold max-w-[200px] truncate`}
                    >
                      {e.items
                        .map(
                          (e) =>
                            `${e.product?.productName || `Unknown`} (x${e.quantity})`,
                        )
                        .join(`, `)}
                    </div>
                  </td>
                  <td className={`px-4 py-3.5`}>
                    <span className={`text-xs font-black text-slate-900`}>
                      {`₹`}
                      {e.totalAmount?.toLocaleString()}
                    </span>
                  </td>
                  <td className={`px-4 py-3.5`}>
                    <span
                      className={`px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider ${e.status === `Finalized` ? `bg-emerald-50 text-emerald-600` : e.status === `Cancelled` ? `bg-red-50 text-red-600` : `bg-amber-50 text-amber-600`}`}
                    >
                      {e.status}
                    </span>
                  </td>
                  <td className={`px-4 py-3.5 text-right`}>
                    <div className={`flex justify-end gap-2`}>
                      <button
                        onClick={() => _(e)}
                        title={`Preview Estimate`}
                        className={`p-1.5 text-slate-400 hover:text-[#0050A0] bg-slate-50 hover:bg-[#0050A0]/10 rounded-lg transition-all`}
                      >
                        {<Component_gl className={`w-3.5 h-3.5`} />}
                      </button>
                      <button
                        onClick={() => P(e)}
                        title={`Download PDF`}
                        className={`p-1.5 text-slate-400 hover:text-[#0050A0] bg-slate-50 hover:bg-[#0050A0]/10 rounded-lg transition-all`}
                      >
                        {<Component_fl className={`w-3.5 h-3.5`} />}
                      </button>
                      {e.status === `Draft` && (
                        <button
                          onClick={() => N(e._id, `Finalized`)}
                          title={`Finalize (Deduct Inventory)`}
                          className={`p-1.5 text-slate-400 hover:text-emerald-600 bg-slate-50 hover:bg-emerald-50 rounded-lg transition-all`}
                        >
                          <Kc className={`w-3.5 h-3.5`} />
                        </button>
                      )}
                      {e.status !== `Cancelled` && (
                        <button
                          onClick={() => N(e._id, `Cancelled`)}
                          title={`Cancel`}
                          className={`p-1.5 text-slate-400 hover:text-red-600 bg-slate-50 hover:bg-red-50 rounded-lg transition-all`}
                        >
                          <Qc className={`w-3.5 h-3.5`} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {I.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className={`p-12 text-center text-slate-500 font-bold uppercase tracking-widest text-xs`}
                  >{`No estimations found.`}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {u && (
        <div
          className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[110] flex items-center justify-center p-4 overflow-y-auto`}
        >
          <div
            className={`bg-white w-full max-w-4xl rounded-[2rem] shadow-xl overflow-y-auto max-h-[90vh] my-auto`}
          >
            <div
              className={`p-6 border-b border-slate-50 flex items-center justify-between bg-[#0050A0]/[0.01]`}
            >
              <h2
                className={`text-xl font-black text-slate-900`}
              >{`Create Estimation`}</h2>
              <button
                onClick={() => d(!1)}
                className={`p-2 hover:bg-slate-50 rounded-lg`}
              >
                {<Component_md className={`w-5 h-5`} />}
              </button>
            </div>
            <div className={`p-6 space-y-6`}>
              <div className={`grid grid-cols-1 gap-4`}>
                <div className={`space-y-2`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                  >{`Select Customer *`}</label>
                  <select
                    required={!0}
                    value={C.customerId}
                    onChange={D}
                    className={`input-field`}
                  >
                    <option value={``}>{`Select...`}</option>
                    {o.map((e) => (
                      <option value={e._id} key={e._id}>
                        {e.name}
                        {` - `}
                        {e.phone}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className={`space-y-2`}>
                <div className={`flex items-center justify-between`}>
                  <label
                    className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                  >{`Products`}</label>
                  <button
                    type={`button`}
                    onClick={O}
                    className={`text-[10px] font-bold text-[#0050A0] uppercase tracking-wider hover:underline flex items-center gap-1`}
                  >
                    <Component_fu className={`w-3 h-3`} />
                    {` Add Product`}
                  </button>
                </div>
                {C.items.length === 0 ? (
                  <div
                    className={`p-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200`}
                  >
                    <Pu className={`w-8 h-8 text-slate-300 mx-auto mb-2`} />
                    <p
                      className={`text-xs text-slate-500 font-bold uppercase tracking-widest`}
                    >{`No products added yet`}</p>
                  </div>
                ) : (
                  <div className={`space-y-3`}>
                    {C.items.map((e, t) => (
                      <div
                        className={`flex items-end gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100`}
                        key={t}
                      >
                        <div className={`flex-1 space-y-1`}>
                          <label
                            className={`text-[9px] font-bold text-slate-500 uppercase ml-1`}
                          >{`Product`}</label>
                          <select
                            required={!0}
                            value={e.product}
                            onChange={(e) => k(t, `product`, e.target.value)}
                            className={`input-field bg-white py-2`}
                          >
                            <option
                              value={``}
                            >{`Select Inventory Item...`}</option>
                            {n.map((e) => (
                              <option
                                value={e._id}
                                disabled={e.quantity <= 0}
                                key={e._id}
                              >
                                {e.productName}
                                {` (`}
                                {e.quantity}
                                {` `}
                                {e.uom}
                                {` left)`}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className={`w-24 space-y-1`}>
                          <label
                            className={`text-[9px] font-bold text-slate-500 uppercase ml-1`}
                          >{`Qty`}</label>
                          <input
                            type={`number`}
                            required={!0}
                            min={`1`}
                            value={e.quantity}
                            onChange={(e) =>
                              k(t, `quantity`, Number(e.target.value))
                            }
                            className={`input-field bg-white py-2`}
                          />
                        </div>
                        <div className={`w-32 space-y-1`}>
                          <label
                            className={`text-[9px] font-bold text-slate-500 uppercase ml-1`}
                          >{`Price (₹)`}</label>
                          <input
                            type={`number`}
                            required={!0}
                            min={`0`}
                            value={e.price}
                            onChange={(e) =>
                              k(t, `price`, Number(e.target.value))
                            }
                            className={`input-field bg-white py-2`}
                          />
                        </div>
                        <button
                          type={`button`}
                          onClick={() => A(t)}
                          className={`p-2 mb-1 text-red-500 hover:bg-red-50 rounded-lg`}
                        >
                          <Ju className={`w-4 h-4`} />
                        </button>
                      </div>
                    ))}
                    <div
                      className={`flex justify-end p-4 bg-slate-50 rounded-xl mt-2`}
                    >
                      <div className={`text-right`}>
                        <p
                          className={`text-[10px] font-black text-slate-500 uppercase tracking-widest`}
                        >{`Total Amount`}</p>
                        <p className={`text-xl font-black text-[#0050A0]`}>
                          {`₹`}
                          {j().toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className={`space-y-2`}>
                <label
                  className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                >{`Notes`}</label>
                <textarea
                  value={C.notes}
                  onChange={(e) =>
                    w({
                      ...C,
                      notes: e.target.value,
                    })
                  }
                  className={`input-field h-20`}
                />
              </div>
              <div className={`flex gap-4 pt-4 border-t border-slate-100`}>
                <button
                  type={`button`}
                  onClick={(e) => M(e, `Draft`)}
                  disabled={m}
                  className={`btn-secondary flex-1 justify-center rounded-xl bg-white`}
                >{`Save as Draft`}</button>
                <button
                  type={`button`}
                  onClick={(e) => M(e, `Finalized`)}
                  disabled={m}
                  className={`btn-primary flex-1 justify-center rounded-xl bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20`}
                >
                  {m ? (
                    <Hl className={`w-5 h-5 animate-spin`} />
                  ) : (
                    `Finalize & Deduct Stock`
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {g && (
        <div
          className={`fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto ${y ? `opacity-0 pointer-events-none` : ``}`}
        >
          <div
            className={`bg-slate-100 w-full max-w-5xl rounded-[2rem] shadow-2xl my-auto overflow-hidden flex flex-col max-h-[90vh]`}
          >
            <div
              className={`p-4 bg-white border-b flex justify-between items-center z-10 shrink-0`}
            >
              <h3
                className={`font-black text-slate-800 text-lg`}
              >{`Estimate Preview`}</h3>
              <div className={`flex gap-2`}>
                {!y && (
                  <button
                    onClick={F}
                    className={`btn-primary py-2 px-4 flex items-center gap-2`}
                  >
                    <Component_fl className={`w-4 h-4`} />
                    {` Download PDF`}
                  </button>
                )}
                {!y && (
                  <button
                    onClick={() => _(null)}
                    className={`p-2 hover:bg-slate-100 rounded-lg text-slate-500`}
                  >
                    {<Component_md className={`w-5 h-5`} />}
                  </button>
                )}
              </div>
            </div>
            <div
              className={`p-8 overflow-y-auto custom-scrollbar flex-1 flex justify-center bg-slate-100`}
            >
              <div className={`shadow-lg bg-white`}>
                {<Component_jve ref={x} estimation={g} />}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default Estimations;
