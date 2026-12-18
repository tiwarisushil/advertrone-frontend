import { API_BASE } from "./backend.js";
import {
  useAuth,
  useNavigate,
  React,
  axios,
  Y,
  x9,
  I9,
  E9,
  Sd,
  J,
  Hl,
  nd as Component_nd,
  id as Component_id,
  Ju,
  fu as Component_fu,
  Su,
  cd as Component_cd,
  El,
  vu as Component_vu,
  L9,
  R9,
  Mc,
  bc as Component_bc,
  uu as Component_uu,
  Jl,
  Xl,
  il as Component_il,
  Bu,
  Ru,
  Ec,
  md as Component_md,
  kd as Component_kd,
  bl as Component_bl,
  fl as Component_fl,
  Wc,
  Pc,
  Ld,
  Iu,
  gd as Component_gd,
  Oc,
  Ku,
  cl as Component_cl,
  Dd,
} from "./shared.jsx";
const Contacts = () => {
  let { user: e } = useAuth(),
    t = e?.role === `admin`,
    n = useNavigate(),
    [r, i] = React.useState([]),
    [a, o] = React.useState(!0),
    [s, c] = React.useState(``),
    [l, u] = React.useState(``),
    [d, f] = React.useState(1),
    [p, m] = React.useState(0),
    [h, g] = React.useState(1),
    [_, y] = React.useState(!1),
    b = React.useRef(null),
    [x, S] = React.useState({
      status: `All`,
      subStatus: `All`,
      assignment: `All`,
      monthlyBill: `All`,
      source: `All`,
      fromDate: ``,
      toDate: ``,
    }),
    [C, w] = React.useState({
      key: `createdAt`,
      direction: `desc`,
    }),
    [T, E] = React.useState(!1),
    [D, O] = React.useState(!1),
    [k, A] = React.useState(!1),
    [j, M] = React.useState([]),
    [N, P] = React.useState([]),
    [F, I] = React.useState([]),
    [ee, te] = React.useState([]),
    [L, R] = React.useState(``),
    [z, ne] = React.useState(`manual`),
    [re, B] = React.useState(`10`),
    [ie, ae] = React.useState(!1),
    [oe, V] = React.useState(!1),
    [se, ce] = React.useState(null),
    [H, U] = React.useState({
      callingStatus: ``,
      subStatus: ``,
      remarks: ``,
      callBackDate: ``,
      callBackTime: ``,
    }),
    [le, ue] = React.useState(`project`),
    [de, fe] = React.useState([]),
    [W, G] = React.useState({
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
      assignedTo: ``,
    }),
    [pe, me] = React.useState(!1),
    [he, ge] = React.useState({
      name: ``,
      phone: ``,
      email: ``,
      consumerNumber: ``,
      address: ``,
      monthlyBill: `Below 1800 rs`,
      callingStatus: ``,
      subStatus: ``,
      remarks: ``,
      source: `Direct`,
      referredByStaff: ``,
      referredByCustomer: ``,
      paymentMode: `Direct`,
    }),
    [_e, ve] = React.useState([]),
    [ye, be] = React.useState(``),
    [xe, Se] = React.useState({
      isOpen: !1,
      title: ``,
      message: ``,
      onConfirm: () => {},
    }),
    Ce = async () => {
      try {
        let n = {
            headers: {
              Authorization: `Bearer ${e.token}`,
            },
          },
          r = `${API_BASE}`,
          [i, a] = await Promise.all([
            axios.get(`${r}/staff`, n),
            axios
              .get(`${r}/staff/districts`, n)
              .catch(() => axios.get(`${r}/districts`, n)),
          ]);
        (I(i.data), a.data?.length && fe(a.data));
        let o = (Array.isArray(i.data) ? i.data : []).filter(
          (e) => e.status === `active`,
        );
        if ((P(o.filter((e) => e.role === `telecaller`)), t)) {
          let e = await axios.get(`${API_BASE}/leads`, n);
          te(e.data);
        }
      } catch (e) {
        (console.error(e), Y.error(`Failed to load static data`));
      }
    },
    we = async () => {
      try {
        o(!0);
        let t = {
            headers: {
              Authorization: `Bearer ${e.token}`,
            },
          },
          n = new URLSearchParams({
            page: d,
            limit: 50,
            search: s,
            telecallerSearchTerm: l,
            status: x.status,
            subStatus: x.subStatus,
            assignment: x.assignment,
            monthlyBill: x.monthlyBill,
            source: x.source,
            fromDate: x.fromDate,
            toDate: x.toDate,
            sortBy: C.key,
            sortDir: C.direction,
          }),
          r = await axios.get(`${API_BASE}/contacts?${n.toString()}`, t);
        (i(r.data.contacts || []),
          m(r.data.totalContacts || 0),
          g(r.data.totalPages || 1));
      } catch (e) {
        (console.error(e), Y.error(`Failed to load contacts`));
      } finally {
        o(!1);
      }
    };
  (React.useEffect(() => {
    Ce();
  }, []),
    React.useEffect(() => {
      let e = setTimeout(() => {
        we();
      }, 300);
      return () => clearTimeout(e);
    }, [d, s, l, x, C]),
    React.useEffect(() => {
      let e = (e) => {
        b.current && !b.current.contains(e.target) && y(!1);
      };
      return (
        document.addEventListener(`mousedown`, e),
        () => document.removeEventListener(`mousedown`, e)
      );
    }, []));
  let Te = (e) => {
      ge({
        ...he,
        [e.target.name]: e.target.value,
      });
    },
    Ee = async (t) => {
      (t.preventDefault(), me(!0));
      let n = Y.loading(`Adding contact...`);
      try {
        let t = {
            headers: {
              Authorization: `Bearer ${e.token}`,
            },
          },
          { data: r } = await axios.post(`${API_BASE}/contacts`, he, t);
        (Y.success(`Contact Added!`, {
          id: n,
        }),
          i((e) => [r, ...e]),
          E(!1),
          ge({
            name: ``,
            phone: ``,
            email: ``,
            address: ``,
            monthlyBill: `Below 1800 rs`,
            callingStatus: ``,
            subStatus: ``,
            remarks: ``,
            source: `Direct`,
            referredByStaff: ``,
            referredByCustomer: ``,
            paymentMode: `Direct`,
          }));
      } catch (e) {
        let t = e.response?.data?.message || e.message;
        Y.error(`Failed to add contact: ` + t, {
          id: n,
        });
      } finally {
        me(!1);
      }
    },
    De = (e) => {
      let t = e.target.files[0];
      if (!t) return;
      be(t.name);
      let n = new FileReader();
      ((n.onload = (e) => {
        try {
          let t = x9(new Uint8Array(e.target.result), {
              type: `array`,
            }),
            n = t.SheetNames[0],
            r = t.Sheets[n],
            i = I9.sheet_to_json(r, {
              header: 1,
            });
          if (i.length < 2) {
            Y.error(`File appears to be empty or missing headers`);
            return;
          }
          let a = Array.from(i[0] || []).map((e) =>
              String(e || ``)
                .trim()
                .toLowerCase(),
            ),
            o = a.findIndex(
              (e) =>
                e &&
                (e === `full_name` ||
                  e === `name` ||
                  e === `full name` ||
                  e === `customer` ||
                  e === `customer name`),
            );
          o === -1 &&
            (o = a.findIndex(
              (e) =>
                e &&
                e.includes(`name`) &&
                !e.includes(`ad_name`) &&
                !e.includes(`adset_name`) &&
                !e.includes(`campaign_name`) &&
                !e.includes(`form_name`),
            ));
          let s = a.findIndex(
            (e) =>
              e &&
              (e === `phone_number` ||
                e === `phone` ||
                e === `mobile` ||
                e === `contact number` ||
                e === `whatsapp`),
          );
          s === -1 &&
            (s = a.findIndex(
              (e) =>
                e &&
                (e.includes(`phone`) ||
                  e.includes(`mobile`) ||
                  e.includes(`number`) ||
                  e.includes(`contact`)),
            ));
          let c = a.findIndex((e) => e && e === `address`);
          (c === -1 &&
            (c = a.findIndex((e) => e && (e === `city` || e === `location`))),
            c === -1 &&
              (c = a.findIndex(
                (e) =>
                  e &&
                  (e === `zip_code` ||
                    e === `zipcode` ||
                    e === `pincode` ||
                    e === `pin code`),
              )),
            c === -1 &&
              (c = a.findIndex(
                (e) =>
                  e &&
                  (e.includes(`address`) ||
                    e.includes(`location`) ||
                    e.includes(`city`)),
              )),
            c === -1 &&
              (c = a.findIndex(
                (e) => e && (e.includes(`zip`) || e.includes(`pin`)),
              )));
          let l = a.findIndex(
              (e) =>
                e &&
                (e === `monthly bill` ||
                  e === `e-bill` ||
                  e === `bill` ||
                  e.includes(`बिजली_बिल`) ||
                  e.includes(`bill`)),
            ),
            u = a.findIndex(
              (e) =>
                e &&
                (e === `email` ||
                  e === `email_address` ||
                  e === `mail` ||
                  e.includes(`email`)),
            ),
            d = a.findIndex(
              (e) =>
                e &&
                (e.includes(`calling status`) ||
                  e.includes(`calling_status`) ||
                  e === `calling status`),
            ),
            f = a.findIndex(
              (e) =>
                e &&
                (e.includes(`sub status`) ||
                  e.includes(`sub_status`) ||
                  e === `substatus`),
            ),
            p = a.findIndex(
              (e) => e && (e.includes(`remark`) || e === `remarks`),
            );
          if (
            (o === -1 && (o = 0),
            s === -1 && (s = a.length > 1 ? 1 : -1),
            o === -1 || s === -1 || o === s)
          ) {
            Y.error(
              `Could not auto-detect Name and Phone columns. Please ensure your file has columns representing Name and Phone/Mobile.`,
            );
            return;
          }
          let m = [];
          for (let e = 1; e < i.length; e++) {
            let t = i[e];
            if (!t || t.length === 0) continue;
            let n = o !== -1 && t[o] ? String(t[o]).trim() : ``,
              r = s !== -1 && t[s] ? String(t[s]).trim() : ``,
              a = u !== -1 && t[u] ? String(t[u]).trim() : ``,
              h = c !== -1 && t[c] ? String(t[c]).trim() : ``,
              g = d !== -1 && t[d] ? String(t[d]).trim() : ``,
              _ = f !== -1 && t[f] ? String(t[f]).trim() : ``,
              v = p !== -1 && t[p] ? String(t[p]).trim() : ``,
              y = `0-1000`,
              b = [`Below 1800 rs`, `1800- 3000`, `3000-5000`, `Above 5000`];
            if (l !== -1 && t[l]) {
              let e = String(t[l]).trim();
              b.includes(e) && (y = e);
            }
            n &&
              r &&
              m.push({
                name: n,
                phone: r,
                email: a,
                address: h,
                monthlyBill: y,
                callingStatus: g,
                subStatus: _,
                remarks: v,
              });
          }
          m.length === 0
            ? Y.error(`No valid rows found (Name & Phone are required)`)
            : (ve(m), Y.success(`${m.length} contacts parsed successfully!`));
        } catch (e) {
          (console.error(e), Y.error(`Failed to parse file: ` + e.message));
        }
      }),
        n.readAsArrayBuffer(t),
        (e.target.value = ``));
    },
    Oe = () => {
      let e = [
          [`Name`, `Phone`, `Email`, `Address`, `Monthly Bill`, `Remarks`],
        ],
        t = [
          [
            `Sushil Kumar`,
            `9876543210`,
            `sushil@example.com`,
            `123, Eco Street, Jaipur, Rajasthan`,
            `1001-3000`,
            `Interested in 5kW solar system`,
          ],
          [
            `Amit Sharma`,
            `9123456789`,
            `amit@example.com`,
            `456, Solar Sector, Noida, UP`,
            `Below 1800 rs`,
            `Call back tomorrow morning`,
          ],
        ],
        n = [...e, ...t];
      try {
        let e = I9.book_new(),
          t = I9.aoa_to_sheet(n);
        ((t[`!cols`] = [
          {
            wch: 20,
          },
          {
            wch: 15,
          },
          {
            wch: 25,
          },
          {
            wch: 40,
          },
          {
            wch: 15,
          },
          {
            wch: 35,
          },
        ]),
          I9.book_append_sheet(e, t, `Contacts Template`),
          E9(e, `sample_contacts.xlsx`),
          Y.success(`Excel template downloaded successfully!`));
      } catch (e) {
        (console.error(e), Y.error(`Failed to generate template Excel file`));
      }
    },
    ke = async () => {
      if (_e.length === 0) return;
      me(!0);
      let t = Y.loading(`Uploading ${_e.length} contacts...`);
      try {
        let n = {
          headers: {
            Authorization: `Bearer ${e.token}`,
          },
        };
        (await axios.post(`${API_BASE}/contacts/bulk`, _e, n),
          Y.success(`All contacts uploaded successfully!`, {
            id: t,
          }),
          we(),
          O(!1),
          ve([]),
          be(``));
      } catch (e) {
        let n = e.response?.data?.message || e.message;
        Y.error(`Failed to upload contacts: ` + n, {
          id: t,
        });
      } finally {
        me(!1);
      }
    },
    Ae = (t) => {
      Se({
        isOpen: !0,
        title: `Delete Contact?`,
        message: `Are you sure you want to delete this contact? This action cannot be undone.`,
        onConfirm: async () => {
          me(!0);
          let n = Y.loading(`Deleting contact...`);
          try {
            let r = {
              headers: {
                Authorization: `Bearer ${e.token}`,
              },
            };
            (await axios.delete(`${API_BASE}/contacts/${t}`, r),
              Y.success(`Contact deleted`, {
                id: n,
              }),
              we());
          } catch (e) {
            let t = e.response?.data?.message || e.message;
            Y.error(`Failed to delete contact: ` + t, {
              id: n,
            });
          } finally {
            me(!1);
          }
        },
      });
    },
    je = () => {
      j.length !== 0 &&
        Se({
          isOpen: !0,
          title: `Delete Selected Contacts?`,
          message: `Are you sure you want to delete ${j.length} contacts? This action cannot be undone.`,
          onConfirm: async () => {
            me(!0);
            let t = Y.loading(`Deleting contacts...`);
            try {
              let n = {
                headers: {
                  Authorization: `Bearer ${e.token}`,
                },
                data: {
                  contactIds: j,
                },
              };
              (await axios.delete(`${API_BASE}/contacts/bulk`, n),
                Y.success(`${j.length} contacts deleted`, {
                  id: t,
                }),
                M([]),
                we());
            } catch (e) {
              let n = e.response?.data?.message || e.message;
              Y.error(`Failed to delete contacts: ` + n, {
                id: t,
              });
            } finally {
              me(!1);
            }
          },
        });
    },
    Me = () => {
      (j.length > 0 ? ne(`manual`) : ne(`auto`), B(`10`), R(``), A(!0));
    },
    Ne = async (t) => {
      let n = {
          headers: {
            Authorization: `Bearer ${e.token}`,
          },
        },
        r = new URLSearchParams({
          fetchAll: `true`,
          search: s,
          status: x.status,
          subStatus: x.subStatus,
          assignment: t,
          monthlyBill: x.monthlyBill,
          source: x.source,
          fromDate: x.fromDate,
          toDate: x.toDate,
        });
      t !== `Unassigned` && l && r.set(`telecallerSearchTerm`, l);
      let i = await axios.get(`${API_BASE}/contacts?${r.toString()}`, n);
      return Array.isArray(i.data) ? i.data : [];
    },
    Pe = async (t) => {
      t.preventDefault();
      let n = L === `unassign` ? null : L || null,
        r = z === `auto`;
      if (r && !n) {
        Y.error(`Choose a telecaller to assign unassigned leads`);
        return;
      }
      let i = [],
        a = !1;
      if (
        (z === `manual`
          ? (i = j)
          : z === `all_filtered`
            ? (i = (await Ne(x.assignment))
                .slice(0, parseInt(re, 10) || 0)
                .map((e) => e._id))
            : r &&
              ((a = !0),
              (i = (await Ne(`Unassigned`))
                .filter((e) => !e.assignedTo)
                .slice(0, parseInt(re, 10) || 0)
                .map((e) => e._id))),
        i.length === 0)
      ) {
        Y.error(
          z === `manual`
            ? `No contacts selected`
            : z === `all_filtered`
              ? `No filtered contacts matching current parameters`
              : `No unassigned contacts available to assign`,
        );
        return;
      }
      me(!0);
      let o = Y.loading(`Assigning contacts...`);
      try {
        let t = {
          headers: {
            Authorization: `Bearer ${e.token}`,
          },
        };
        (await axios.patch(
          `${API_BASE}/contacts/assign`,
          {
            contactIds: i,
            assignedTo: n,
            onlyUnassigned: a,
          },
          t,
        ),
          Y.success(`Assignment updated successfully!`, {
            id: o,
          }),
          we(),
          M([]),
          A(!1),
          R(``));
      } catch (e) {
        let t = e.response?.data?.message || e.message;
        Y.error(`Failed to assign contacts: ` + t, {
          id: o,
        });
      } finally {
        me(!1);
      }
    },
    Fe = async (t) => {
      if ((t.preventDefault(), !se)) return;
      let n =
        H.subStatus === `Call Back` ||
        H.subStatus === `Meeting Scheduled` ||
        H.callingStatus === `Meeting Scheduled`;
      if (n && (!H.callBackDate || !H.callBackTime)) {
        Y.error(
          `Please select both ${H.subStatus === `Call Back` ? `callback` : `meeting`} date and time`,
        );
        return;
      }
      me(!0);
      let r = Y.loading(`Updating status...`);
      try {
        let t = {
            headers: {
              Authorization: `Bearer ${e.token}`,
            },
          },
          a = {
            callingStatus: H.callingStatus,
            subStatus: H.subStatus,
            remarks: H.remarks,
          };
        n && (a.callBackDate = new Date(`${H.callBackDate}T${H.callBackTime}`));
        let { data: o } = await axios.patch(
          `${API_BASE}/contacts/${se._id}`,
          a,
          t,
        );
        (Y.success(`Contact updated successfully!`, {
          id: r,
        }),
          i((e) =>
            e.map((e) =>
              e._id === se._id
                ? {
                    ...e,
                    ...o,
                  }
                : e,
            ),
          ),
          ae(!1),
          ce(null));
      } catch (e) {
        let t = e.response?.data?.message || e.message;
        Y.error(`Failed to update contact: ` + t, {
          id: r,
        });
      } finally {
        me(!1);
      }
    },
    Ie = async (t) => {
      if ((t.preventDefault(), !se)) return;
      me(!0);
      let n = Y.loading(`Converting to Lead...`);
      try {
        let t = {
            headers: {
              Authorization: `Bearer ${e.token}`,
            },
          },
          { data: r } = await axios.post(
            `${API_BASE}/contacts/${se._id}/convert`,
            W,
            t,
          );
        (Y.success(r.message || `Lead created and Contact converted!`, {
          id: n,
        }),
          Sd());
        let a = Math.max(0, p - 1),
          o = Math.max(1, Math.ceil(a / 50));
        (i((e) => e.filter((e) => e._id !== se._id)),
          m(a),
          V(!1),
          ce(null),
          d > o ? f(o) : we());
      } catch (e) {
        let t = e.response?.data?.message || e.message;
        Y.error(`Failed to convert contact: ` + t, {
          id: n,
        });
      } finally {
        me(!1);
      }
    },
    Le = (e) => {
      if ((ce(e), e.subStatus === `Call Back` && e.callBackDate)) {
        let t = new Date(e.callBackDate);
        U({
          callingStatus: e.callingStatus || ``,
          subStatus: e.subStatus || ``,
          remarks: ``,
          callBackDate: t.toISOString().split(`T`)[0],
          callBackTime: t.toTimeString().slice(0, 5),
        });
      } else
        U({
          callingStatus: e.callingStatus || ``,
          subStatus: e.subStatus || ``,
          remarks: ``,
          callBackDate: ``,
          callBackTime: ``,
        });
      ae(!0);
    },
    Re = (e) => {
      (ce(e),
        G({
          name: e.name || ``,
          email: e.email || ``,
          consumerNumber: e.consumerNumber || ``,
          phone: e.phone || ``,
          address: e.address || ``,
          district: ``,
          solarCapacity: ``,
          roofType: `RCC`,
          propertyType: `Residential`,
          quotationAmount: ``,
          technicalRemarks: ``,
          companyName: ``,
          companyAddress: ``,
          gstNumber: ``,
          remarks: e.remarks || ``,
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
          assignedTo: ``,
        }),
        ue(`project`),
        V(!0));
    },
    ze = (e) => {
      let t = e.target.files[0];
      if (t) {
        let e = new FileReader();
        ((e.onloadend = () => {
          G((t) => ({
            ...t,
            personalInfo: {
              ...t.personalInfo,
              profileImage: e.result,
            },
          }));
        }),
          e.readAsDataURL(t));
      }
    },
    Be = (e) => {
      e.target.checked ? M(r.map((e) => e._id)) : M([]);
    },
    Ve = (e) => {
      M((t) => (t.includes(e) ? t.filter((t) => t !== e) : [...t, e]));
    },
    He = (e) => {
      let t = `asc`;
      (C.key === e && C.direction === `asc` && (t = `desc`),
        w({
          key: e,
          direction: t,
        }));
    },
    Ue =
      (x.status === `All` ? 0 : 1) +
      (x.assignment === `All` ? 0 : 1) +
      (x.monthlyBill === `All` ? 0 : 1) +
      (x.source === `All` ? 0 : 1) +
      +!!x.fromDate +
      +!!x.toDate,
    We = d * 50,
    Ge = We - 50;
  return (
    React.useEffect(() => {
      f(1);
    }, [s, x]),
    a ? (
      <div className={`flex flex-col items-center justify-center h-64 gap-4`}>
        <Hl className={`w-8 h-8 text-[#0050A0] animate-spin`} />
        <p
          className={`text-xs font-black text-slate-600 uppercase tracking-widest`}
        >{`Loading Overall Leads...`}</p>
      </div>
    ) : (
      <div
        className={`space-y-6 lg:space-y-8 animate-in fade-in duration-500 pb-28 relative`}
      >
        <div
          className={`flex flex-col md:flex-row md:items-center justify-between gap-4`}
        >
          <div>
            <h1 className={`text-2xl font-black text-slate-900 tracking-tight`}>
              {t ? `Overall Leads Directory` : `My Overall Leads`}
            </h1>
            <p className={`text-slate-600 text-sm font-bold`}>
              {t
                ? `Manage calling databases, bulk import excel sheets and assign tasks`
                : `Call clients, update logs, and convert prospective databases to leads`}
            </p>
          </div>
          {t && (
            <div className={`flex items-center gap-3`}>
              <button
                onClick={() => O(!0)}
                className={`btn-secondary flex items-center gap-2 self-start md:self-center`}
              >
                <Component_nd className={`w-4 h-4`} />
                {`Bulk Import (Excel/CSV)`}
              </button>
              <button
                onClick={Me}
                className={`btn-secondary flex items-center gap-2 self-start md:self-center`}
              >
                <Component_id className={`w-4 h-4`} />
                {`Assign to staff`}
              </button>
              {j.length > 0 && (
                <button
                  onClick={je}
                  className={`bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 px-4 py-2.5 rounded-xl font-bold transition-all text-xs uppercase tracking-wider flex items-center gap-2 self-start md:self-center`}
                >
                  <Ju className={`w-4 h-4`} />
                  {`Delete Selected (`}
                  {j.length}
                  {`)`}
                </button>
              )}
              <button
                onClick={() => E(!0)}
                className={`btn-primary flex items-center gap-2 self-start md:self-center shadow-lg shadow-[#0050A0]/10`}
              >
                <Component_fu className={`w-4 h-4`} />
                {`Add Overall Lead`}
              </button>
            </div>
          )}
        </div>
        <div
          className={`glass-card p-4 flex flex-col lg:flex-row items-center gap-4`}
        >
          <div className={`relative flex-1 w-full`}>
            <Su
              className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500`}
            />
            <input
              type={`text`}
              placeholder={`Search by name, phone or address...`}
              value={s}
              onChange={(e) => c(e.target.value)}
              className={`input-field pl-10`}
            />
          </div>
          {t && (
            <div className={`relative flex-1 w-full`}>
              <Component_cd
                className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500`}
              />
              <input
                type={`text`}
                placeholder={`Search by manager name...`}
                value={l}
                onChange={(e) => {
                  (u(e.target.value), f(1));
                }}
                className={`input-field pl-10 w-full`}
              />
            </div>
          )}
          <div className={`relative w-full lg:w-auto`} ref={b}>
            <button
              onClick={() => y(!_)}
              className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border transition-all text-xs font-bold uppercase tracking-wider w-full lg:w-auto ${Ue > 0 ? `bg-[#0050A0]/5 border-[#0050A0] text-[#0050A0]` : `bg-white border-slate-200 text-slate-600 hover:border-slate-400`}`}
            >
              <El className={`w-4 h-4`} />
              {`Filters`}
              {Ue > 0 && (
                <span
                  className={`w-5 h-5 bg-[#0050A0] text-white rounded-full flex items-center justify-center text-[10px]`}
                >
                  {Ue}
                </span>
              )}
            </button>
            {_ && (
              <div
                className={`absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 p-6 animate-in zoom-in-95 duration-200`}
              >
                <div className={`flex items-center justify-between mb-6`}>
                  <h3
                    className={`font-bold text-slate-900`}
                  >{`Refine Results`}</h3>
                  <button
                    onClick={() => {
                      (S({
                        status: `All`,
                        subStatus: `All`,
                        assignment: `All`,
                        monthlyBill: `All`,
                        source: `All`,
                        fromDate: ``,
                        toDate: ``,
                      }),
                        y(!1));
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
                    >{`Calling Status`}</label>
                    <select
                      value={x.status}
                      onChange={(e) =>
                        S({
                          ...x,
                          status: e.target.value,
                        })
                      }
                      className={`input-field bg-slate-50 border-none w-full`}
                    >
                      <option value={`All`}>{`All Calling Statuses`}</option>
                      {L9.map((e) => (
                        <option value={e} key={e}>
                          {e}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className={`space-y-2`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                    >{`Sub Status`}</label>
                    <select
                      value={x.subStatus}
                      onChange={(e) =>
                        S({
                          ...x,
                          subStatus: e.target.value,
                        })
                      }
                      className={`input-field bg-slate-50 border-none w-full`}
                    >
                      <option value={`All`}>{`All Sub Statuses`}</option>
                      {R9.map((e) => (
                        <option value={e} key={e}>
                          {e}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className={`space-y-2`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                    >{`Assignment`}</label>
                    <select
                      value={x.assignment}
                      onChange={(e) =>
                        S({
                          ...x,
                          assignment: e.target.value,
                        })
                      }
                      className={`input-field bg-slate-50 border-none w-full`}
                    >
                      <option value={`All`}>{`All Overall Leads`}</option>
                      <option value={`Assigned`}>{`Assigned`}</option>
                      <option value={`Unassigned`}>{`Unassigned`}</option>
                    </select>
                  </div>
                  <div className={`space-y-2`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                    >{`Monthly E-Bill`}</label>
                    <select
                      value={x.monthlyBill}
                      onChange={(e) =>
                        S({
                          ...x,
                          monthlyBill: e.target.value,
                        })
                      }
                      className={`input-field bg-slate-50 border-none w-full`}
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
                      value={x.source}
                      onChange={(e) =>
                        S({
                          ...x,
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
                          value={x.fromDate}
                          onChange={(e) =>
                            S({
                              ...x,
                              fromDate: e.target.value,
                            })
                          }
                          className={`input-field text-xs py-2 px-3 bg-slate-50 border-none w-full`}
                        />
                      </div>
                      <div className={`space-y-1`}>
                        <p
                          className={`text-[9px] text-slate-500 font-bold uppercase ml-1`}
                        >{`To`}</p>
                        <input
                          type={`date`}
                          value={x.toDate}
                          onChange={(e) =>
                            S({
                              ...x,
                              toDate: e.target.value,
                            })
                          }
                          className={`input-field text-xs py-2 px-3 bg-slate-50 border-none w-full`}
                        />
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => y(!1)}
                    className={`w-full btn-primary justify-center py-3 text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20 mt-2`}
                  >{`Apply Filters`}</button>
                </div>
              </div>
            )}
          </div>
          <div
            className={`flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100 self-start lg:self-center`}
          >
            <Component_id className={`w-4 h-4 text-[#0050A0]`} />
            <span
              className={`text-[10px] font-black uppercase text-slate-600 tracking-widest`}
            >
              {p}
              {` Overall Leads Found`}
            </span>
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
                  {t && (
                    <th className={`px-4 py-3 w-10 text-center bg-slate-50`}>
                      <input
                        type={`checkbox`}
                        onChange={Be}
                        checked={r.length > 0 && j.length === r.length}
                        disabled={r.length === 0}
                        className={`rounded border-slate-300 text-[#0050A0] focus:ring-[#0050A0] w-4 h-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
                      />
                    </th>
                  )}
                  <th
                    className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50`}
                    onClick={() => He(`name`)}
                  >
                    {`Name `}
                    <Component_bc
                      className={`w-3 h-3 inline-block ml-1 ${C.key === `name` ? `text-[#0050A0]` : `text-slate-300 opacity-50`}`}
                    />
                  </th>
                  <th
                    className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50`}
                    onClick={() => He(`phone`)}
                  >
                    {`Phone `}
                    <Component_bc
                      className={`w-3 h-3 inline-block ml-1 ${C.key === `phone` ? `text-[#0050A0]` : `text-slate-300 opacity-50`}`}
                    />
                  </th>
                  <th
                    className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50`}
                    onClick={() => He(`address`)}
                  >
                    {`Address `}
                    <Component_bc
                      className={`w-3 h-3 inline-block ml-1 ${C.key === `address` ? `text-[#0050A0]` : `text-slate-300 opacity-50`}`}
                    />
                  </th>
                  <th
                    className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50`}
                    onClick={() => He(`monthlyBill`)}
                  >
                    {`E-Bill `}
                    <Component_bc
                      className={`w-3 h-3 inline-block ml-1 ${C.key === `monthlyBill` ? `text-[#0050A0]` : `text-slate-300 opacity-50`}`}
                    />
                  </th>
                  <th
                    className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50`}
                    onClick={() => He(`callingStatus`)}
                  >
                    {`Calling Status `}
                    <Component_bc
                      className={`w-3 h-3 inline-block ml-1 ${C.key === `callingStatus` ? `text-[#0050A0]` : `text-slate-300 opacity-50`}`}
                    />
                  </th>
                  <th
                    className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50`}
                    onClick={() => He(`subStatus`)}
                  >
                    {`Sub Status `}
                    <Component_bc
                      className={`w-3 h-3 inline-block ml-1 ${C.key === `subStatus` ? `text-[#0050A0]` : `text-slate-300 opacity-50`}`}
                    />
                  </th>
                  <th
                    className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50`}
                    onClick={() => He(`assignedTo`)}
                  >
                    {`Assigned To `}
                    <Component_bc
                      className={`w-3 h-3 inline-block ml-1 ${C.key === `assignedTo` ? `text-[#0050A0]` : `text-slate-300 opacity-50`}`}
                    />
                  </th>
                  <th
                    className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50`}
                    onClick={() => He(`source`)}
                  >
                    {`Source `}
                    <Component_bc
                      className={`w-3 h-3 inline-block ml-1 ${C.key === `source` ? `text-[#0050A0]` : `text-slate-300 opacity-50`}`}
                    />
                  </th>
                  <th
                    className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors bg-slate-50`}
                    onClick={() => He(`remarks`)}
                  >
                    {`Remarks `}
                    <Component_bc
                      className={`w-3 h-3 inline-block ml-1 ${C.key === `remarks` ? `text-[#0050A0]` : `text-slate-300 opacity-50`}`}
                    />
                  </th>
                  <th
                    className={`px-4 py-3 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right bg-slate-50`}
                  >{`Action`}</th>
                </tr>
              </thead>
              <tbody className={`divide-y divide-slate-50`}>
                {r.map((e) => (
                  <tr
                    className={`hover:bg-slate-50/50 transition-colors group`}
                    key={e._id}
                  >
                    {t && (
                      <td className={`px-4 py-3.5 text-center`}>
                        <input
                          type={`checkbox`}
                          checked={j.includes(e._id)}
                          onChange={() => Ve(e._id)}
                          title={`Select for assignment`}
                          className={`rounded border-slate-300 text-[#0050A0] focus:ring-[#0050A0] w-4 h-4 cursor-pointer`}
                        />
                      </td>
                    )}
                    <td className={`px-4 py-3.5`}>
                      <div className={`flex items-center gap-3`}>
                        <div
                          className={`w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-xs text-[#0050A0] shrink-0 shadow-sm`}
                        >
                          {e.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div
                            onClick={() => n(`/dashboard/contacts/${e._id}`)}
                            className={`text-xs font-bold text-slate-900 uppercase tracking-tight hover:text-[#0050A0] hover:underline cursor-pointer`}
                          >
                            {e.name}
                          </div>
                          {e.leadId && (
                            <div className={`mt-0.5`}>
                              <span
                                className={`text-[9px] font-black text-[#0050A0] bg-[#0050A0]/10 px-1.5 py-0.5 rounded-md uppercase tracking-widest inline-block`}
                              >
                                {e.leadId}
                              </span>
                            </div>
                          )}
                          <div
                            className={`flex items-center gap-1 text-[9px] text-slate-400 font-bold uppercase mt-0.5`}
                            title={`Creation Details`}
                          >
                            <Mc
                              className={`w-2.5 h-2.5 shrink-0 text-slate-400`}
                            />
                            <span>
                              {new Date(e.createdAt).toLocaleString(`en-GB`, {
                                dateStyle: `short`,
                                timeStyle: `short`,
                              })}
                            </span>
                            {e.createdBy?.name && (
                              <span
                                className={`text-slate-500 font-black text-[8px] px-1.5 py-0.5 bg-slate-100 rounded ml-1 tracking-wider whitespace-nowrap`}
                              >
                                {`BY: `}
                                {e.createdBy.name.split(` `)[0].toUpperCase()}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className={`px-4 py-3.5`}>
                      <div className={`flex flex-col gap-0.5`}>
                        <div
                          className={`flex items-center gap-1.5 text-xs text-slate-600 font-semibold whitespace-nowrap`}
                        >
                          <Component_uu
                            className={`w-3.5 h-3.5 text-slate-400`}
                          />
                          {e.phone}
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
                      </div>
                    </td>
                    <td className={`px-4 py-3.5`}>
                      <div
                        className={`flex items-center gap-1.5 text-xs text-slate-600 font-semibold max-w-[140px] truncate`}
                        title={e.address}
                      >
                        <Xl className={`w-3.5 h-3.5 text-slate-400 shrink-0`} />
                        {e.address}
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
                      <span
                        className={`text-[11px] font-bold text-slate-800 bg-slate-100 px-2 py-1 rounded-md`}
                      >
                        {e.callingStatus || `New`}
                      </span>
                      <div
                        className={`flex items-center gap-1 text-[9px] text-slate-400 font-bold uppercase mt-2`}
                        title={`Last update time`}
                      >
                        <Component_il className={`w-2.5 h-2.5 shrink-0`} />
                        <span>
                          {new Date(e.updatedAt).toLocaleString(`en-GB`, {
                            dateStyle: `short`,
                            timeStyle: `short`,
                          })}
                        </span>
                        {e.updatedBy?.name && (
                          <span
                            className={`text-[#0050A0] font-black text-[8px] px-1.5 py-0.5 bg-slate-50 border border-slate-100 rounded ml-1 tracking-wider whitespace-nowrap`}
                          >
                            {`BY: `}
                            {e.updatedBy.name.split(` `)[0].toUpperCase()}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className={`px-4 py-3.5`}>
                      <span className={`text-[11px] font-bold text-slate-700`}>
                        {e.subStatus || `-`}
                      </span>
                      {e.subStatus === `Call Back` && e.callBackDate && (
                        <div
                          className={`flex items-center gap-1 text-[9px] text-[#0050A0] font-black uppercase mt-1`}
                          title={`Scheduled Callback time`}
                        >
                          <Mc className={`w-2.5 h-2.5 shrink-0`} />
                          <span>
                            {`Callback: `}
                            {new Date(e.callBackDate).toLocaleString(`en-GB`, {
                              dateStyle: `short`,
                              timeStyle: `short`,
                            })}
                          </span>
                        </div>
                      )}
                    </td>
                    <td className={`px-4 py-3.5`}>
                      {e.assignedTo ? (
                        <div
                          className={`flex items-center gap-1 text-slate-600 font-bold text-xs uppercase truncate max-w-[120px] tracking-tight`}
                          title={e.assignedTo.name}
                        >
                          <Component_cd
                            className={`w-3.5 h-3.5 text-slate-400 shrink-0`}
                          />
                          <span>{e.assignedTo.name.split(` `)[0]}</span>
                        </div>
                      ) : (
                        <div
                          className={`flex items-center gap-1 text-slate-400 font-bold text-xs uppercase tracking-tight`}
                        >
                          <Component_cd
                            className={`w-3.5 h-3.5 text-slate-300 shrink-0`}
                          />
                          <span>{`Unassigned`}</span>
                        </div>
                      )}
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
                      <span
                        className={`text-xs font-semibold text-slate-500 italic truncate max-w-[120px] block`}
                        title={e.remarks}
                      >
                        {e.remarks || `No remarks`}
                      </span>
                    </td>
                    <td className={`px-4 py-3.5 text-right`}>
                      <div className={`flex justify-end items-center gap-2`}>
                        <a
                          href={`tel:${e.phone}`}
                          className={`px-2 py-1 bg-sky-50 hover:bg-sky-500 text-sky-700 hover:text-white border border-sky-100 hover:border-sky-300 rounded-lg transition-all font-black text-[9px] uppercase tracking-wider flex items-center gap-1 active:scale-95 shadow-sm`}
                          title={`Call ${e.name}`}
                        >
                          <Component_uu className={`w-2.5 h-2.5`} />
                          {`Call`}
                        </a>
                        {e.status === `Converted` ? (
                          <span
                            className={`px-2 py-1 bg-teal-50 text-teal-700 border border-teal-100 rounded-lg text-[9px] font-black uppercase tracking-wider`}
                          >{`Lead Active`}</span>
                        ) : (
                          <J.Fragment>
                            <button
                              onClick={() => Le(e)}
                              className={`px-2 py-1 bg-slate-50 hover:bg-[#0050A0]/5 text-slate-600 hover:text-[#0050A0] border border-slate-100 rounded-lg transition-all font-black text-[9px] uppercase tracking-wider flex items-center gap-1 active:scale-95`}
                              title={`Update Status / Remarks`}
                            >
                              <Bu className={`w-2.5 h-2.5`} />
                              {`Update`}
                            </button>
                            <button
                              onClick={() => Re(e)}
                              className={`px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-100 rounded-lg transition-all font-black text-[9px] uppercase tracking-wider flex items-center gap-1 active:scale-95`}
                              title={`Convert to Lead`}
                            >
                              <Ru className={`w-2.5 h-2.5`} />
                              {`Convert`}
                            </button>
                          </J.Fragment>
                        )}
                        {t && (
                          <button
                            onClick={() => Ae(e._id)}
                            className={`p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all active:scale-95`}
                            title={`Delete Contact`}
                          >
                            <Ju className={`w-4 h-4`} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {r.length === 0 && (
                  <tr>
                    <td colSpan={t ? 10 : 9} className={`p-20 text-center`}>
                      <Ec className={`w-12 h-12 text-slate-200 mx-auto mb-4`} />
                      <h3
                        className={`text-lg font-bold text-slate-800`}
                      >{`No overall leads found`}</h3>
                      <p
                        className={`text-slate-600 text-sm font-bold uppercase tracking-widest mt-1`}
                      >
                        {t
                          ? `Add a single overall lead or upload a database to start calling`
                          : `No calls assigned to you. Contact admin for list assignments.`}
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {p > 0 && (
            <div
              className={`flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 p-4 bg-white rounded-2xl shadow-sm border border-slate-100`}
            >
              <div
                className={`text-[10px] font-black text-slate-500 uppercase tracking-widest`}
              >
                {`Showing `}
                {Ge + 1}
                {` to `}
                {Math.min(We, p)}
                {` of `}
                {p}
                {` entries`}
              </div>
              <div className={`flex gap-2`}>
                <button
                  onClick={() => f((e) => Math.max(e - 1, 1))}
                  disabled={d === 1}
                  className={`px-4 py-2 text-[10px] font-black text-slate-600 uppercase tracking-widest bg-white border border-slate-200 rounded-xl disabled:opacity-50 hover:bg-[#0050A0] hover:text-white hover:border-[#0050A0] transition-all shadow-sm`}
                >{`Prev`}</button>
                <div
                  className={`flex items-center px-4 text-[10px] font-black text-slate-800 bg-white border border-slate-200 rounded-xl shadow-sm`}
                >
                  {`Page `}
                  {d}
                  {` / `}
                  {h || 1}
                </div>
                <button
                  onClick={() => f((e) => Math.min(e + 1, h))}
                  disabled={d === h || h === 0}
                  className={`px-4 py-2 text-[10px] font-black text-slate-600 uppercase tracking-widest bg-white border border-slate-200 rounded-xl disabled:opacity-50 hover:bg-[#0050A0] hover:text-white hover:border-[#0050A0] transition-all shadow-sm`}
                >{`Next`}</button>
              </div>
            </div>
          )}
        </div>
        {t && j.length > 0 && (
          <div
            className={`fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-xl px-4 z-40 animate-in slide-in-from-bottom-5 duration-300`}
          >
            <div
              className={`backdrop-blur-md bg-white/90 border border-slate-200/80 p-4 rounded-3xl shadow-[0_15px_40px_-5px_rgba(0,0,0,0.15)] flex items-center justify-between gap-4`}
            >
              <div className={`flex items-center gap-2 pl-2`}>
                <span
                  className={`w-2.5 h-2.5 rounded-full bg-[#E07000] animate-pulse`}
                />
                <span
                  className={`text-[10px] font-black uppercase tracking-widest text-slate-700`}
                >
                  {j.length}
                  {` Selected`}
                </span>
              </div>
              <div className={`flex items-center gap-3`}>
                <button
                  onClick={() => M([])}
                  className={`px-4 py-2.5 text-slate-500 hover:text-slate-800 text-[10px] font-black uppercase tracking-widest`}
                >{`Clear`}</button>
                <button
                  onClick={Me}
                  className={`btn-primary px-5 py-2.5 flex items-center gap-2 rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20`}
                >
                  <Component_id className={`w-4 h-4`} />
                  {`Assign staff`}
                </button>
              </div>
            </div>
          </div>
        )}
        {k && (
          <div
            className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto`}
          >
            <div
              className={`bg-white w-full max-w-md rounded-[2rem] md:rounded-[2.5rem] shadow-xl overflow-y-auto max-h-[90vh] my-auto animate-in zoom-in-95 duration-300`}
            >
              <div
                className={`p-8 border-b border-slate-100 bg-[#0050A0]/5 rounded-t-[2.5rem] flex items-center justify-between`}
              >
                <div>
                  <h2
                    className={`text-2xl font-black text-[#0050A0]`}
                  >{`Assign Tasks`}</h2>
                  <p
                    className={`text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1`}
                  >
                    {z === `manual`
                      ? `Assigning ${j.length} contacts manually`
                      : z === `all_filtered`
                        ? `Reassigning up to ${re || 0} filtered contacts (may include already assigned)`
                        : `Assigning up to ${re || 0} unassigned contacts only`}
                  </p>
                </div>
                <button
                  onClick={() => A(!1)}
                  className={`p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-500`}
                >
                  {<Component_md className={`w-6 h-6`} />}
                </button>
              </div>
              <form onSubmit={Pe} className={`p-8 space-y-6`}>
                <div className={`space-y-4`}>
                  <div className={`space-y-2`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Assignment Scope`}</label>
                    <div
                      className={`grid grid-cols-1 gap-2 bg-slate-50 p-2 rounded-2xl border border-slate-100`}
                    >
                      {j.length > 0 ? (
                        <button
                          type={`button`}
                          onClick={() => ne(`manual`)}
                          className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all text-left flex justify-between items-center ${z === `manual` ? `bg-[#0050A0] text-white shadow-sm` : `text-slate-600 hover:bg-white`}`}
                        >
                          <span>{`Selected Contacts Only`}</span>
                          <span>
                            {j.length}
                            {` Selected`}
                          </span>
                        </button>
                      ) : (
                        <button
                          type={`button`}
                          onClick={() => ne(`auto`)}
                          className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all text-left flex justify-between items-center ${z === `auto` ? `bg-[#0050A0] text-white shadow-sm` : `text-slate-600 hover:bg-white`}`}
                        >
                          <span>{`Auto-Assign (Unassigned Only)`}</span>
                          <span>{`Top X`}</span>
                        </button>
                      )}
                      <button
                        type={`button`}
                        onClick={() => ne(`all_filtered`)}
                        className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all text-left flex justify-between items-center ${z === `all_filtered` ? `bg-[#0050A0] text-white shadow-sm` : `text-slate-600 hover:bg-white`}`}
                      >
                        <span>{`All Filtered Contacts (Reassign All)`}</span>
                        <span>
                          {p}
                          {` Total`}
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className={`space-y-1.5`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Select staff member`}</label>
                    <Component_kd
                      required={!0}
                      value={L}
                      onChange={(e) => R(e)}
                      options={[
                        {
                          value: `unassign`,
                          label: `Unassigned (Clear assignment)`,
                        },
                        ...N.map((e) => ({
                          value: e._id,
                          label: `${e.name.toUpperCase()} (${e.email})`,
                        })),
                      ]}
                      placeholder={`-- Choose Manager --`}
                      searchPlaceholder={`Search managers...`}
                    />
                  </div>
                  {z === `manual` && (
                    <div
                      className={`p-4 bg-slate-50/50 rounded-2xl border border-slate-100 space-y-1 animate-in fade-in duration-200`}
                    >
                      <span
                        className={`text-[10px] font-black text-slate-400 uppercase tracking-widest block`}
                      >{`Description`}</span>
                      <p
                        className={`text-[11px] font-bold text-slate-600 leading-relaxed`}
                      >
                        {`Manually assigning `}
                        {j.length}
                        {` contact`}
                        {j.length > 1 ? `s` : ``}
                        {` that you selected using the checkboxes.`}
                      </p>
                    </div>
                  )}
                  {z === `all_filtered` && (
                    <div
                      className={`space-y-1.5 animate-in fade-in slide-in-from-top-1 duration-200`}
                    >
                      <label
                        className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                      >{`Number of Contacts to Reassign *`}</label>
                      <div className={`relative`}>
                        <input
                          type={`number`}
                          required={!0}
                          min={`1`}
                          max={p}
                          value={re}
                          onChange={(e) => B(e.target.value)}
                          placeholder={`e.g. 10`}
                          className={`input-field pr-20`}
                        />
                        <span
                          className={`absolute right-4 top-1/2 -translate-y-1/2 text-[9px] font-black text-slate-400 uppercase tracking-wider`}
                        >
                          {`Max: `}
                          {p}
                        </span>
                      </div>
                    </div>
                  )}
                  {z === `auto` && (
                    <div
                      className={`space-y-1.5 animate-in fade-in slide-in-from-top-1 duration-200`}
                    >
                      <label
                        className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                      >{`Number of Contacts to Assign *`}</label>
                      <div className={`relative`}>
                        <input
                          type={`number`}
                          required={!0}
                          min={`1`}
                          max={p}
                          value={re}
                          onChange={(e) => B(e.target.value)}
                          placeholder={`e.g. 10`}
                          className={`input-field pr-20`}
                        />
                        <span
                          className={`absolute right-4 top-1/2 -translate-y-1/2 text-[9px] font-black text-slate-400 uppercase tracking-wider`}
                        >
                          {`Max: `}
                          {p}
                        </span>
                      </div>
                      <p
                        className={`text-[9px] font-bold text-slate-400 uppercase tracking-wide ml-1`}
                      >
                        {`Assigns the first `}
                        {re || 0}
                        {` unassigned contacts matching current search/filters.`}
                      </p>
                    </div>
                  )}
                </div>
                <div className={`flex gap-4 pt-2`}>
                  <button
                    type={`button`}
                    onClick={() => A(!1)}
                    className={`flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest`}
                  >{`Cancel`}</button>
                  <button
                    type={`submit`}
                    disabled={pe}
                    className={`btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20`}
                  >
                    {pe ? (
                      <Hl className={`w-5 h-5 animate-spin`} />
                    ) : (
                      `Confirm Assignment`
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
        {T && (
          <div
            className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto`}
          >
            <div
              className={`bg-white w-full max-w-md rounded-[2rem] md:rounded-[2.5rem] shadow-xl overflow-y-auto max-h-[90vh] my-auto animate-in zoom-in-95 duration-300`}
            >
              <div
                className={`p-8 border-b border-slate-100 bg-[#0050A0]/5 flex items-center justify-between`}
              >
                <div>
                  <h2
                    className={`text-2xl font-black text-[#0050A0]`}
                  >{`Add Overall Lead`}</h2>
                  <p
                    className={`text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1`}
                  >{`Manual entry`}</p>
                </div>
                <button
                  onClick={() => E(!1)}
                  className={`p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-500`}
                >
                  {<Component_md className={`w-6 h-6`} />}
                </button>
              </div>
              <form onSubmit={Ee} className={`p-8 space-y-6`}>
                <div className={`space-y-4`}>
                  <div className={`space-y-1.5`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Full Name *`}</label>
                    <input
                      type={`text`}
                      name={`name`}
                      required={!0}
                      value={he.name}
                      onChange={Te}
                      className={`input-field`}
                    />
                  </div>
                  <div className={`space-y-1.5`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Phone Number *`}</label>
                    <input
                      type={`text`}
                      name={`phone`}
                      required={!0}
                      value={he.phone}
                      onChange={Te}
                      className={`input-field`}
                    />
                  </div>
                  <div className={`space-y-1.5`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Email Address`}</label>
                    <input
                      type={`email`}
                      name={`email`}
                      value={he.email}
                      onChange={Te}
                      className={`input-field`}
                      placeholder={`e.g. client@example.com`}
                    />
                  </div>
                  <div className={`space-y-1.5`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Consumer No.`}</label>
                    <input
                      type={`text`}
                      name={`consumerNumber`}
                      value={he.consumerNumber}
                      onChange={Te}
                      className={`input-field`}
                      placeholder={`e.g. 123456789012`}
                    />
                  </div>
                  <div className={`space-y-1.5`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Address *`}</label>
                    <textarea
                      name={`address`}
                      required={!0}
                      value={he.address}
                      onChange={Te}
                      className={`input-field h-20 pt-3`}
                    />
                  </div>
                  <div className={`space-y-1.5`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Monthly E-Bill Range *`}</label>
                    <select
                      name={`monthlyBill`}
                      required={!0}
                      value={he.monthlyBill}
                      onChange={Te}
                      className={`input-field`}
                    >
                      <option value={`Below 1800 rs`}>{`Below 1800 rs`}</option>
                      <option value={`1800- 3000`}>{`1800- 3000`}</option>
                      <option value={`3000-5000`}>{`3000-5000`}</option>
                      <option value={`Above 5000`}>{`Above 5000`}</option>
                    </select>
                  </div>
                  <div className={`space-y-1.5`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Calling Status`}</label>
                    <select
                      name={`callingStatus`}
                      value={he.callingStatus}
                      onChange={Te}
                      className={`input-field`}
                    >
                      <option value={``}>{`-- Select --`}</option>
                      {L9.map((e) => (
                        <option value={e} key={e}>
                          {e}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className={`space-y-1.5`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Sub Status`}</label>
                    <select
                      name={`subStatus`}
                      value={he.subStatus}
                      onChange={Te}
                      className={`input-field`}
                    >
                      <option value={``}>{`-- Select --`}</option>
                      {R9.map((e) => (
                        <option value={e} key={e}>
                          {e}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className={`space-y-1.5`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Remarks`}</label>
                    <input
                      type={`text`}
                      name={`remarks`}
                      value={he.remarks}
                      onChange={Te}
                      className={`input-field`}
                    />
                  </div>
                  <div className={`space-y-1.5`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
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
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${he.paymentMode === e ? `border-[#0050A0]` : `border-slate-300 group-hover:border-[#0050A0]`}`}
                          >
                            {he.paymentMode === e && (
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
                            checked={he.paymentMode === e}
                            onChange={(e) =>
                              ge({
                                ...he,
                                paymentMode: e.target.value,
                              })
                            }
                            className={`hidden`}
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className={`space-y-1.5`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Lead Source`}</label>
                    <select
                      name={`source`}
                      value={he.source}
                      onChange={Te}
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
                  {he.source === `Employee Referral` && (
                    <div
                      className={`space-y-1.5 animate-in fade-in slide-in-from-top-1`}
                    >
                      <label
                        className={`text-[10px] font-black text-[#0050A0] uppercase tracking-widest ml-1`}
                      >{`Select Employee`}</label>
                      <Component_kd
                        options={F.map((e) => ({
                          value: e._id,
                          label: `${e.name} (${e.role})`,
                        }))}
                        value={he.referredByStaff}
                        onChange={(e) =>
                          ge({
                            ...he,
                            referredByStaff: e,
                          })
                        }
                        placeholder={`-- Choose Employee --`}
                      />
                    </div>
                  )}
                  {he.source === `Existing Customer Referral` && (
                    <div
                      className={`space-y-1.5 animate-in fade-in slide-in-from-top-1`}
                    >
                      <label
                        className={`text-[10px] font-black text-[#0050A0] uppercase tracking-widest ml-1`}
                      >{`Select Customer / Lead`}</label>
                      <Component_kd
                        options={ee.map((e) => ({
                          value: e._id,
                          label: `${e.name} - ${e.phone}`,
                        }))}
                        value={he.referredByCustomer}
                        onChange={(e) =>
                          ge({
                            ...he,
                            referredByCustomer: e,
                          })
                        }
                        placeholder={`-- Choose Customer --`}
                      />
                    </div>
                  )}
                </div>
                <div className={`flex gap-4 pt-2`}>
                  <button
                    type={`button`}
                    onClick={() => E(!1)}
                    className={`flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest`}
                  >{`Cancel`}</button>
                  <button
                    type={`submit`}
                    disabled={pe}
                    className={`btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20`}
                  >
                    {pe ? (
                      <Hl className={`w-5 h-5 animate-spin`} />
                    ) : (
                      `Confirm Add`
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
        {D && (
          <div
            className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto`}
          >
            <div
              className={`bg-white w-full max-w-xl rounded-[2rem] md:rounded-[2.5rem] shadow-xl overflow-y-auto max-h-[90vh] my-auto animate-in zoom-in-95 duration-300`}
            >
              <div
                className={`p-8 border-b border-slate-100 bg-[#0050A0]/5 flex items-center justify-between`}
              >
                <div>
                  <h2
                    className={`text-2xl font-black text-[#0050A0]`}
                  >{`Bulk Import Overall Leads`}</h2>
                  <p
                    className={`text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1`}
                  >{`Excel (.xlsx) or CSV format`}</p>
                </div>
                <button
                  onClick={() => {
                    (O(!1), ve([]), be(``));
                  }}
                  className={`p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-500`}
                >
                  {<Component_md className={`w-6 h-6`} />}
                </button>
              </div>
              <div className={`p-8 space-y-6`}>
                <div
                  className={`border-2 border-dashed border-slate-200 rounded-3xl p-8 text-center bg-slate-50 hover:bg-slate-100/50 hover:border-[#0050A0] transition-all relative flex flex-col items-center justify-center cursor-pointer group`}
                >
                  <input
                    type={`file`}
                    accept={`.xlsx, .xls, .csv`}
                    onChange={De}
                    className={`absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10`}
                  />
                  <div
                    className={`p-4 bg-white rounded-2xl shadow-sm text-slate-400 group-hover:text-[#0050A0] group-hover:scale-110 transition-all mb-3`}
                  >
                    {<Component_bl className={`w-8 h-8`} />}
                  </div>
                  <h3
                    className={`text-sm font-black text-slate-800 uppercase tracking-tight`}
                  >
                    {ye || `Choose spreadsheet file`}
                  </h3>
                  <p
                    className={`text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1`}
                  >{`Drag and drop or click to browse`}</p>
                </div>
                <div
                  className={`flex items-center justify-between p-4 bg-slate-50 rounded-3xl border border-slate-100`}
                >
                  <div className={`flex items-center gap-3`}>
                    <div
                      className={`p-2.5 bg-emerald-50 rounded-2xl text-emerald-600`}
                    >
                      {<Component_bl className={`w-5 h-5`} />}
                    </div>
                    <div className={`text-left`}>
                      <p
                        className={`text-xs font-black text-slate-800 uppercase tracking-tight`}
                      >{`Need a template?`}</p>
                      <p
                        className={`text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-0.5`}
                      >{`Download the ready-to-use sample sheet`}</p>
                    </div>
                  </div>
                  <button
                    type={`button`}
                    onClick={Oe}
                    className={`px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-100 rounded-2xl transition-all font-black text-[9px] uppercase tracking-wider flex items-center gap-1.5 active:scale-95 shadow-sm`}
                  >
                    <Component_fl className={`w-3.5 h-3.5`} />
                    {`Download Template`}
                  </button>
                </div>
                <div
                  className={`flex items-start gap-3 p-4 bg-[#0050A0]/5 rounded-2xl border border-[#0050A0]/10 text-xs`}
                >
                  <Wc className={`w-5 h-5 text-[#0050A0] shrink-0 mt-0.5`} />
                  <div>
                    <p
                      className={`font-black text-[#0050A0] uppercase tracking-wide`}
                    >{`Dynamic File Upload (Flexible Columns)`}</p>
                    <p className={`text-slate-600 font-medium mt-1`}>
                      {`You can upload `}
                      <strong
                        className={`text-slate-800`}
                      >{`any Excel/CSV file`}</strong>
                      {`. The system will automatically detect the columns representing `}
                      <strong className={`text-slate-800`}>{`Name`}</strong>
                      {`, `}
                      <strong className={`text-slate-800`}>{`Phone`}</strong>
                      {`, and `}
                      <strong className={`text-slate-800`}>{`Address`}</strong>
                      {`. All other custom columns will be combined and saved in the `}
                      <strong className={`text-slate-800`}>{`Remarks`}</strong>
                      {` field.`}
                    </p>
                  </div>
                </div>
                {_e.length > 0 && (
                  <div className={`space-y-3`}>
                    <div className={`flex items-center justify-between px-1`}>
                      <span
                        className={`text-[10px] font-black uppercase text-slate-600 tracking-widest`}
                      >
                        {`Import Preview (`}
                        {_e.length}
                        {` items parsed)`}
                      </span>
                      <button
                        onClick={() => {
                          (ve([]), be(``));
                        }}
                        className={`text-[10px] font-black text-rose-600 uppercase tracking-widest hover:underline`}
                      >{`Clear`}</button>
                    </div>
                    <div
                      className={`max-h-60 overflow-y-auto border border-slate-100 rounded-2xl custom-scrollbar bg-slate-50/50`}
                    >
                      <table
                        className={`w-full text-left text-xs border-collapse`}
                      >
                        <thead>
                          <tr
                            className={`bg-slate-100 sticky top-0 border-b border-slate-200`}
                          >
                            <th
                              className={`p-3 font-bold text-slate-700`}
                            >{`Name`}</th>
                            <th
                              className={`p-3 font-bold text-slate-700`}
                            >{`Phone`}</th>
                            <th
                              className={`p-3 font-bold text-slate-700`}
                            >{`Calling Status`}</th>
                            <th
                              className={`p-3 font-bold text-slate-700`}
                            >{`Sub Status`}</th>
                            <th
                              className={`p-3 font-bold text-slate-700`}
                            >{`Address`}</th>
                            <th
                              className={`p-3 font-bold text-slate-700`}
                            >{`Remarks`}</th>
                          </tr>
                        </thead>
                        <tbody className={`divide-y divide-slate-100`}>
                          {_e.slice(0, 10).map((e, t) => (
                            <tr
                              className={`hover:bg-slate-100/30 transition-colors`}
                              key={t}
                            >
                              <td
                                className={`p-3 font-bold text-slate-800 uppercase`}
                              >
                                {e.name}
                              </td>
                              <td className={`p-3 font-medium text-slate-600`}>
                                {e.phone}
                              </td>
                              <td className={`p-3 font-medium text-slate-600`}>
                                {e.callingStatus || `-`}
                              </td>
                              <td className={`p-3 font-medium text-slate-600`}>
                                {e.subStatus || `-`}
                              </td>
                              <td
                                className={`p-3 font-medium text-slate-600 truncate max-w-[120px]`}
                              >
                                {e.address}
                              </td>
                              <td
                                className={`p-3 font-medium text-slate-500 italic truncate max-w-[120px]`}
                              >
                                {e.remarks || `-`}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {_e.length > 10 && (
                        <div
                          className={`p-3 text-center text-[10px] font-black text-slate-400 bg-slate-100 border-t border-slate-200 uppercase tracking-widest`}
                        >
                          {`And `}
                          {_e.length - 10}
                          {` more rows...`}
                        </div>
                      )}
                    </div>
                  </div>
                )}
                <div className={`flex gap-4 pt-2`}>
                  <button
                    type={`button`}
                    onClick={() => {
                      (O(!1), ve([]), be(``));
                    }}
                    className={`flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest`}
                  >{`Cancel`}</button>
                  <button
                    type={`button`}
                    disabled={pe || _e.length === 0}
                    onClick={ke}
                    className={`btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20 disabled:opacity-50 disabled:pointer-events-none`}
                  >
                    {pe ? (
                      <Hl className={`w-5 h-5 animate-spin`} />
                    ) : (
                      `Confirm Upload`
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        {ie && (
          <div
            className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto`}
          >
            <div
              className={`bg-white w-full max-w-md rounded-[2rem] md:rounded-[2.5rem] shadow-xl overflow-y-auto max-h-[90vh] my-auto animate-in zoom-in-95 duration-300`}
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
                  onClick={() => {
                    (ae(!1), ce(null));
                  }}
                  className={`p-2 hover:bg-slate-50 rounded-lg transition-all text-slate-500`}
                >
                  {<Component_md className={`w-6 h-6`} />}
                </button>
              </div>
              <form onSubmit={Fe} className={`p-8 space-y-6`}>
                <div className={`space-y-4`}>
                  <div className={`space-y-1.5`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Calling Status`}</label>
                    <select
                      value={H.callingStatus}
                      onChange={(e) =>
                        U({
                          ...H,
                          callingStatus: e.target.value,
                        })
                      }
                      className={`input-field bg-white cursor-pointer`}
                    >
                      <option value={``}>{`-- Select --`}</option>
                      {L9.map((e) => (
                        <option value={e} key={e}>
                          {e}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className={`space-y-1.5`}>
                    <label
                      className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                    >{`Sub Status`}</label>
                    <select
                      value={H.subStatus}
                      onChange={(e) =>
                        U({
                          ...H,
                          subStatus: e.target.value,
                        })
                      }
                      className={`input-field bg-white cursor-pointer`}
                    >
                      <option value={``}>{`-- Select --`}</option>
                      {R9.map((e) => (
                        <option value={e} key={e}>
                          {e}
                        </option>
                      ))}
                    </select>
                  </div>
                  {(H.subStatus === `Call Back` ||
                    H.subStatus === `Meeting Scheduled` ||
                    H.callingStatus === `Meeting Scheduled`) && (
                    <div
                      className={`grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-1 duration-200`}
                    >
                      <div className={`space-y-1.5`}>
                        <label
                          className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                        >
                          {H.subStatus === `Call Back` ? `Callback` : `Meeting`}
                          {` Date *`}
                        </label>
                        <input
                          type={`date`}
                          required={!0}
                          min={new Date().toISOString().split(`T`)[0]}
                          value={H.callBackDate}
                          onChange={(e) =>
                            U({
                              ...H,
                              callBackDate: e.target.value,
                            })
                          }
                          className={`input-field`}
                        />
                      </div>
                      <div className={`space-y-1.5`}>
                        <label
                          className={`text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1`}
                        >
                          {H.subStatus === `Call Back` ? `Callback` : `Meeting`}
                          {` Time *`}
                        </label>
                        <input
                          type={`time`}
                          required={!0}
                          value={H.callBackTime}
                          onChange={(e) =>
                            U({
                              ...H,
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
                      value={H.remarks}
                      onChange={(e) =>
                        U({
                          ...H,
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
                    onClick={() => {
                      (ae(!1), ce(null));
                    }}
                    className={`flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest`}
                  >{`Cancel`}</button>
                  <button
                    type={`submit`}
                    disabled={pe}
                    className={`btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-[#0050A0]/20`}
                  >
                    {pe ? (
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
        {oe && (
          <div
            className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto`}
          >
            <div
              className={`bg-white w-full max-w-3xl rounded-[2rem] md:rounded-[2.5rem] shadow-xl overflow-y-auto max-h-[90vh] my-auto border border-slate-100 animate-in zoom-in-95 duration-300`}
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
                  onClick={() => {
                    (V(!1), ce(null));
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
                  onClick={() => ue(`project`)}
                  className={`px-6 py-4 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${le === `project` ? `border-[#0050A0] text-[#0050A0]` : `border-transparent text-slate-400 hover:text-slate-600`}`}
                >{`Project Details`}</button>
                <button
                  type={`button`}
                  onClick={() => ue(`personal`)}
                  className={`px-6 py-4 text-[10px] font-black uppercase tracking-widest transition-all border-b-2 ${le === `personal` ? `border-[#0050A0] text-[#0050A0]` : `border-transparent text-slate-400 hover:text-slate-600`}`}
                >{`Personal Information`}</button>
              </div>
              <form onSubmit={Ie} className={`p-8`}>
                {le === `project` ? (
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
                          value={W.name}
                          onChange={(e) =>
                            G({
                              ...W,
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
                          value={W.phone}
                          onChange={(e) =>
                            G({
                              ...W,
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
                          value={W.email}
                          onChange={(e) =>
                            G({
                              ...W,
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
                          value={W.consumerNumber}
                          onChange={(e) =>
                            G({
                              ...W,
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
                          value={W.address}
                          onChange={(e) =>
                            G({
                              ...W,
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
                          value={W.district}
                          onChange={(e) =>
                            G({
                              ...W,
                              district: e.target.value,
                            })
                          }
                          className={`input-field bg-white`}
                        >
                          <option value={``}>{`Select district`}</option>
                          {de.map((e) => (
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
                          value={W.monthlyBill}
                          onChange={(e) =>
                            G({
                              ...W,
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
                          value={W.solarCapacity}
                          onChange={(e) =>
                            G({
                              ...W,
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
                            value={W.roofType}
                            onChange={(e) =>
                              G({
                                ...W,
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
                            value={W.propertyType}
                            onChange={(e) =>
                              G({
                                ...W,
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
                          value={W.quotationAmount}
                          onChange={(e) =>
                            G({
                              ...W,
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
                        value={W.technicalRemarks}
                        onChange={(e) =>
                          G({
                            ...W,
                            technicalRemarks: e.target.value,
                          })
                        }
                        className={`input-field h-24`}
                      />
                    </div>
                    <div className={`md:col-span-2 space-y-2`}>
                      <label
                        className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                      >{`Assign to Consultant`}</label>
                      <Component_kd
                        options={F.filter((e) => e.role === `staff`).map(
                          (e) => ({
                            value: e._id,
                            label: `${e.name} (${e.role})`,
                          }),
                        )}
                        value={W.assignedTo}
                        onChange={(e) =>
                          G({
                            ...W,
                            assignedTo: e,
                          })
                        }
                        placeholder={`-- Assign to Consultant --`}
                      />
                    </div>
                    <div className={`md:col-span-2 space-y-2`}>
                      <label
                        className={`text-[10px] font-black text-slate-600 uppercase tracking-widest`}
                      >{`Conversion Remarks / Calling Notes`}</label>
                      <textarea
                        value={W.remarks}
                        onChange={(e) =>
                          G({
                            ...W,
                            remarks: e.target.value,
                          })
                        }
                        className={`input-field h-24`}
                        placeholder={`Provide details about call outcome and solar project interest...`}
                      />
                    </div>
                    {W.propertyType === `Commercial` && (
                      <div
                        className={`md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-[#0050A0]/5 rounded-[2rem] border border-[#0050A0]/10 animate-in zoom-in-95 duration-300`}
                      >
                        <div className={`space-y-2`}>
                          <label
                            className={`text-[10px] font-black text-[#0050A0] uppercase tracking-widest`}
                          >{`Company Name`}</label>
                          <input
                            type={`text`}
                            value={W.companyName}
                            onChange={(e) =>
                              G({
                                ...W,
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
                            value={W.gstNumber}
                            onChange={(e) =>
                              G({
                                ...W,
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
                            value={W.companyAddress}
                            onChange={(e) =>
                              G({
                                ...W,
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
                              {W.personalInfo.profileImage ? (
                                <img
                                  src={W.personalInfo.profileImage}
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
                                onChange={ze}
                              />
                            </label>
                          </div>
                          <p
                            className={`text-[10px] font-black text-slate-500 uppercase tracking-widest mt-4`}
                          >{`Profile Image`}</p>
                        </div>
                        <Ld
                          items={W.personalInfo?.additionalImages || []}
                          userToken={e.token}
                          onChange={(e) =>
                            G((t) => ({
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
                            value={W.personalInfo.alternatePhone}
                            onChange={(e) =>
                              G({
                                ...W,
                                personalInfo: {
                                  ...W.personalInfo,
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
                            value={W.personalInfo.whatsappNumber}
                            onChange={(e) =>
                              G({
                                ...W,
                                personalInfo: {
                                  ...W.personalInfo,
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
                              value={W.personalInfo.gender}
                              onChange={(e) =>
                                G({
                                  ...W,
                                  personalInfo: {
                                    ...W.personalInfo,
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
                              value={W.personalInfo.occupation}
                              onChange={(e) =>
                                G({
                                  ...W,
                                  personalInfo: {
                                    ...W.personalInfo,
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
                            value={W.personalInfo.dob}
                            onChange={(e) =>
                              G({
                                ...W,
                                personalInfo: {
                                  ...W.personalInfo,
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
                              value={W.personalInfo.aadhaarNumber}
                              onChange={(e) =>
                                G({
                                  ...W,
                                  personalInfo: {
                                    ...W.personalInfo,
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
                              value={W.personalInfo.panNumber}
                              onChange={(e) =>
                                G({
                                  ...W,
                                  personalInfo: {
                                    ...W.personalInfo,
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
                      (V(!1), ce(null));
                    }}
                    className={`flex-1 p-4 bg-slate-50 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest`}
                  >{`Cancel`}</button>
                  <button
                    type={`submit`}
                    disabled={pe}
                    className={`btn-primary flex-[2] p-4 justify-center rounded-2xl text-[10px] uppercase tracking-widest shadow-lg shadow-emerald-500/20 bg-emerald-600 hover:bg-emerald-700 border-emerald-600 hover:border-emerald-700`}
                  >
                    {pe ? (
                      <Hl className={`w-5 h-5 animate-spin`} />
                    ) : (
                      `Convert & Save Lead`
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
        <Dd
          isOpen={xe.isOpen}
          onClose={() =>
            Se({
              ...xe,
              isOpen: !1,
            })
          }
          onConfirm={xe.onConfirm}
          title={xe.title}
          message={xe.message}
          type={`danger`}
          confirmText={`Delete Contact`}
          isLoading={pe}
        />
      </div>
    )
  );
};
export default Contacts;
