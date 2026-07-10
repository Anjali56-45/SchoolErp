import React, { useState } from "react";
import {
  Search, X, ChevronDown, CheckCircle2, Clock, AlertCircle,
  Truck, PackageCheck, User, Package, PlaneTakeoff, MessageSquare,
  FileText, MapPin, Calendar, Users, Layers, ShieldCheck, Briefcase, Tag, FileCheck2, ArrowRight,
  Fingerprint, Scale, FileSearch, ReceiptText, Navigation, AlertTriangle, ArrowLeft,
  Mail, MessageCircle, Paperclip, Loader2
} from "lucide-react";

const ACTION_BUTTONS = [
  { label: "AWB",               icon: FileSearch,   key: "awb"       },
  { label: "Invoice",           icon: ReceiptText,  key: "invoice"   },
  { label: "Last Mile",         icon: Navigation,   key: "lastmile"  },
  { label: "Last Mile Invoice", icon: FileText,     key: "lminvoice" },
  { label: "Dispute",           icon: AlertTriangle,key: "dispute"   },
  { label: "Back",              icon: ArrowLeft,    key: "back"      },
];

const BADGE_STYLES = {
  Delivered:    { background: "#FDECEA", color: "#990000" },
  "In Transit": { background: "#FDECEA", color: "#990000" },
  Pending:      { background: "#FDECEA", color: "#990000" },
};

const thStyle = { fontSize:10, fontWeight:700, color:"#757575", textTransform:"uppercase", letterSpacing:".06em", padding:"6px 8px", borderBottom:"1px solid #E0E0E0", textAlign:"left", whiteSpace:"nowrap", background:"#FAFAFA" };
const tdStyle = { fontSize:11, color:"#1a1a1a", fontWeight:500, padding:"7px 8px", borderBottom:"1px solid #F0F0F0", whiteSpace:"nowrap" };

function DetailRow({ label, value, icon: Icon, iconColor = "#990000" }) {
  return (
    <div style={styles.detailRow}>
      <div style={{ display:"flex", alignItems:"center", gap:8, flex:1 }}>
        {Icon && <Icon size={14} color={iconColor} style={{ flexShrink:0 }} />}
        <span style={styles.detailLabel}>{label}</span>
      </div>
      <span style={styles.detailValue}>{value ?? "—"}</span>
    </div>
  );
}

function LabelField({ label, value }) {
  return (
    <div style={styles.fieldGroup}>
      <span style={styles.label}>{label}</span>
      <span style={styles.labelValue}>{value ?? "—"}</span>
    </div>
  );
}

const SAMPLE_REMARKS = [
  { author: "Vikram Nair",   time: "10 Jun 2026, 03:42 PM", text: "Customs clearance completed without issues. All documents verified." },
  { author: "Priya Sharma",  time: "09 Jun 2026, 11:15 AM", text: "Shipment delayed by 2 hours due to congestion at BOM." },
];

function RemarksBox() {
  const [newRemark, setNewRemark] = useState("");
  const [remarks, setRemarks] = useState(SAMPLE_REMARKS);
  const [attachments, setAttachments] = useState([]);

  const addRemark = () => {
    let trimmed = newRemark.trim();
    if (!trimmed) return;
    setRemarks([{ author: "You", time: "Just now", text: trimmed }, ...remarks]);
    setNewRemark("");
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setAttachments((prev) => [...prev, ...files]);
  };

  const removeAttachment = (index) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div style={styles.clubBox}>
      <div style={styles.trackHeader}>
        <div style={{ display:"flex", alignItems:"center", gap:7 }}>
          <MessageSquare size={14} color="#990000" />
          <span style={styles.trackHeaderText}>Customer Remarks</span>
        </div>
        <span style={{ fontSize:11, color:"#757575", fontWeight:600 }}>{remarks.length} notes</span>
      </div>
      <div style={{ flex:1, overflowY:"auto", maxHeight:"280px" }}>
        {remarks.map((r, i) => (
          <div key={i} style={{ padding:".85rem 1.1rem", borderBottom: i < remarks.length - 1 ? "1px solid #E0E0E0" : "none" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4 }}>
              <span style={{ fontSize:12, fontWeight:600, color:"#1a1a1a" }}>{r.author}</span>
              <span style={{ fontSize:11, color:"#757575" }}>{r.time}</span>
            </div>
            <p style={{ fontSize:12, color:"#1a1a1a", fontWeight:500, margin:0, lineHeight:1.5 }}>{r.text}</p>
          </div>
        ))}
      </div>
      <div style={{ padding:".75rem 1.1rem", borderTop:"1px solid #E0E0E0", background:"#ffffff", borderRadius:"0 0 12px 12px" }}>
        <textarea
          value={newRemark}
          onChange={(e) => setNewRemark(e.target.value)}
          placeholder=" Add a remark..."
          rows={2}
          style={{ width:"100%", boxSizing:"border-box", resize:"none", border:"1px solid #CCCCCC", borderRadius:7, padding:"8px 10px", fontSize:12, color:"#1a1a1a", outline:"none", background:"#ffffff", fontFamily:"'Inter', sans-serif", lineHeight:1.5 }}
        />
        {attachments.length > 0 && (
          <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginTop:6 }}>
            {attachments.map((file, i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:5, background:"#FDECEA", border:"1px solid #f0c0c0", borderRadius:6, padding:"3px 8px" }}>
                <FileText size={11} color="#990000" />
                <span style={{ fontSize:11, color:"#990000", fontWeight:600, maxWidth:100, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{file.name}</span>
                <button onClick={() => removeAttachment(i)} style={{ background:"none", border:"none", cursor:"pointer", padding:0, display:"flex", alignItems:"center" }}>
                  <X size={11} color="#990000" />
                </button>
              </div>
            ))}
          </div>
        )}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:8 }}>
          <label style={{ display:"flex", alignItems:"center", gap:5, background:"#FDECEA", color:"#990000", border:"1.5px solid #f0c0c0", borderRadius:7, padding:"0 10px", height:30, fontSize:12, fontWeight:600, cursor:"pointer" }}>
            <Paperclip size={13} color="#990000" />
            Attach
            <input type="file" multiple onChange={handleFileChange} style={{ display:"none" }} />
          </label>
          <button onClick={addRemark} style={{ background:"#990000", color:"#ffffff", border:"none", borderRadius:7, padding:"0 14px", height:30, fontSize:12, fontWeight:600, cursor:"pointer" }}>
            Add Remark
          </button>
        </div>
      </div>
    </div>
  );
}

function fmt(dateStr) {
  if (!dateStr) return "—";
  try {
    return new Date(dateStr).toLocaleDateString("en-IN", { day:"2-digit", month:"short", year:"numeric" });
  } catch { return dateStr; }
}

export default function TradeSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeAction, setActiveAction] = useState(null);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchShipment = async () => {
    const awb = searchQuery.trim();
    if (!awb) return;
    setLoading(true);
    setError("");
    setData(null);
    try {
      const res = await fetch(
        `https://sandbox.overseaslogistic.com/api/API/SearchAwbno?awbno=${encodeURIComponent(awb)}`,
        { method: "POST", body: "" }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (!json || json.length === 0) throw new Error("No shipment found for this AWB number.");
      setData(json[0]);
    } catch (e) {
      setError(e.message || "Failed to fetch shipment.");
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => { if (e.key === "Enter") fetchShipment(); };

  // Build PKG_DATA from API response
  const buildPkgData = (d) => [
    ["Package Count",       d.Pcs ?? "—"],
    ["Total Actual Weight", d.ActWeight ? `${d.ActWeight} kg` : "—"],
    ["Total Volume Weight", d.VolWeight ? `${d.VolWeight} kg` : "—"],
    ["Volume Discount",     d.VolDiscount !== undefined ? `${d.VolDiscount}%` : "—"],
    ["Total Chargeable Wt", d.ChgWeight ? `${d.ChgWeight} kg` : "—"],
    ["Manifest Weight",     d.MfWt ? `${d.MfWt} kg` : "—"],
    ["Payment Type",        d.PaymentType ?? "—"],
    ["CSB Type",            d.ShipmentType ?? "—"],
    ["Goods Type",          d.ShipmentMode ?? "—"],
    ["Signature Required",  d.DeliveryConfirmation === "1" ? "Yes" : "No"],
    ["Duty & Taxes",        d.DutyTax ?? "—"],
    ["AD Code",             d.ADCode || "—"],
    ["Terms of Trade",      d.TermsOfSale ?? "—"],
    ["IEC No",              d.IECNo || "—"],
    ["Bank Account",        d.BankAccount || "—"],
    ["Bank Type",           d.BankType ?? "—"],
    ["NFEI Bond",           d.NFEI ? "Yes" : "No"],
    ["UT IGST",             d.BoundUT ?? "—"],
    ["IGST Paid",           d.IGSTPaid !== undefined ? (d.IGSTPaid > 0 ? "Paid" : "Unpaid") : "—"],
    ["IGST Amount",         d.AmountDetailsTable?.[0]?.IGST != null ? `₹${d.AmountDetailsTable[0].IGST}` : "—"],
    ["Clearance By",        d.AmountDetailsTable?.[0]?.ClearanceBy ?? "—"],
  ];

  const PCS_COLS = [
    { key:"BoxNo", label:"Box No", w:"80px" }, { key:"Length", label:"Length", w:"70px" }, { key:"Width", label:"Width", w:"70px" },
    { key:"Height", label:"Height", w:"70px" }, { key:"VolWeight", label:"Volume Wt", w:"90px" }, { key:"ActWeight", label:"Act. Wt", w:"80px" },
    { key:"ChgWeight", label:"Chargeable Wt", w:"100px" },
  ];

  const INV_COLS = [
    { key:"InvBoxNo", label:"Box No", w:"70px" }, { key:"Description", label:"Description", w:"160px" }, { key:"HSCode", label:"HSN Code", w:"85px" },
    { key:"HTSCode", label:"HTS Code", w:"90px" }, { key:"UnitType", label:"Unit Type", w:"70px" }, { key:"Qty", label:"Qty", w:"45px" },
    { key:"Rate", label:"Unit Rate", w:"80px" }, { key:"Amount", label:"Taxable", w:"85px" }, { key:"ShipPieceIGST", label:"IGST", w:"60px" },
    { key:"PieceWt", label:"Piece Wt", w:"70px" },
  ];

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.pageTitle}>Trade</h1>
        <p style={styles.pageSubtitle}>Search and manage trade shipments</p>
      </div>

      {/* Search Bar */}
      <div style={styles.searchBar}>
        <Search size={17} color="#990000" style={{ flexShrink:0 }} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Enter AWB number to search shipment..."
          style={styles.searchInput}
        />
        {searchQuery && (
          <button style={styles.clearBtn} onClick={() => { setSearchQuery(""); setData(null); setError(""); }}>
            <X size={14} color="#990000" />
          </button>
        )}
        <button style={styles.searchBtn} onClick={fetchShipment} disabled={loading}>
          {loading ? <Loader2 size={14} color="#ffffff" style={{ animation:"spin 1s linear infinite" }} /> : <Search size={14} color="#ffffff" />}
          <span>{loading ? "Searching..." : "Search"}</span>
        </button>
      </div>

      {/* Error */}
      {error && (
        <div style={{ background:"#FDECEA", border:"1px solid #f0c0c0", borderRadius:8, padding:"10px 16px", marginBottom:"1rem", fontSize:13, color:"#990000", fontWeight:600 }}>
          ⚠ {error}
        </div>
      )}

      {/* Placeholder when no data */}
      {!data && !loading && !error && (
        <div style={{ textAlign:"center", padding:"3rem 0", color:"#757575", fontSize:13 }}>
          Enter an AWB number above and click Search to load shipment details.
        </div>
      )}

      {data && (
        <>
          {/* Action Buttons */}
          <div style={styles.actionButtonsRow}>
            {ACTION_BUTTONS.map((btn) => {
              const Icon = btn.icon;
              const isBack = btn.key === "back";
              const isActive = activeAction === btn.key;
              return (
                <button key={btn.key} onClick={() => setActiveAction(isActive ? null : btn.key)}
                  style={{ ...styles.topActionBtn, ...(isBack ? styles.topActionBtnOutline : {}), ...(isActive && !isBack ? styles.topActionBtnActive : {}) }}>
                  <Icon size={13} color={isBack ? "#990000" : (isActive ? "#ffffff" : "#990000")} style={{ flexShrink:0 }} />
                  <span>{btn.label}</span>
                </button>
              );
            })}
          </div>

          {/* Shipment Details Card */}
          <div style={{ ...styles.card, padding:"8px 10px" }}>
            <p style={{ ...styles.cardTitle, fontSize:"16px", marginBottom:"6px" }}>Shipment Details</p>
            <div style={{ ...styles.threeColRow, gap:"8px" }}>
              <LabelField label="AWB Number" value={
                <span style={{ color:"#990000", fontWeight:"700", fontSize:"20px" }}>{data.AwbNo}</span>
              } />
              <LabelField label="Network Number" value={data.NetworkNo} />
              <LabelField label="Origin" value={data.Origin || data.Branch || "—"} />
            </div>
            <div style={{ ...styles.divider, margin:"4px 0" }} />
            <div style={{ ...styles.threeColRow, gap:"8px" }}>
              <LabelField label="Destination" value={`${data.DestinationName} (${data.DestinationCode})`} />
              <div style={{ ...styles.fieldGroup, gap:"1px" }}>
                <span style={{ ...styles.label, fontSize:"10px" }}>Services</span>
                <div style={{ display:"flex", flexWrap:"wrap", gap:3, marginTop:1 }}>
                  <span style={{ ...styles.tag, fontSize:"10px", padding:"1px 5px" }}>{data.ServiceName || data.Service || "—"}</span>
                </div>
              </div>
              <div style={{ ...styles.fieldGroup, gap:"1px" }}>
                <span style={{ ...styles.label, fontSize:"11px" }}>Current Status</span>
                <span style={{ ...styles.labelValue, fontSize:"11px", color:"#990000", display:"flex", alignItems:"center", gap:3 }}>
                  <PackageCheck size={11} color="#990000" />
                  {data.OpsRemark || "In Transit"}
                </span>
                <span style={{ fontSize:"10px", color:"#757575", marginTop:"1px", fontWeight:"500" }}>
                  {fmt(data.ShipDate)}
                </span>
              </div>
            </div>
          </div>

          {/* Info Boxes Row 1 */}
          <div style={styles.boxesRow}>
            {/* Sender / Receiver */}
            <div style={styles.infoBox}>
              <div style={styles.boxHeader}><div style={{ ...styles.boxIconWrap, background:"#FDECEA" }}><User size={16} color="#990000" /></div><p style={styles.boxTitle}>Sender / Receiver</p></div>
              <div style={styles.boxDivider} />
              <DetailRow label="Bill To"    value={data.SenderName}        icon={FileText}      iconColor="#990000" />
              <DetailRow label="Phone No"   value={data.SenderTelephone}   icon={MessageSquare} iconColor="#990000" />
              <DetailRow label="Email ID"   value={data.SenderEmailId || "—"} icon={MessageSquare} iconColor="#990000" />
             <DetailRow
  label="KYC Type"
  value={data.GSTINType}
  icon={FileText}
  iconColor="#990000"
/>

<DetailRow
  label="KYC No"
  value={data.GSTIN}
  icon={FileText}
  iconColor="#990000"
/>
              <div style={{ marginTop:"14px", border:"1px solid #E0E0E0", borderRadius:"12px", padding:"12px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px", background:"#FAFAFA" }}>
                <div>
                  <p style={{ fontSize:11, fontWeight:700, margin:"0 0 8px", color:"#990000", textTransform:"uppercase", letterSpacing:"0.05em" }}>Sender</p>
                  <div style={{ fontSize:12, lineHeight:"1.7", color:"#1a1a1a", fontWeight:500 }}>
                    <div><strong>Name:</strong> {data.SenderName}</div>
                    <div><strong>Contact:</strong> {data.SenderContactPerson}</div>
                    <div><strong>Phone:</strong> {data.SenderTelephone}</div>
                    <div><strong>Email:</strong> {data.SenderEmailId || "—"}</div>
                    <div><strong>Address:</strong> {[data.SenderAddressLine1, data.SenderAddressLine2, data.SenderAddressLine3, data.SenderCity, data.SenderState, data.SenderPincode].filter(Boolean).join(", ")}</div>
                    <div><strong>Code:</strong> {data.SenderCode}</div>
                  </div>
                </div>
                <div>
                  <p style={{ fontSize:11, fontWeight:700, margin:"0 0 8px", color:"#990000", textTransform:"uppercase", letterSpacing:"0.05em" }}>Receiver</p>
                  <div style={{ fontSize:12, lineHeight:"1.7", color:"#1a1a1a", fontWeight:500 }}>
                    <div><strong>Name:</strong> {data.ReceiverName}</div>
                    <div><strong>Contact:</strong> {data.ReceiverContactPerson}</div>
                    <div><strong>Phone:</strong> {data.ReceiverTelephone}</div>
                    <div><strong>Email:</strong> {data.ReceiverEmailid || "—"}</div>
                    <div><strong>Address:</strong> {[data.ReceiverAddressLine1, data.ReceiverAddressLine2, data.ReceiverAddressLine3, data.ReceiverCity, data.ReceiverState, data.ReceiverPincode].filter(Boolean).join(", ")}</div>
                    <div><strong>Code:</strong> {data.ReceiverCode}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Package Details */}
            <div style={styles.infoBox}>
              <div style={styles.boxHeader}><div style={{ ...styles.boxIconWrap, background:"#FDECEA" }}><Package size={16} color="#990000" /></div><p style={styles.boxTitle}>Package Details</p></div>
              <div style={styles.boxDivider} />
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0 16px" }}>
                {buildPkgData(data).map(([label, value]) => (
                  <div key={label} style={{ padding:"7px 0", borderBottom:"1px solid #F0F0F0" }}>
                    <div style={{ fontSize:10, fontWeight:700, color:"#757575", textTransform:"uppercase", letterSpacing:"0.05em", marginBottom:2 }}>{label}</div>
                    <div style={{ fontSize:12, fontWeight:700, color:"#1a1a1a" }}>{value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Flight Details */}
            <div style={styles.infoBox}>
              <div style={styles.boxHeader}><div style={{ ...styles.boxIconWrap, background:"#FDECEA" }}><PlaneTakeoff size={16} color="#990000" /></div><p style={styles.boxTitle}>Flight Details</p></div>
              <div style={styles.boxDivider} />
              <DetailRow label="MAWB No"       value={data.MawbNo || "—"}                                          icon={FileText}     iconColor="#990000" />
              <DetailRow label="Manifest No"   value={data.Mfno || "—"}                                            icon={FileText}     iconColor="#990000" />
              <DetailRow label="Manifest Date" value={fmt(data.MfDate)}                                             icon={Calendar}     iconColor="#990000" />
              <DetailRow label="Shipment Date" value={fmt(data.ShipDate)}                                           icon={Calendar}     iconColor="#990000" />
              <DetailRow label="ALMAWB No"     value={data.FlightDetails?.[0]?.ALMawbno || "—"}                    icon={FileText}     iconColor="#990000" />
              <DetailRow label="Flight No"     value={data.FlightDetails?.[0]?.Flight || "—"}                      icon={PlaneTakeoff} iconColor="#990000" />
              <DetailRow label="Bag No"        value={data.FlightDetails?.[0]?.BagNo || "—"}                       icon={Package}      iconColor="#990000" />
              <DetailRow label="Run No"        value={data.FlightDetails?.[0]?.RunNo || "—"}                       icon={FileText}     iconColor="#990000" />
              <DetailRow label="Flight Date"   value={data.FlightDetails?.[0]?.FlightDate ? fmt(data.FlightDetails[0].FlightDate) : "—"} icon={Calendar} iconColor="#990000" />
              <DetailRow label="Co-Loader"     value={data.CoLoader || "—"}                                         icon={Users}        iconColor="#990000" />
              <DetailRow label="Co-Loader No"  value={data.CoLoaderNo || "—"}                                       icon={FileText}     iconColor="#990000" />
              <DetailRow label="Invoice Value" value={data.InvoiceValue ? `${data.InvoiceValue} ${data.InvoiceCurrency}` : "—"} icon={FileText} iconColor="#990000" />
              <DetailRow label="Invoice No"    value={data.InvoiceNo || "—"}                                        icon={FileText}     iconColor="#990000" />
              <DetailRow label="Invoice Date"  value={fmt(data.InvoiceDate)}                                        icon={Calendar}     iconColor="#990000" />
            </div>
          </div>

          {/* Info Boxes Row 2 */}
          <div style={styles.boxesRow}>
            <div style={styles.infoBox}>
              <div style={styles.boxHeader}><div style={{ ...styles.boxIconWrap, background:"#FDECEA" }}><User size={16} color="#990000" /></div><p style={styles.boxTitle}>Bill Information</p></div>
              <div style={styles.boxDivider} />
              <DetailRow label="Bill No"          value={data.BillNo || "—"}       icon={FileText} iconColor="#990000" />
              <DetailRow label="Duty Bill No"     value={data.DutyBillNo || "—"}   icon={FileText} iconColor="#990000" />
              <DetailRow label="Credit Bill No"   value={data.CRBillNo || "—"}     icon={FileText} iconColor="#990000" />
              <DetailRow label="Customer MF No"   value={data.CustomerMfNo || "—"} icon={FileText} iconColor="#990000" />
              <DetailRow label="Customer Ref No"  value={data.CustomerRefNo || "—"} icon={FileText} iconColor="#990000" />
              <DetailRow label="FYear"            value={data.FYear || "—"}        icon={Calendar} iconColor="#990000" />
            </div>

            <div style={styles.infoBox}>
              <div style={styles.boxHeader}><div style={{ ...styles.boxIconWrap, background:"#FDECEA" }}><Package size={16} color="#990000" /></div><p style={styles.boxTitle}>Remarks</p></div>
              <div style={styles.boxDivider} />
              <DetailRow label="Billing Remark"   value={data.BillingRemark || "—"}    icon={FileText} iconColor="#990000" />
              <DetailRow label="Operation Remark" value={data.OpsRemark || "—"}         icon={FileText} iconColor="#990000" />
              <DetailRow label="Hold"             value={data.Hold === "Y" ? "On Hold" : "No Hold"} icon={FileText} iconColor="#990000" />
              <DetailRow label="Hold Remark"      value={data.HoldRemark || "—"}        icon={FileText} iconColor="#990000" />
              <DetailRow label="Inserted By"      value={data.InsertBy || "—"}          icon={FileText} iconColor="#990000" />
              <DetailRow label="Reason for Export" value={data.ReasonForExport || "—"} icon={FileText} iconColor="#990000" />
              <DetailRow label="Package Type"     value={data.PackageType || "—"}       icon={Package}  iconColor="#990000" />
              <div style={{ marginTop: "12px", display: "flex", gap: "10px" }}>

  <button
    style={styles.actionButton}
    onClick={() => window.open("#", "_blank")}
  >
    KYC Document Download
  </button>

  <button
    style={styles.actionButton}
    onClick={() => window.open("#", "_blank")}
  >
    Invoice Download
  </button>

</div>
              {data.KYCPath && (
                <div style={{ marginTop:"12px" }}>
                  <a href={data.KYCPath} target="_blank" rel="noreferrer" style={{ ...styles.actionButton, textDecoration:"none", display:"inline-block" }}>KYC Document Download</a>
                </div>
              )}
            </div>

            <div style={styles.infoBox}>
              <div style={styles.boxHeader}><div style={{ ...styles.boxIconWrap, background:"#FDECEA" }}><PlaneTakeoff size={16} color="#990000" /></div><p style={styles.boxTitle}>Multiple forwarding Box</p></div>
              <div style={styles.boxDivider} />
              <DetailRow label="Shipment Mode" value={data.ShipmentMode}  icon={Package}   iconColor="#990000" />
              <DetailRow label="Net Code"      value={data.Netcode}       icon={FileText}  iconColor="#990000" />
              <DetailRow label="Net Name"      value={data.Netname}       icon={FileText}  iconColor="#990000" />
              <DetailRow label="Service"       value={data.ServiceName}   icon={PlaneTakeoff} iconColor="#990000" />
              <DetailRow label="Shipper Code"  value={data.ShpCode}       icon={Briefcase} iconColor="#990000" />
              <DetailRow label="Shipper Name"  value={data.ShpName}       icon={Briefcase} iconColor="#990000" />
              <DetailRow label="Branch"        value={data.Branch}        icon={MapPin}    iconColor="#990000" />
              <DetailRow label="ISO Code"      value={data.ISOCode}       icon={FileText}  iconColor="#990000" />
              <DetailRow label="Description"   value={data.Description}   icon={FileText}  iconColor="#990000" />
            </div>
          </div>

          {/* Shipment Tracking Block */}
          <div style={styles.trackingRow}>
            <div style={styles.trackBox}>
              <div style={styles.trackHeader}>
                <span style={styles.trackHeaderText}>Shipment Tracking</span>
                <div style={{ display:"flex", gap:8 }}>
                  <button style={{ display:"flex", alignItems:"center", gap:6, background:"#990000", color:"#fff", border:"none", borderRadius:7, padding:"0 14px", height:34, fontSize:12, fontWeight:600, cursor:"pointer" }}>
                    <Mail size={14} color="#fff" /> Send Email
                  </button>
                  <button style={{ display:"flex", alignItems:"center", gap:6, background:"#25D366", color:"#fff", border:"none", borderRadius:7, padding:"0 14px", height:34, fontSize:12, fontWeight:600, cursor:"pointer" }}>
                    <MessageCircle size={14} color="#fff" /> Send WhatsApp
                  </button>
                </div>
              </div>
              <div style={{ padding:"1.25rem 1.5rem", background:"#ffffff" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1rem" }}>
                  <div style={{ background:"#FDECEA", padding:"6px 10px", borderRadius:"6px" }}>
                    <span style={{ fontSize:14, fontWeight:700, color:"#990000" }}>AWB-{data.AwbNo}</span>
                  </div>
                  <span style={{ background:"#FDECEA", color:"#990000", fontSize:12, fontWeight:700, padding:"4px 12px", borderRadius:6 }}>
                    {data.OpsRemark || "In Transit"}
                  </span>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:8, flexWrap:"wrap", marginBottom:"1.25rem" }}>
                  <div style={styles.detailChip}><span style={styles.detailChipLabel}>Destination</span><span style={styles.detailChipValue}><ArrowRight size={12} color="#990000" style={{ flexShrink:0 }} />{data.DestinationCode}</span></div>
                  <span style={{ color:"#E0E0E0", fontSize:14 }}>|</span>
                  <div style={styles.detailChip}><span style={styles.detailChipLabel}>Carrier</span><span style={styles.detailChipValue}>{data.CoLoader || data.ShpName}</span></div>
                </div>
                <div style={{ padding:"1rem", background:"#FAFAFA", borderRadius:8, border:"1px solid #E0E0E0" }}>
                  <p style={{ margin:"0 0 8px", fontSize:12, fontWeight:700, color:"#757575", textTransform:"uppercase", letterSpacing:".06em" }}>Dimension Details</p>
                  <p style={{ margin:0, fontSize:12, color:"#1a1a1a", fontWeight:500 }}>{data.VolDimDetails || "—"}</p>
                </div>
              </div>
            </div>
            <RemarksBox />
          </div>

          {/* PCS Details + Custom Invoice */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginTop:"1.25rem" }}>
            {/* PCS Details */}
            <div style={{ ...styles.infoBox, overflow:"hidden" }}>
              <div style={styles.boxHeader}><div style={{ ...styles.boxIconWrap, background:"#FDECEA" }}><Package size={16} color="#990000" /></div><p style={styles.boxTitle}>PCS Details</p></div>
              <div style={styles.boxDivider} />
              <div style={{ overflowX:"auto" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", minWidth:500 }}>
                  <thead>
                    <tr>{PCS_COLS.map((col) => <th key={col.key} style={{ ...thStyle, width:col.w }}>{col.label}</th>)}</tr>
                  </thead>
                  <tbody>
                    {(data.PiecesDetailsTable || []).map((row, i) => (
                      <tr key={i} style={{ background: i % 2 === 0 ? "#ffffff" : "#FAFAFA" }}>
                        <td style={{ ...tdStyle, fontWeight:700, color:"#990000" }}>BOX-0{row.BoxNo}</td>
                        <td style={tdStyle}>{row.Length} cm</td>
                        <td style={tdStyle}>{row.Width} cm</td>
                        <td style={tdStyle}>{row.Height} cm</td>
                        <td style={tdStyle}>{row.VolWeight} kg</td>
                        <td style={tdStyle}>{row.ActWeight} kg</td>
                        <td style={{ ...tdStyle, fontWeight:700, color:"#990000" }}>{row.ChgWeight} kg</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr style={{ background:"#FDECEA", borderTop:"2px solid #990000" }}>
                      <td style={{ ...tdStyle, fontWeight:700, color:"#990000" }}>Total</td>
                      <td style={tdStyle} colSpan={3}></td>
                      <td style={{ ...tdStyle, fontWeight:700, color:"#990000" }}>{data.VolWeight} kg</td>
                      <td style={{ ...tdStyle, fontWeight:700, color:"#990000" }}>{data.ActWeight} kg</td>
                      <td style={{ ...tdStyle, fontWeight:700, color:"#990000" }}>{data.ChgWeight} kg</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Custom Invoice */}
            <div style={{ ...styles.infoBox, overflow:"hidden" }}>
              <div style={styles.boxHeader}>
                <div style={{ ...styles.boxIconWrap, background:"#FDECEA" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#990000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
                  </svg>
                </div>
                <p style={styles.boxTitle}>Custom Invoice</p>
              </div>
              <div style={styles.boxDivider} />
              <div style={{ overflowX:"auto" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", minWidth:600 }}>
                  <thead>
                    <tr>{INV_COLS.map((col) => <th key={col.key} style={{ ...thStyle, width:col.w }}>{col.label}</th>)}</tr>
                  </thead>
                  <tbody>
                    {(data.InvoiceDetailsTable || []).map((row, i) => (
                      <tr key={i} style={{ background: i % 2 === 0 ? "#ffffff" : "#FAFAFA" }}>
                        <td style={{ ...tdStyle, fontWeight:700, color:"#990000" }}>BOX-{row.InvBoxNo}</td>
                        <td style={{ ...tdStyle, fontWeight:600 }}>{row.Description}</td>
                        <td style={tdStyle}>{row.HSCode || "—"}</td>
                        <td style={tdStyle}>{row.HTSCode || "—"}</td>
                        <td style={tdStyle}><span style={{ background:"#FDECEA", color:"#990000", fontSize:10, fontWeight:700, padding:"2px 7px", borderRadius:4 }}>{row.UnitType}</span></td>
                        <td style={{ ...tdStyle, textAlign:"center" }}>{row.Qty}</td>
                        <td style={tdStyle}>₹{row.Rate}</td>
                        <td style={tdStyle}>₹{row.Amount}</td>
                        <td style={{ ...tdStyle, textAlign:"center" }}>{row.ShipPieceIGST}%</td>
                        <td style={tdStyle}>{row.PieceWt} kg</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr style={{ background:"#FDECEA", borderTop:"2px solid #990000" }}>
                      <td style={{ ...tdStyle, fontWeight:700, color:"#990000" }} colSpan={5}>Grand Total</td>
                      <td style={{ ...tdStyle, fontWeight:700, color:"#990000", textAlign:"center" }}>
                        {(data.InvoiceDetailsTable || []).reduce((s, r) => s + (r.Qty || 0), 0)}
                      </td>
                      <td style={tdStyle}></td>
                      <td style={{ ...tdStyle, fontWeight:700, color:"#990000" }}>
                        ₹{(data.InvoiceDetailsTable || []).reduce((s, r) => s + (r.Amount || 0), 0).toFixed(2)}
                      </td>
                      <td style={tdStyle}></td>
                      <td style={{ ...tdStyle, fontWeight:700, color:"#990000" }}>
                        {(data.InvoiceDetailsTable || []).reduce((s, r) => s + (r.PieceWt || 0), 0).toFixed(2)} kg
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              {data.AmountDetailsTable && data.AmountDetailsTable[0] && (
                <div style={{ marginTop:12, background:"#FDECEA", border:"1px solid #990000", borderRadius:8, padding:".5rem .75rem", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <span style={{ fontSize:12, fontWeight:700, color:"#990000", textTransform:"uppercase", letterSpacing:".06em" }}>Net Total (incl. SGST + CGST)</span>
                  <span style={{ fontSize:14, fontWeight:700, color:"#990000" }}>₹{data.AmountDetailsTable[0].NetTotal?.toFixed(2)}</span>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

const styles = {
  page: { background:"#FAFAFA", minHeight:"100vh", width:"100%", padding:"1.75rem 2rem", fontFamily:"'Inter', sans-serif", boxSizing:"border-box" },
  header: { marginBottom:"1.25rem" },
  pageTitle: { fontSize:24, fontWeight:700, color:"#1a1a1a", margin:0, letterSpacing:"-0.02em" },
  pageSubtitle: { fontSize:13, color:"#757575", marginTop:4, fontWeight:500 },
  actionButtonsRow: { display:"flex", alignItems:"center", justifyContent:"flex-end", gap:6, flexWrap:"wrap", marginBottom:"1.25rem", width:"100%" },
  searchBar: { display:"flex", alignItems:"center", gap:10, background:"#ffffff", border:"1px solid #E0E0E0", borderRadius:9, padding:"0 12px", height:44, boxShadow:"0 1px 3px rgba(0,0,0,0.04)", width:"100%", boxSizing:"border-box", marginBottom:8 },
  searchInput: { flex:1, border:"none", outline:"none", fontSize:13, color:"#1a1a1a", background:"transparent", minWidth:0, fontWeight:500 },
  clearBtn: { background:"none", border:"none", cursor:"pointer", padding:3, display:"flex", alignItems:"center" },
  searchBtn: { display:"flex", alignItems:"center", gap:6, background:"#990000", color:"#ffffff", border:"none", borderRadius:7, padding:"0 16px", height:32, fontSize:12, fontWeight:600, cursor:"pointer", flexShrink:0 },
  topActionBtn: { display:"flex", alignItems:"center", gap:5, background:"#FDECEA", color:"#990000", border:"1.5px solid #f0c0c0", borderRadius:7, padding:"0 13px", height:34, fontSize:12, fontWeight:600, cursor:"pointer", whiteSpace:"nowrap" },
  topActionBtnActive: { background:"#990000", color:"#ffffff", border:"1.5px solid #990000" },
  topActionBtnOutline: { background:"#ffffff", color:"#990000", border:"1.5px solid #E0E0E0" },
  card: { width:"100%", background:"#ffffff", border:"1px solid #E0E0E0", borderRadius:12, padding:"1.25rem 1.5rem", boxShadow:"0 1px 4px rgba(0,0,0,0.02)", boxSizing:"border-box", marginBottom:"1.25rem" },
  cardTitle: { fontSize:15, fontWeight:700, color:"#1a1a1a", marginBottom:"1.25rem" },
  threeColRow: { display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16, alignItems:"start" },
  fieldGroup: { display:"flex", flexDirection:"column" },
  label: { display:"block", fontSize:11, fontWeight:700, color:"#757575", textTransform:"uppercase", letterSpacing:"0.06em", marginBottom:5 },
  labelValue: { fontSize:14, fontWeight:600, color:"#1a1a1a", lineHeight:1.4 },
  tag: { display:"inline-block", background:"#FDECEA", color:"#990000", fontSize:11, fontWeight:600, padding:"2px 8px", borderRadius:5, border:"1px solid #E0E0E0" },
  divider: { height:1, background:"#E0E0E0", margin:"1.25rem 0" },
  boxesRow: { display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16, marginTop:"1.25rem" },
  infoBox: { background:"#ffffff", border:"1px solid #E0E0E0", borderRadius:12, padding:"1.25rem", boxShadow:"0 1px 3px rgba(0,0,0,0.02)" },
  boxHeader: { display:"flex", alignItems:"center", gap:10 },
  boxIconWrap: { width:28, height:28, borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 },
  boxTitle: { fontSize:14, fontWeight:700, color:"#1a1a1a", margin:0 },
  boxDivider: { height:1, background:"#E0E0E0", margin:"1rem 0 0.75rem" },
  detailRow: { display:"flex", justifyContent:"space-between", alignItems:"center", padding:"6px 0" },
  detailLabel: { fontSize:12, color:"#757575", fontWeight:500 },
  detailValue: { fontSize:12, color:"#1a1a1a", fontWeight:600, textAlign:"right" },
  trackingRow: { display:"grid", gridTemplateColumns:"2fr 1fr", gap:16, marginTop:"1.25rem" },
  trackBox: { background:"#ffffff", border:"1px solid #E0E0E0", borderRadius:12, boxShadow:"0 1px 3px rgba(0,0,0,0.02)", display:"flex", flexDirection:"column" },
  clubBox: { background:"#ffffff", border:"1px solid #E0E0E0", borderRadius:12, boxShadow:"0 1px 3px rgba(0,0,0,0.02)", display:"flex", flexDirection:"column" },
  trackHeader: { padding:"1rem 1.25rem", borderBottom:"1px solid #E0E0E0", display:"flex", justifyContent:"space-between", alignItems:"center" },
  trackHeaderText: { fontSize:14, fontWeight:700, color:"#1a1a1a" },
  detailChip: { display:"flex", flexDirection:"column", gap:2 },
  detailChipLabel: { fontSize:10, fontWeight:700, color:"#757575", textTransform:"uppercase", letterSpacing:"0.06em" },
  detailChipValue: { fontSize:13, fontWeight:600, color:"#1a1a1a", display:"flex", alignItems:"center", gap:4 },
  actionButton: { background:"#990000", color:"#fff", border:"none", padding:"10px 16px", borderRadius:"6px", cursor:"pointer", fontSize:"13px", fontWeight:"600" },
};
