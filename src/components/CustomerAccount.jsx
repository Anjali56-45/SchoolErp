import React, { useState } from "react";
import {
  User, Building2, Hash, Calendar, MapPin, Phone, Mail,
  FileText, Settings, Shield, Upload, Search, PlusCircle,
  Edit2, Save, Trash2, Copy, X, ChevronDown, Check,
  Globe, CreditCard, Zap, Users, BadgeCheck,
} from "lucide-react";

// ─── CSS ──────────────────────────────────────────────────────────────────────
const CM_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');

  @keyframes cm-fadeUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
  @keyframes cm-tabIn  { from{opacity:0;transform:translateX(8px)}  to{opacity:1;transform:translateX(0)} }

  .cm-wrap { font-family:'DM Sans',sans-serif;animation:cm-fadeUp .35s ease both; }

  .cm-tab-btn {
    display:flex;align-items:center;gap:7px;padding:9px 16px;
    font-size:12px;font-weight:600;border:none;background:transparent;
    cursor:pointer;border-bottom:2.5px solid transparent;
    color:#6b7280;transition:all .18s;white-space:nowrap;
  }
  .cm-tab-btn.active { color:#c0392b;border-bottom-color:#c0392b;background:#fff8f8; }
  .cm-tab-btn:hover:not(.active) { color:#374151;background:#f9fafb; }

  .cm-tab-panel { animation:cm-tabIn .25s ease both; }

  .cm-input {
    width:100%;padding:8px 11px;border:1.5px solid #e5e7eb;border-radius:8px;
    font-size:12px;font-weight:500;color:#111;outline:none;
    font-family:'DM Sans',sans-serif;background:#fff;
    transition:border-color .15s,box-shadow .15s;
  }
  .cm-input:focus { border-color:#c0392b;box-shadow:0 0 0 3px rgba(192,57,43,0.07); }
  .cm-input::placeholder { color:#d1d5db; }
  select.cm-input { cursor:pointer; }

  .cm-label {
    font-size:10px;font-weight:700;color:#6b7280;
    text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px;display:block;
  }
  .cm-required { color:#c0392b; }

  .cm-section-title {
    font-size:11px;font-weight:800;color:#c0392b;
    text-transform:uppercase;letter-spacing:0.8px;
    display:flex;align-items:center;gap:6px;
    padding-bottom:8px;border-bottom:1.5px solid #fee2e2;margin-bottom:14px;
  }

  .cm-action-btn {
    display:flex;align-items:center;gap:6px;padding:8px 16px;
    border-radius:9px;font-size:12px;font-weight:700;cursor:pointer;
    border:none;transition:all .16s;font-family:'DM Sans',sans-serif;
  }
  .cm-action-btn:hover { transform:translateY(-1px); }

  .cm-row { display:grid;gap:12px;margin-bottom:12px; }
  .cm-col1 { grid-template-columns:1fr; }
  .cm-col2 { grid-template-columns:1fr 1fr; }
  .cm-col3 { grid-template-columns:1fr 1fr 1fr; }
  .cm-col4 { grid-template-columns:1fr 1fr 1fr 1fr; }

  .cm-vcode {
    background:linear-gradient(135deg,#fdf2f8,#fce7f3);
    border:1.5px solid #f9a8d4;border-radius:8px;padding:8px 11px;
    font-size:12px;font-weight:700;color:#be185d;letter-spacing:0.5px;
  }

  .cm-generate-btn {
    padding:8px 14px;border-radius:8px;background:linear-gradient(135deg,#c0392b,#e74c3c);
    color:#fff;border:none;font-size:11px;font-weight:700;cursor:pointer;
    font-family:'DM Sans',sans-serif;transition:opacity .15s;white-space:nowrap;
  }
  .cm-generate-btn:hover { opacity:0.9; }

  .cm-bottom-bar {
    display:flex;align-items:center;justify-content:space-between;
    padding:12px 20px;background:#fff;border-top:1.5px solid #f0f0f0;
    flex-wrap:wrap;gap:10px;border-radius:0 0 16px 16px;
  }

  .cm-search-bar {
    display:flex;align-items:center;gap:8px;
  }

  @media(max-width:768px) {
    .cm-col2,.cm-col3,.cm-col4 { grid-template-columns:1fr; }
  }
`;

// ─── Field ────────────────────────────────────────────────────────────────────
const F = ({ label, required, children, span }) => (
  <div style={span ? { gridColumn: `span ${span}` } : {}}>
    <label className="cm-label">{label}{required && <span className="cm-required"> *</span>}</label>
    {children}
  </div>
);

// ─── Input ────────────────────────────────────────────────────────────────────
const Inp = ({ value, onChange, placeholder, type = "text", readOnly, style }) => (
  <input
    className="cm-input"
    type={type}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    readOnly={readOnly}
    style={{ ...(readOnly ? { background: "#f9fafb", color: "#9ca3af" } : {}), ...style }}
  />
);

// ─── Select ───────────────────────────────────────────────────────────────────
const Sel = ({ value, onChange, options }) => (
  <select className="cm-input" value={value} onChange={onChange}>
    {options.map(o => <option key={o} value={o}>{o}</option>)}
  </select>
);

// ─── Section Title ────────────────────────────────────────────────────────────
const STitle = ({ icon: Icon, title }) => (
  <div className="cm-section-title">
    <Icon size={13} color="#c0392b" strokeWidth={2.5} />
    {title}
  </div>
);

// ─── TABS ─────────────────────────────────────────────────────────────────────
const TABS = [
  { id: "details",  label: "Customer Details",    icon: User },
  { id: "credit",   label: "Credit Limit Setting", icon: CreditCard },
  { id: "service",  label: "Service Setting",      icon: Settings },
  { id: "portal",   label: "Portal Setting",       icon: Globe },
  { id: "kyc",      label: "KYC Details",          icon: BadgeCheck },
  { id: "signature",label: "Upload Signature",     icon: Upload },
];

// ─── Default Form State ───────────────────────────────────────────────────────
const INIT = {
  businessType: "EXPORT", srNo: "", type: "Client", acOpeningDate: "13/06/2026",
  category: "Company", code: "", vCode: "", name: "",
  contactPerson: "", addr1: "", addr2: "", addr3: "",
  pincode: "", country: "", countryName: "", city: "", cityName: "",
  state: "", stateName: "", stateExtra: "", branch: "", branchName: "",
  telephone: "", whatsapp: "", csEmail: "", billingEmail: "", remark: "",
  gst: "", pan: "", aadhaar: "", iec: "", tin: "", adCode: "", cin: "",
  salePerson: "", accountManager: "", collectionManager: "", referenceBy: "",
  tariff: "", demandTariff: "", demandImpTariff: "", impTariff: "",
  tax: "Yes", activate: "Activate", billing: "Yes", autoEmail: "Yes",
  fuel: "Yes", fuelVal: "0", fuelImp: "Yes", fuelImpVal: "0",
  payment: "Credit", currency: "INR", groupCode: "", groupCodeName: "",
  demandCharges: "Yes",
  creditLimit: "", creditDays: "", creditAmount: "",
  portalAccess: "Yes", portalPassword: "",
};

// ─── Tab: Customer Details ────────────────────────────────────────────────────
const TabDetails = ({ f, h }) => (
  <div className="cm-tab-panel">
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>

      {/* LEFT COLUMN */}
      <div>
        <STitle icon={User} title="Customer Details" />

        <div className="cm-row cm-col2">
          <F label="Business Type" required>
            <Sel value={f.businessType} onChange={e => h("businessType", e.target.value)}
              options={["EXPORT","IMPORT","BOTH","DOMESTIC"]} />
          </F>
          <div style={{ display:"flex", gap:8, alignItems:"flex-end" }}>
            <F label="Sr No" style={{ flex:1 }}>
              <Inp value={f.srNo} onChange={e => h("srNo", e.target.value)} placeholder="Auto" readOnly />
            </F>
          </div>
        </div>

        <div className="cm-row cm-col2">
          <F label="Type" required>
            <Sel value={f.type} onChange={e => h("type", e.target.value)}
              options={["Client","Agent","Vendor","Partner"]} />
          </F>
          <F label="A/C Opening Date">
            <Inp value={f.acOpeningDate} onChange={e => h("acOpeningDate", e.target.value)} readOnly />
          </F>
        </div>

        <div className="cm-row cm-col1">
          <F label="Category">
            <Sel value={f.category} onChange={e => h("category", e.target.value)}
              options={["Company","Individual","Partnership","LLP","Trust"]} />
          </F>
        </div>

        <div className="cm-row" style={{ gridTemplateColumns:"1fr 1fr auto", gap:10 }}>
          <F label="Code">
            <Inp value={f.code} onChange={e => h("code", e.target.value)} placeholder="Customer code" />
          </F>
          <F label="V Code">
            <div className="cm-vcode">{f.vCode || <span style={{ color:"#f9a8d4", fontWeight:400 }}>Auto-generated</span>}</div>
          </F>
          <div style={{ display:"flex", alignItems:"flex-end" }}>
            <button className="cm-generate-btn" onClick={() => h("vCode", "V" + Math.floor(100000 + Math.random() * 900000))}>
              Generate
            </button>
          </div>
        </div>

        <div className="cm-row cm-col1">
          <F label="Customer Name" required>
            <Inp value={f.name} onChange={e => h("name", e.target.value)} placeholder="Full legal name" />
          </F>
        </div>

        {/* Address */}
        <div style={{ marginTop: 18 }}>
          <STitle icon={MapPin} title="Address Details" />
        </div>

        <div className="cm-row cm-col1">
          <F label="Contact Person">
            <Inp value={f.contactPerson} onChange={e => h("contactPerson", e.target.value)} placeholder="Primary contact" />
          </F>
        </div>
        {["addr1","addr2","addr3"].map((k,i) => (
          <div className="cm-row cm-col1" key={k}>
            <F label={`Address Line ${i+1}`}>
              <Inp value={f[k]} onChange={e => h(k, e.target.value)} placeholder={`Line ${i+1}`} />
            </F>
          </div>
        ))}

        <div className="cm-row cm-col2">
          <F label="Pincode">
            <Inp value={f.pincode} onChange={e => h("pincode", e.target.value)} placeholder="000000" />
          </F>
          <div style={{ display:"grid", gridTemplateColumns:"80px 1fr", gap:6 }}>
            <F label="Country Code"><Inp value={f.country} onChange={e => h("country", e.target.value)} placeholder="IND" /></F>
            <F label="Country Name"><Inp value={f.countryName} onChange={e => h("countryName", e.target.value)} placeholder="India" /></F>
          </div>
        </div>

        <div className="cm-row" style={{ gridTemplateColumns:"80px 1fr", gap:6 }}>
          <F label="City Code"><Inp value={f.city} onChange={e => h("city", e.target.value)} placeholder="DEL" /></F>
          <F label="City Name"><Inp value={f.cityName} onChange={e => h("cityName", e.target.value)} placeholder="New Delhi" /></F>
        </div>

        <div className="cm-row" style={{ gridTemplateColumns:"60px 1fr 60px", gap:6 }}>
          <F label="State"><Inp value={f.state} onChange={e => h("state", e.target.value)} placeholder="07" /></F>
          <F label="State Name"><Inp value={f.stateName} onChange={e => h("stateName", e.target.value)} placeholder="Delhi" /></F>
          <F label="Code"><Inp value={f.stateExtra} onChange={e => h("stateExtra", e.target.value)} placeholder="DL" /></F>
        </div>

        <div className="cm-row" style={{ gridTemplateColumns:"80px 1fr", gap:6 }}>
          <F label="Branch"><Inp value={f.branch} onChange={e => h("branch", e.target.value)} placeholder="HQ" /></F>
          <F label="Branch Name"><Inp value={f.branchName} onChange={e => h("branchName", e.target.value)} placeholder="Head Office" /></F>
        </div>

        <div className="cm-row cm-col1">
          <F label="Telephone">
            <Inp value={f.telephone} onChange={e => h("telephone", e.target.value)} placeholder="+91-11-00000000" />
          </F>
        </div>

        <div className="cm-row" style={{ gridTemplateColumns:"80px 1fr", gap:6 }}>
          <F label="ISD Code"><Inp value={f.whatsapp.startsWith("+") ? f.whatsapp.split(" ")[0] : "+91"} onChange={() => {}} placeholder="+91" /></F>
          <F label="WhatsApp No">
            <Inp value={f.whatsapp} onChange={e => h("whatsapp", e.target.value)} placeholder="98000 00000" />
          </F>
        </div>

        <div className="cm-row cm-col1">
          <F label="CS Email ID">
            <Inp type="email" value={f.csEmail} onChange={e => h("csEmail", e.target.value)} placeholder="cs@company.com" />
          </F>
        </div>
        <div className="cm-row cm-col1">
          <F label="Billing Email ID">
            <Inp type="email" value={f.billingEmail} onChange={e => h("billingEmail", e.target.value)} placeholder="billing@company.com" />
          </F>
        </div>
        <div className="cm-row cm-col1">
          <F label="Remark">
            <textarea className="cm-input" value={f.remark} onChange={e => h("remark", e.target.value)}
              placeholder="Any remarks..." rows={2} style={{ resize:"vertical", fontFamily:"'DM Sans',sans-serif" }} />
          </F>
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div>
        <STitle icon={BadgeCheck} title="KYC Details" />

        <div className="cm-row cm-col2">
          <F label="GST No">
            <Inp value={f.gst} onChange={e => h("gst", e.target.value)} placeholder="07AABCT1234A1Z5" />
          </F>
          <F label="PAN No">
            <Inp value={f.pan} onChange={e => h("pan", e.target.value)} placeholder="AABCT1234A" />
          </F>
        </div>
        <div className="cm-row cm-col2">
          <F label="Aadhaar No">
            <Inp value={f.aadhaar} onChange={e => h("aadhaar", e.target.value)} placeholder="0000 0000 0000" />
          </F>
          <F label="IEC No">
            <Inp value={f.iec} onChange={e => h("iec", e.target.value)} placeholder="0000000000" />
          </F>
        </div>
        <div className="cm-row cm-col2">
          <F label="TIN No">
            <Inp value={f.tin} onChange={e => h("tin", e.target.value)} placeholder="TIN number" />
          </F>
          <F label="AD Code">
            <Inp value={f.adCode} onChange={e => h("adCode", e.target.value)} placeholder="AD code" />
          </F>
        </div>
        <div className="cm-row cm-col1">
          <F label="CIN No">
            <Inp value={f.cin} onChange={e => h("cin", e.target.value)} placeholder="U00000DL2000PTC000000" />
          </F>
        </div>

        <div style={{ marginTop: 18 }}>
          <STitle icon={Users} title="Sale Person / Account Manager" />
        </div>

        {[
          { label:"Sale Person",       key:"salePerson" },
          { label:"Account Manager",   key:"accountManager" },
          { label:"Collection Manager",key:"collectionManager" },
          { label:"Reference By",      key:"referenceBy" },
        ].map(({ label, key }) => (
          <div className="cm-row cm-col1" key={key}>
            <F label={label}>
              <Inp value={f[key]} onChange={e => h(key, e.target.value)} placeholder={label} />
            </F>
          </div>
        ))}

        <div style={{ marginTop: 18 }}>
          <STitle icon={Settings} title="Account Setting" />
        </div>

        <div className="cm-row cm-col2">
          <F label="Tariff">
            <Inp value={f.tariff} onChange={e => h("tariff", e.target.value)} placeholder="Rate code" />
          </F>
          <F label="Demand Tariff">
            <Inp value={f.demandTariff} onChange={e => h("demandTariff", e.target.value)} placeholder="Demand rate" />
          </F>
        </div>
        <div className="cm-row cm-col2">
          <F label="Demand Imp Tariff">
            <Inp value={f.demandImpTariff} onChange={e => h("demandImpTariff", e.target.value)} placeholder="Imp tariff" />
          </F>
          <F label="Imp Tariff">
            <Inp value={f.impTariff} onChange={e => h("impTariff", e.target.value)} placeholder="Import" />
          </F>
        </div>

        <div className="cm-row cm-col2">
          <F label="Tax">
            <Sel value={f.tax} onChange={e => h("tax", e.target.value)} options={["Yes","No"]} />
          </F>
          <F label="Activate">
            <Sel value={f.activate} onChange={e => h("activate", e.target.value)} options={["Activate","Deactivate"]} />
          </F>
        </div>
        <div className="cm-row cm-col2">
          <F label="Billing">
            <Sel value={f.billing} onChange={e => h("billing", e.target.value)} options={["Yes","No"]} />
          </F>
          <F label="Auto Email">
            <Sel value={f.autoEmail} onChange={e => h("autoEmail", e.target.value)} options={["Yes","No"]} />
          </F>
        </div>

        <div className="cm-row" style={{ gridTemplateColumns:"1fr 80px" }}>
          <F label="Fuel">
            <Sel value={f.fuel} onChange={e => h("fuel", e.target.value)} options={["Yes","No"]} />
          </F>
          <F label="Fuel %">
            <Inp type="number" value={f.fuelVal} onChange={e => h("fuelVal", e.target.value)} placeholder="0" />
          </F>
        </div>
        <div className="cm-row" style={{ gridTemplateColumns:"1fr 80px" }}>
          <F label="Fuel (Imp)">
            <Sel value={f.fuelImp} onChange={e => h("fuelImp", e.target.value)} options={["Yes","No"]} />
          </F>
          <F label="Fuel Imp %">
            <Inp type="number" value={f.fuelImpVal} onChange={e => h("fuelImpVal", e.target.value)} placeholder="0" />
          </F>
        </div>

        <div className="cm-row cm-col2">
          <F label="Payment">
            <Sel value={f.payment} onChange={e => h("payment", e.target.value)} options={["Credit","Cash","Online"]} />
          </F>
          <F label="Currency">
            <Sel value={f.currency} onChange={e => h("currency", e.target.value)} options={["INR","USD","EUR","GBP","AED","SGD"]} />
          </F>
        </div>

        <div className="cm-row" style={{ gridTemplateColumns:"80px 1fr" }}>
          <F label="Group Code">
            <Inp value={f.groupCode} onChange={e => h("groupCode", e.target.value)} placeholder="GRP" />
          </F>
          <F label="Group Name">
            <Inp value={f.groupCodeName} onChange={e => h("groupCodeName", e.target.value)} placeholder="Group name" />
          </F>
        </div>

        <div className="cm-row cm-col1">
          <F label="Demand Charges">
            <Sel value={f.demandCharges} onChange={e => h("demandCharges", e.target.value)} options={["Yes","No"]} />
          </F>
        </div>
      </div>
    </div>
  </div>
);

// ─── Tab: Credit Limit ────────────────────────────────────────────────────────
const TabCredit = ({ f, h }) => (
  <div className="cm-tab-panel">
    <STitle icon={CreditCard} title="Credit Limit Setting" />
    <div className="cm-row cm-col3">
      <F label="Credit Limit (₹)">
        <Inp type="number" value={f.creditLimit} onChange={e => h("creditLimit", e.target.value)} placeholder="0.00" />
      </F>
      <F label="Credit Days">
        <Inp type="number" value={f.creditDays} onChange={e => h("creditDays", e.target.value)} placeholder="0" />
      </F>
      <F label="Credit Amount (₹)">
        <Inp type="number" value={f.creditAmount} onChange={e => h("creditAmount", e.target.value)} placeholder="0.00" />
      </F>
    </div>
    <div style={{ marginTop: 20, padding: 16, background: "#fafafa", borderRadius: 12, border: "1px solid #f0f0f0", fontSize: 12, color: "#9ca3af" }}>
      Credit settings control the maximum outstanding allowed for this customer.
    </div>
  </div>
);

// ─── Tab: Service Setting ─────────────────────────────────────────────────────
const TabService = ({ f, h }) => {
  const services = ["Express","Priority","Standard","Economy","Door-to-Door","Port-to-Port","Customs Clearance"];
  const [sel, setSel] = useState([]);
  const toggle = s => setSel(v => v.includes(s) ? v.filter(x => x !== s) : [...v, s]);
  return (
    <div className="cm-tab-panel">
      <STitle icon={Settings} title="Enabled Services" />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {services.map(s => (
          <div key={s} onClick={() => toggle(s)} style={{ display:"flex", alignItems:"center", gap:7, padding:"9px 16px", borderRadius:10, border: sel.includes(s) ? "1.5px solid #c0392b" : "1.5px solid #e5e7eb", background: sel.includes(s) ? "#fee2e2" : "#fff", cursor:"pointer", fontSize:12, fontWeight:600, color: sel.includes(s) ? "#c0392b" : "#6b7280", transition:"all .15s" }}>
            {sel.includes(s) && <Check size={12} color="#c0392b" strokeWidth={3} />}{s}
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Tab: Portal Setting ──────────────────────────────────────────────────────
const TabPortal = ({ f, h }) => (
  <div className="cm-tab-panel">
    <STitle icon={Globe} title="Portal Access" />
    <div className="cm-row cm-col2">
      <F label="Portal Access">
        <Sel value={f.portalAccess} onChange={e => h("portalAccess", e.target.value)} options={["Yes","No"]} />
      </F>
      <F label="Portal Password">
        <Inp type="password" value={f.portalPassword} onChange={e => h("portalPassword", e.target.value)} placeholder="Set password" />
      </F>
    </div>
  </div>
);

// ─── Tab: KYC Details ─────────────────────────────────────────────────────────
const TabKYC = ({ f, h }) => (
  <div className="cm-tab-panel">
    <STitle icon={BadgeCheck} title="KYC Document Upload" />
    {["GST Certificate","PAN Card","Aadhaar Card","IEC Certificate","Import Export License","Company Registration"].map(doc => (
      <div key={doc} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"12px 14px", borderRadius:10, border:"1px solid #f0f0f0", background:"#fafafa", marginBottom:8 }}>
        <div style={{ fontSize:12, fontWeight:600, color:"#374151" }}>{doc}</div>
        <label style={{ display:"flex", alignItems:"center", gap:6, padding:"6px 14px", borderRadius:8, background:"linear-gradient(135deg,#c0392b,#e74c3c)", color:"#fff", fontSize:11, fontWeight:700, cursor:"pointer" }}>
          <Upload size={12} strokeWidth={2.5} /> Upload
          <input type="file" style={{ display:"none" }} />
        </label>
      </div>
    ))}
  </div>
);

// ─── Tab: Upload Signature ────────────────────────────────────────────────────
const TabSignature = () => {
  const [preview, setPreview] = useState(null);
  const handleFile = e => {
    const file = e.target.files[0];
    if (file) { const r = new FileReader(); r.onload = ev => setPreview(ev.target.result); r.readAsDataURL(file); }
  };
  return (
    <div className="cm-tab-panel">
      <STitle icon={Upload} title="Upload Signature" />
      <div style={{ border:"2px dashed #e5e7eb", borderRadius:14, padding:32, textAlign:"center", background:"#fafafa" }}>
        {preview ? (
          <div>
            <img src={preview} alt="Signature" style={{ maxHeight:120, maxWidth:320, objectFit:"contain", borderRadius:8, border:"1px solid #e5e7eb", padding:8 }} />
            <div style={{ marginTop:12 }}>
              <button onClick={() => setPreview(null)} style={{ padding:"6px 14px", borderRadius:8, border:"1px solid #e5e7eb", background:"#fff", color:"#c0392b", fontSize:11, fontWeight:700, cursor:"pointer" }}>Remove</button>
            </div>
          </div>
        ) : (
          <label style={{ cursor:"pointer" }}>
            <Upload size={28} color="#d1d5db" strokeWidth={1.5} style={{ display:"block", margin:"0 auto 10px" }} />
            <div style={{ fontSize:13, fontWeight:600, color:"#6b7280" }}>Click to upload signature</div>
            <div style={{ fontSize:11, color:"#b0b0b0", marginTop:4 }}>PNG, JPG up to 2MB</div>
            <input type="file" accept="image/*" style={{ display:"none" }} onChange={handleFile} />
          </label>
        )}
      </div>
    </div>
  );
};

// ─── Toast ────────────────────────────────────────────────────────────────────
const Toast = ({ msg, onDone }) => {
  React.useEffect(() => { const t = setTimeout(onDone, 2500); return () => clearTimeout(t); }, []);
  return (
    <div style={{ position:"fixed", bottom:24, right:24, zIndex:9999, background:"#1f2937", color:"#fff", padding:"10px 18px", borderRadius:12, fontSize:12, fontWeight:600, boxShadow:"0 8px 24px rgba(0,0,0,0.25)", display:"flex", alignItems:"center", gap:8 }}>
      <Check size={14} color="#4ade80" strokeWidth={2.5} />{msg}
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
// ══════════════════════════════════════════════════════════════════════════════
export default function CustomerMaster() {
  const [activeTab, setActiveTab] = useState("details");
  const [form, setForm] = useState({ ...INIT });
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState(null);
  const [saved, setSaved] = useState(false);

  React.useEffect(() => {
    const id = "cm-style";
    if (!document.getElementById(id)) {
      const s = document.createElement("style"); s.id = id; s.textContent = CM_CSS;
      document.head.appendChild(s);
    }
  }, []);

  const h = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleSave = () => {
    if (!form.name) { setToast("Customer Name is required"); return; }
    setSaved(true);
    setToast(`Customer "${form.name}" saved successfully`);
  };

  const handleNew = () => {
    setForm({ ...INIT, acOpeningDate: new Date().toLocaleDateString("en-IN", { day:"2-digit", month:"2-digit", year:"numeric" }) });
    setActiveTab("details");
    setToast("New record ready");
  };

  const renderTab = () => {
    switch (activeTab) {
      case "details":   return <TabDetails   f={form} h={h} />;
      case "credit":    return <TabCredit    f={form} h={h} />;
      case "service":   return <TabService   f={form} h={h} />;
      case "portal":    return <TabPortal    f={form} h={h} />;
      case "kyc":       return <TabKYC       f={form} h={h} />;
      case "signature": return <TabSignature />;
      default:          return null;
    }
  };

  return (
    <div className="cm-wrap">

      {/* ── Card wrapper ── */}
      <div style={{ background:"#fff", borderRadius:16, border:"1px solid #f0f0f0", boxShadow:"0 2px 12px rgba(0,0,0,0.06)", overflow:"hidden" }}>

        {/* ── Card header ── */}
        <div style={{ background:"linear-gradient(135deg,#b91c1c,#c0392b,#e74c3c)", padding:"14px 20px", display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:34, height:34, borderRadius:10, background:"rgba(255,255,255,0.18)", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Users size={17} color="#fff" strokeWidth={2.5} />
          </div>
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"#fff", fontFamily:"'Space Grotesk',sans-serif" }}>Customer Master</div>
            <div style={{ fontSize:10, color:"rgba(255,255,255,0.65)" }}>Manage customer accounts &amp; settings</div>
          </div>
          {saved && form.name && (
            <div style={{ marginLeft:"auto", background:"rgba(255,255,255,0.15)", color:"#fff", fontSize:11, fontWeight:700, padding:"4px 12px", borderRadius:8, display:"flex", alignItems:"center", gap:5 }}>
              <Check size={11} strokeWidth={3} />{form.name}
            </div>
          )}
        </div>

        {/* ── Tabs ── */}
        <div style={{ display:"flex", borderBottom:"1.5px solid #f0f0f0", background:"#fdfdfd", overflowX:"auto" }}>
          {TABS.map(tab => {
            const Icon = tab.icon;
            return (
              <button key={tab.id} className={`cm-tab-btn ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}>
                <Icon size={13} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ── Tab Content ── */}
        <div style={{ padding:20, maxHeight:"calc(100vh - 280px)", overflowY:"auto" }}>
          {renderTab()}
        </div>

        {/* ── Footer info ── */}
        <div style={{ padding:"6px 20px", background:"#fafafa", borderTop:"1px dashed #f0f0f0", display:"flex", justifyContent:"space-between", fontSize:10, color:"#b0b0b0", fontWeight:500 }}>
          <span>AcOpeningUser: <span style={{ color:"#c0392b", fontWeight:700 }}>Admin</span></span>
          <span>Last Modified By: <span style={{ color:"#6b7280", fontWeight:600 }}>{saved ? "Admin · Just now" : "—"}</span></span>
        </div>

        {/* ── Bottom Action Bar ── */}
        <div className="cm-bottom-bar">
          {/* Search */}
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ fontSize:12, fontWeight:700, color:"#374151" }}>Search:</span>
            <div style={{ position:"relative" }}>
              <input
                style={{ padding:"7px 32px 7px 11px", border:"1.5px solid #e5e7eb", borderRadius:8, fontSize:12, outline:"none", fontFamily:"'DM Sans',sans-serif", width:160 }}
                placeholder="Customer name..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                onFocus={e => e.target.style.borderColor="#c0392b"}
                onBlur={e => e.target.style.borderColor="#e5e7eb"}
              />
              <Search size={13} color="#9ca3af" strokeWidth={2.5} style={{ position:"absolute", right:9, top:"50%", transform:"translateY(-50%)" }} />
            </div>
            <button className="cm-action-btn" style={{ background:"#f3f4f6", color:"#374151" }}>
              <Search size={13} strokeWidth={2.5} /> Search
            </button>
          </div>

          {/* Action Buttons */}
          <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
            <button className="cm-action-btn" style={{ background:"linear-gradient(135deg,#1d4ed8,#2563eb)", color:"#fff" }} onClick={handleNew}>
              <PlusCircle size={13} strokeWidth={2.5} /> New
            </button>
            <button className="cm-action-btn" style={{ background:"#f0fdf4", color:"#166534", border:"1px solid #bbf7d0" }}>
              <Copy size={13} strokeWidth={2.5} /> Create Duplicate AC
            </button>
            <button className="cm-action-btn" style={{ background:"#f3f4f6", color:"#374151", border:"1px solid #e5e7eb" }}>
              <Edit2 size={13} strokeWidth={2.5} /> Edit
            </button>
            <button className="cm-action-btn" style={{ background:"linear-gradient(135deg,#c0392b,#e74c3c)", color:"#fff", boxShadow:"0 4px 14px rgba(192,57,43,0.3)" }} onClick={handleSave}>
              <Save size={13} strokeWidth={2.5} /> Save
            </button>
            <button className="cm-action-btn" style={{ background:"#fff7ed", color:"#c2410c", border:"1px solid #fed7aa" }}>
              <Trash2 size={13} strokeWidth={2.5} /> Remove
            </button>
            <button className="cm-action-btn" style={{ background:"#fee2e2", color:"#c0392b", border:"1px solid #fca5a5" }} onClick={handleNew}>
              <X size={13} strokeWidth={2.5} /> Close
            </button>
          </div>
        </div>
      </div>

      {toast && <Toast msg={toast} onDone={() => setToast(null)} />}
    </div>
  );
}
