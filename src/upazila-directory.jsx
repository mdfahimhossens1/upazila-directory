import { useState, useMemo } from "react";

// ════════════════════════════════════════════════════════════
//  INITIAL DATA
// ════════════════════════════════════════════════════════════
const CATEGORIES = [
  { id: "admin", label: "প্রশাসন", icon: "🏛️", color: "#1d4ed8" },
  { id: "health", label: "স্বাস্থ্য", icon: "🏥", color: "#059669" },
  { id: "education", label: "শিক্ষা", icon: "🎓", color: "#7c3aed" },
  { id: "police", label: "আইন-শৃঙ্খলা", icon: "👮", color: "#dc2626" },
  { id: "agriculture", label: "কৃষি", icon: "🌾", color: "#65a30d" },
  { id: "land", label: "ভূমি", icon: "📜", color: "#b45309" },
  { id: "social", label: "সমাজসেবা", icon: "🤝", color: "#0891b2" },
  { id: "religious", label: "ধর্মীয়", icon: "🕌", color: "#4f46e5" },
  { id: "ngo", label: "এনজিও / বেসরকারি", icon: "🏢", color: "#0d9488" },
  { id: "bank", label: "ব্যাংক / আর্থিক", icon: "🏦", color: "#9333ea" },
  { id: "utility", label: "বিদ্যুৎ / পানি / গ্যাস", icon: "⚡", color: "#ea580c" },
  { id: "transport", label: "যোগাযোগ / পরিবহন", icon: "🚌", color: "#0369a1" },
];

const INITIAL_ENTRIES = [
  { id:1, name:"মোঃ রফিকুল ইসলাম", designation:"উপজেলা নির্বাহী অফিসার (UNO)", office:"উপজেলা নির্বাহী অফিস", category:"admin", phone:"01711-000001", phone2:"02477-00001", address:"উপজেলা পরিষদ চত্বর, ডুমুরিয়া, খুলনা", email:"uno.dumuria@mopa.gov.bd", approved:true, featured:true },
  { id:2, name:"ডাঃ সুমাইয়া বেগম", designation:"উপজেলা স্বাস্থ্য ও পরিবার পরিকল্পনা কর্মকর্তা", office:"উপজেলা স্বাস্থ্য কমপ্লেক্স", category:"health", phone:"01711-000002", address:"ডুমুরিয়া স্বাস্থ্য কমপ্লেক্স, ডুমুরিয়া", email:"health.dumuria@dhis.gov.bd", approved:true, featured:true },
  { id:3, name:"মোঃ শাহাদাত হোসেন", designation:"উপজেলা শিক্ষা অফিসার", office:"উপজেলা শিক্ষা অফিস", category:"education", phone:"01711-000003", address:"উপজেলা পরিষদ, ডুমুরিয়া, খুলনা", approved:true, featured:false },
  { id:4, name:"মোঃ আরিফ হোসেন", designation:"ভারপ্রাপ্ত কর্মকর্তা (OC)", office:"ডুমুরিয়া থানা", category:"police", phone:"01711-000004", phone2:"01320-000001", address:"ডুমুরিয়া থানা, ডুমুরিয়া, খুলনা", approved:true, featured:true },
  { id:5, name:"কৃষিবিদ নাসরিন আক্তার", designation:"উপজেলা কৃষি অফিসার", office:"উপজেলা কৃষি অফিস", category:"agriculture", phone:"01711-000005", address:"উপজেলা পরিষদ চত্বর, ডুমুরিয়া", approved:true, featured:false },
  { id:6, name:"মোঃ কামাল হোসেন", designation:"সহকারী কমিশনার (ভূমি)", office:"উপজেলা ভূমি অফিস", category:"land", phone:"01711-000006", address:"উপজেলা ভূমি অফিস, ডুমুরিয়া, খুলনা", approved:true, featured:false },
  { id:7, name:"মোসাম্মৎ ফরিদা বেগম", designation:"উপজেলা সমাজসেবা অফিসার", office:"উপজেলা সমাজসেবা অফিস", category:"social", phone:"01711-000007", address:"উপজেলা পরিষদ, ডুমুরিয়া", approved:true, featured:false },
  { id:8, name:"হাজী মোঃ রফিক", designation:"শাখা ব্যবস্থাপক", office:"সোনালী ব্যাংক, ডুমুরিয়া শাখা", category:"bank", phone:"01711-000008", address:"ডুমুরিয়া বাজার, ডুমুরিয়া, খুলনা", approved:true, featured:false },
  { id:9, name:"মোঃ ইব্রাহিম খলিল", designation:"উপ-বিভাগীয় প্রকৌশলী", office:"বাংলাদেশ বিদ্যুৎ উন্নয়ন বোর্ড", category:"utility", phone:"01711-000009", phone2:"01320-000002", address:"ডুমুরিয়া পল্লী বিদ্যুৎ সমিতি", approved:true, featured:false },
  { id:10, name:"মোঃ সাইফুল ইসলাম", designation:"উপজেলা ইমাম প্রশিক্ষণ একাডেমি প্রধান", office:"ইসলামিক ফাউন্ডেশন", category:"religious", phone:"01711-000010", address:"ডুমুরিয়া, খুলনা", approved:true, featured:false },
  { id:11, name:"তানভীর আহমেদ", designation:"প্রকল্প সমন্বয়কারী", office:"ব্র্যাক — ডুমুরিয়া অফিস", category:"ngo", phone:"01711-000011", address:"ডুমুরিয়া বাজার রোড, খুলনা", approved:true, featured:false },
  { id:12, name:"মোঃ জামাল উদ্দিন", designation:"উপজেলা পরিবার পরিকল্পনা অফিসার", office:"উপজেলা পরিবার পরিকল্পনা অফিস", category:"health", phone:"01711-000012", address:"উপজেলা স্বাস্থ্য কমপ্লেক্স, ডুমুরিয়া", approved:true, featured:false },
];

const PENDING_INITIAL = [
  { id:101, name:"মোঃ রাসেল মিয়া", designation:"পোস্টমাস্টার", office:"ডুমুরিয়া ডাকঘর", category:"admin", phone:"01812-111001", address:"ডুমুরিয়া বাজার, খুলনা", submittedBy:"জনাব আব্দুল করিম", submittedAt:"২০২৪-০৬-১০", approved:false },
  { id:102, name:"ডাঃ মনির হোসেন", designation:"মেডিকেল অফিসার", office:"উপজেলা স্বাস্থ্য কমপ্লেক্স", category:"health", phone:"01912-222002", address:"ডুমুরিয়া স্বাস্থ্য কমপ্লেক্স", submittedBy:"জনাব সাজিদ", submittedAt:"২০২৪-০৬-১২", approved:false },
];

// ════════════════════════════════════════════════════════════
//  HELPERS
// ════════════════════════════════════════════════════════════
const genId = () => Date.now() + Math.floor(Math.random() * 1000);
const cat = (id) => CATEGORIES.find(c => c.id === id);

// ════════════════════════════════════════════════════════════
//  ROOT APP
// ════════════════════════════════════════════════════════════
export default function App() {
  const [panel, setPanel] = useState("public"); // public | admin | login
  const [adminPass, setAdminPass] = useState("");
  const [adminErr, setAdminErr] = useState(false);
  const ADMIN_PASS = "admin1234";

  const [entries, setEntries] = useState(INITIAL_ENTRIES);
  const [pending, setPending] = useState(PENDING_INITIAL);

  const approve = (id) => {
    const item = pending.find(p => p.id === id);
    if (item) {
      setEntries(e => [...e, { ...item, approved: true, featured: false }]);
      setPending(p => p.filter(x => x.id !== id));
    }
  };
  const reject = (id) => setPending(p => p.filter(x => x.id !== id));
  const addEntry = (entry) => setEntries(e => [...e, entry]);
  const addPending = (entry) => setPending(p => [...p, entry]);
  const deleteEntry = (id) => setEntries(e => e.filter(x => x.id !== id));
  const toggleFeatured = (id) => setEntries(e => e.map(x => x.id === id ? { ...x, featured: !x.featured } : x));

  const loginAdmin = () => {
    if (adminPass === ADMIN_PASS) { setPanel("admin"); setAdminErr(false); setAdminPass(""); }
    else setAdminErr(true);
  };

  return (
    <div style={{ fontFamily: "'Hind Siliguri', 'Noto Sans Bengali', sans-serif", background: "#f1f5f9", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@300;400;500;600;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:#cbd5e1;border-radius:4px}
        @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        @keyframes slideDown{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
        .card{transition:box-shadow .2s,transform .2s;cursor:pointer;}
        .card:hover{transform:translateY(-3px);box-shadow:0 12px 32px rgba(0,0,0,.12)!important;}
        .btn{cursor:pointer;transition:all .18s;border:none;outline:none;}
        .btn:hover{filter:brightness(1.08);}
        input,select,textarea{outline:none;font-family:inherit;}
        @media (max-width: 768px) {
          .admin-tabs { flex-wrap: wrap; }
          .admin-tabs button { padding: 6px 12px !important; font-size: 11px !important; }
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>

      {panel === "login" ? (
        <LoginScreen pass={adminPass} setPass={setAdminPass} err={adminErr} onLogin={loginAdmin} onBack={() => setPanel("public")} />
      ) : panel === "admin" ? (
        <AdminPanel entries={entries} pending={pending} approve={approve} reject={reject}
          onAdd={addEntry} onDelete={deleteEntry} onToggleFeatured={toggleFeatured}
          onLogout={() => setPanel("public")} />
      ) : (
        <PublicPanel entries={entries} onAddPending={addPending} onAdminClick={() => setPanel("login")} />
      )}
    </div>
  );
}

// ════════════════════════════════════════════════════════════
//  LOGIN
// ════════════════════════════════════════════════════════════
function LoginScreen({ pass, setPass, err, onLogin, onBack }) {
  return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center",
      background:"linear-gradient(135deg,#1e3a8a 0%,#1d4ed8 50%,#2563eb 100%)", padding:20 }}>
      <div style={{ background:"#fff", borderRadius:24, padding:40, width:"100%", maxWidth:400,
        boxShadow:"0 32px 80px rgba(0,0,0,.25)", animation:"fadeUp .4s ease" }}>
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ fontSize:52, marginBottom:12 }}>🔐</div>
          <div style={{ fontSize:22, fontWeight:700, color:"#1e3a8a" }}>এডমিন প্যানেল</div>
          <div style={{ color:"#64748b", fontSize:14, marginTop:6 }}>শুধুমাত্র অনুমোদিত ব্যক্তির জন্য</div>
        </div>
        <input type="password" value={pass} onChange={e => setPass(e.target.value)}
          onKeyDown={e => e.key === "Enter" && onLogin()}
          placeholder="পাসওয়ার্ড লিখুন"
          style={{ width:"100%", border:`2px solid ${err?"#ef4444":"#e2e8f0"}`,
            padding:"13px 16px", borderRadius:12, fontSize:15, marginBottom:8,
            background: err?"#fef2f2":"#f8fafc", color:"#1e293b" }} />
        {err && <div style={{ color:"#ef4444", fontSize:13, marginBottom:8 }}>❌ ভুল পাসওয়ার্ড! আবার চেষ্টা করুন।</div>}
        <button className="btn" onClick={onLogin} style={{ width:"100%",
          background:"linear-gradient(135deg,#1d4ed8,#1e3a8a)", color:"#fff",
          padding:"14px", borderRadius:12, fontSize:16, fontWeight:700, marginBottom:12,
          boxShadow:"0 8px 24px rgba(29,78,216,.35)" }}>
          প্রবেশ করুন →
        </button>
        <button className="btn" onClick={onBack} style={{ width:"100%",
          background:"#f1f5f9", color:"#64748b", padding:"12px", borderRadius:12, fontSize:14 }}>
          ← পাবলিক সাইটে ফিরুন
        </button>
        <div style={{ textAlign:"center", marginTop:16, color:"#94a3b8", fontSize:12 }}>
          Demo পাসওয়ার্ড: <b style={{color:"#1d4ed8"}}>admin1234</b>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
//  PUBLIC PANEL
// ════════════════════════════════════════════════════════════
function PublicPanel({ entries, onAddPending, onAdminClick }) {
  const [search, setSearch] = useState("");
  const [selCat, setSelCat] = useState("all");
  const [selected, setSelected] = useState(null);
  const [showSubmit, setShowSubmit] = useState(false);
  const [submitDone, setSubmitDone] = useState(false);
  const [form, setForm] = useState({ name:"", designation:"", office:"", category:"admin", phone:"", phone2:"", address:"", email:"", submittedBy:"" });

  const approved = entries.filter(e => e.approved);
  const featured = approved.filter(e => e.featured);

  const filtered = useMemo(() => {
    let list = approved;
    if (selCat !== "all") list = list.filter(e => e.category === selCat);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(e =>
        e.name.toLowerCase().includes(q) ||
        e.designation.toLowerCase().includes(q) ||
        e.office.toLowerCase().includes(q) ||
        (e.phone && e.phone.includes(q))
      );
    }
    return list;
  }, [approved, selCat, search]);

  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.designation) return;
    onAddPending({ ...form, id: genId(), approved: false, submittedAt: new Date().toLocaleDateString("bn-BD"), submittedBy: form.submittedBy || "অজ্ঞাত" });
    setSubmitDone(true);
    setTimeout(() => { setShowSubmit(false); setSubmitDone(false); setForm({ name:"",designation:"",office:"",category:"admin",phone:"",phone2:"",address:"",email:"",submittedBy:"" }); }, 2500);
  };

  const c = (id) => cat(id);

  return (
    <div style={{ minHeight:"100vh" }}>
      {/* ── TOP NAV */}
      <nav style={{ background:"linear-gradient(135deg,#1e3a8a 0%,#1d4ed8 60%,#3b82f6 100%)",
        padding:"0 20px", position:"sticky", top:0, zIndex:100,
        boxShadow:"0 4px 20px rgba(30,58,138,.3)" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", height:60, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ width:40, height:40, borderRadius:10, background:"rgba(255,255,255,.15)",
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>🏘️</div>
            <div>
              <div style={{ color:"#fff", fontWeight:700, fontSize:17, lineHeight:1.1 }}>ডুমুরিয়া উপজেলা</div>
              <div style={{ color:"#93c5fd", fontSize:11 }}>তথ্য ও যোগাযোগ সেবা পোর্টাল</div>
            </div>
          </div>
          <div style={{ display:"flex", gap:10, alignItems:"center" }}>
            <div style={{ color:"#bfdbfe", fontSize:12 }}>✅ {approved.length} তথ্য</div>
            <button className="btn" onClick={() => setShowSubmit(true)} style={{
              background:"rgba(255,255,255,.15)", border:"1px solid rgba(255,255,255,.3)",
              color:"#fff", padding:"8px 16px", borderRadius:50, fontSize:13 }}>
              + তথ্য যোগ করুন
            </button>
            <button className="btn" onClick={onAdminClick} style={{
              background:"rgba(255,255,255,.1)", border:"1px solid rgba(255,255,255,.2)",
              color:"#fff", padding:"8px 14px", borderRadius:50, fontSize:12 }}>
              🔐 এডমিন
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO */}
      <div style={{ background:"linear-gradient(160deg,#1e3a8a,#1d4ed8)", padding:"36px 20px 60px" }}>
        <div style={{ maxWidth:700, margin:"0 auto", textAlign:"center" }}>
          <div style={{ fontSize:13, color:"#93c5fd", letterSpacing:2, marginBottom:10, fontWeight:600 }}>
            🇧🇩 বাংলাদেশ · খুলনা জেলা
          </div>
          <h1 style={{ color:"#fff", fontSize:"clamp(1.6rem,4vw,2.6rem)", fontWeight:700, marginBottom:12, lineHeight:1.3 }}>
            সরকারি ও বেসরকারি অফিস<br/>কর্মকর্তাদের তথ্যভাণ্ডার
          </h1>
          <p style={{ color:"#bfdbfe", fontSize:15, marginBottom:28, lineHeight:1.8 }}>
            যেকোনো সরকারি সেবার জন্য প্রয়োজনীয় কর্মকর্তার নাম, মোবাইল নম্বর ও অফিসের ঠিকানা খুঁজে নিন।
          </p>
          {/* Search */}
          <div style={{ position:"relative", maxWidth:500, margin:"0 auto" }}>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="নাম, পদবি বা অফিস খুঁজুন..."
              style={{ width:"100%", padding:"15px 52px 15px 20px", borderRadius:50,
                border:"2px solid rgba(255,255,255,.25)", background:"rgba(255,255,255,.12)",
                color:"#fff", fontSize:15, backdropFilter:"blur(8px)" }} />
            <span style={{ position:"absolute", right:18, top:"50%", transform:"translateY(-50%)", fontSize:20 }}>🔍</span>
          </div>
        </div>
      </div>

      <div style={{ maxWidth:1100, margin:"-28px auto 0", padding:"0 16px 40px" }}>

        {/* ── FEATURED */}
        {featured.length > 0 && selCat === "all" && !search && (
          <div style={{ marginBottom:28 }}>
            <div style={{ fontSize:13, fontWeight:700, color:"#64748b", letterSpacing:1, marginBottom:14 }}>
              ⭐ গুরুত্বপূর্ণ যোগাযোগ
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))", gap:14 }}>
              {featured.map(e => (
                <div key={e.id} className="card" onClick={() => setSelected(e)} style={{
                  background:"#fff", borderRadius:18, padding:20,
                  border:"2px solid #dbeafe", boxShadow:"0 4px 16px rgba(29,78,216,.08)",
                  animation:"fadeUp .3s ease" }}>
                  <div style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
                    <div style={{ width:44, height:44, borderRadius:12, flexShrink:0,
                      background:`${c(e.category)?.color}18`, border:`1.5px solid ${c(e.category)?.color}33`,
                      display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>
                      {c(e.category)?.icon}
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontWeight:700, fontSize:14, color:"#1e293b", marginBottom:2 }}>{e.name}</div>
                      <div style={{ color:"#64748b", fontSize:12, marginBottom:6 }}>{e.designation}</div>
                      <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                        <span style={{ fontSize:12 }}>📞</span>
                        <a href={`tel:${e.phone}`} onClick={ev => ev.stopPropagation()}
                          style={{ color:"#1d4ed8", fontWeight:700, fontSize:14, textDecoration:"none" }}>
                          {e.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── CATEGORY PILLS */}
        <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:20 }}>
          <button className="btn" onClick={() => setSelCat("all")} style={{
            background: selCat==="all" ? "#1d4ed8" : "#fff",
            color: selCat==="all" ? "#fff" : "#475569",
            border:`1.5px solid ${selCat==="all"?"#1d4ed8":"#e2e8f0"}`,
            padding:"7px 16px", borderRadius:50, fontSize:13, fontWeight:600 }}>
            🗂️ সব ({approved.length})
          </button>
          {CATEGORIES.map(cat => {
            const count = approved.filter(e => e.category === cat.id).length;
            const active = selCat === cat.id;
            return (
              <button key={cat.id} className="btn" onClick={() => setSelCat(cat.id)} style={{
                background: active ? cat.color : "#fff",
                color: active ? "#fff" : "#475569",
                border:`1.5px solid ${active ? cat.color : "#e2e8f0"}`,
                padding:"7px 14px", borderRadius:50, fontSize:12, fontWeight:600 }}>
                {cat.icon} {cat.label} ({count})
              </button>
            );
          })}
        </div>

        {/* ── RESULTS COUNT */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
          <div style={{ color:"#64748b", fontSize:13 }}>
            {search && `"${search}" — `}{filtered.length}টি ফলাফল পাওয়া গেছে
          </div>
          {(search || selCat !== "all") && (
            <button className="btn" onClick={() => { setSearch(""); setSelCat("all"); }} style={{
              background:"#fef2f2", border:"1px solid #fecaca",
              color:"#dc2626", padding:"5px 12px", borderRadius:20, fontSize:12 }}>
              ✕ ফিল্টার সরান
            </button>
          )}
        </div>

        {/* ── ENTRIES GRID */}
        {filtered.length === 0 ? (
          <div style={{ textAlign:"center", padding:"60px 20px", background:"#fff", borderRadius:20 }}>
            <div style={{ fontSize:52 }}>🔍</div>
            <div style={{ color:"#1e3a8a", fontSize:18, fontWeight:700, marginTop:12 }}>কোনো তথ্য পাওয়া যায়নি</div>
            <div style={{ color:"#94a3b8", marginTop:8 }}>অনুগ্রহ করে অন্য শব্দ দিয়ে খুঁজুন</div>
          </div>
        ) : (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:16 }}>
            {filtered.map((e, i) => (
              <EntryCard key={e.id} e={e} onClick={() => setSelected(e)} index={i} />
            ))}
          </div>
        )}
      </div>

      {/* ── DETAIL MODAL */}
      {selected && <DetailModal e={selected} onClose={() => setSelected(null)} />}

      {/* ── SUBMIT MODAL */}
      {showSubmit && (
        <Modal onClose={() => setShowSubmit(false)} title="নতুন তথ্য জমা দিন">
          {submitDone ? (
            <div style={{ textAlign:"center", padding:40 }}>
              <div style={{ fontSize:56 }}>✅</div>
              <div style={{ fontSize:18, fontWeight:700, color:"#059669", marginTop:12 }}>ধন্যবাদ!</div>
              <div style={{ color:"#64748b", marginTop:8 }}>আপনার তথ্য এডমিনের কাছে পাঠানো হয়েছে। অনুমোদনের পর এটি সাইটে দেখা যাবে।</div>
            </div>
          ) : (
            <SubmitForm form={form} setForm={setForm} onSubmit={handleSubmit} />
          )}
        </Modal>
      )}

      {/* FOOTER */}
      <div style={{ background:"#1e3a8a", padding:"28px 20px", textAlign:"center", color:"#93c5fd", fontSize:13 }}>
        <div style={{ fontSize:20, marginBottom:6 }}>🏘️ ডুমুরিয়া উপজেলা তথ্য পোর্টাল</div>
        <div>একটি সেবামূলক উদ্যোগ · যেকোনো সমস্যায় এডমিনের সাথে যোগাযোগ করুন</div>
        <div style={{ marginTop:8, color:"#60a5fa", fontSize:12 }}>
          ⚠️ এই সাইটে তথ্য যোগ করুন — এডমিন অনুমোদনের পর প্রকাশিত হবে
        </div>
      </div>
    </div>
  );
}

// ── Entry Card ──────────────────────────────────────────────
function EntryCard({ e, onClick, index }) {
  const c = cat(e.category);
  return (
    <div className="card" onClick={onClick} style={{
      background:"#fff", borderRadius:20, padding:20,
      border:"1.5px solid #f1f5f9", boxShadow:"0 2px 10px rgba(0,0,0,.06)",
      animation:`fadeUp .3s ease ${(index%8)*.04}s both` }}>
      <div style={{ display:"flex", gap:14, alignItems:"flex-start", marginBottom:14 }}>
        <div style={{ width:52, height:52, borderRadius:14, flexShrink:0,
          background:`${c?.color}15`, border:`2px solid ${c?.color}25`,
          display:"flex", alignItems:"center", justifyContent:"center", fontSize:26 }}>
          {c?.icon}
        </div>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ fontWeight:700, fontSize:15, color:"#1e293b", marginBottom:3 }}>{e.name}</div>
          <div style={{ color:"#64748b", fontSize:12, lineHeight:1.4 }}>{e.designation}</div>
        </div>
        {e.featured && <span style={{ fontSize:14 }}>⭐</span>}
      </div>

      <div style={{ background:"#f8fafc", borderRadius:10, padding:"10px 12px", marginBottom:12, fontSize:12, color:"#64748b" }}>
        🏢 {e.office}
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:14 }}>📞</span>
          <a href={`tel:${e.phone}`} onClick={ev => ev.stopPropagation()}
            style={{ color:"#1d4ed8", fontWeight:700, fontSize:15, textDecoration:"none",
              background:"#dbeafe", padding:"2px 10px", borderRadius:20 }}>
            {e.phone}
          </a>
          {e.phone2 && (
            <a href={`tel:${e.phone2}`} onClick={ev => ev.stopPropagation()}
              style={{ color:"#059669", fontWeight:600, fontSize:13, textDecoration:"none",
                background:"#d1fae5", padding:"2px 10px", borderRadius:20 }}>
              {e.phone2}
            </a>
          )}
        </div>
        {e.address && (
          <div style={{ fontSize:12, color:"#94a3b8", display:"flex", gap:6, alignItems:"flex-start" }}>
            <span>📍</span><span style={{ lineHeight:1.5 }}>{e.address}</span>
          </div>
        )}
      </div>

      <div style={{ marginTop:12, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <span style={{ background:`${c?.color}15`, color:c?.color, border:`1px solid ${c?.color}30`,
          fontSize:11, padding:"3px 10px", borderRadius:20, fontWeight:600 }}>
          {c?.icon} {c?.label}
        </span>
        <span style={{ color:"#94a3b8", fontSize:11 }}>বিস্তারিত →</span>
      </div>
    </div>
  );
}

// ── Detail Modal ────────────────────────────────────────────
function DetailModal({ e, onClose }) {
  const c = cat(e.category);
  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.5)",
      zIndex:500, display:"flex", alignItems:"center", justifyContent:"center",
      padding:20, backdropFilter:"blur(4px)" }}>
      <div onClick={ev => ev.stopPropagation()} style={{ background:"#fff", borderRadius:24,
        width:"100%", maxWidth:500, overflow:"hidden",
        boxShadow:"0 32px 80px rgba(0,0,0,.25)", animation:"fadeUp .3s ease" }}>
        <div style={{ height:6, background:`linear-gradient(90deg,${c?.color},${c?.color}88)` }} />
        <div style={{ padding:28 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20 }}>
            <div style={{ display:"flex", gap:14 }}>
              <div style={{ width:56, height:56, borderRadius:16,
                background:`${c?.color}18`, border:`2px solid ${c?.color}33`,
                display:"flex", alignItems:"center", justifyContent:"center", fontSize:28 }}>
                {c?.icon}
              </div>
              <div>
                <div style={{ fontWeight:800, fontSize:18, color:"#1e293b" }}>{e.name}</div>
                <div style={{ color:"#64748b", fontSize:13, marginTop:2 }}>{e.designation}</div>
                <span style={{ background:`${c?.color}15`, color:c?.color, fontSize:11,
                  padding:"2px 10px", borderRadius:20, fontWeight:600, marginTop:6, display:"inline-block" }}>
                  {c?.icon} {c?.label}
                </span>
              </div>
            </div>
            <button onClick={onClose} style={{ background:"#fef2f2", border:"none",
              color:"#ef4444", width:34, height:34, borderRadius:10, cursor:"pointer", fontSize:18 }}>×</button>
          </div>

          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {[
              { icon:"🏢", label:"অফিস", value:e.office },
              { icon:"📞", label:"মোবাইল", value:e.phone, link:`tel:${e.phone}`, color:"#1d4ed8" },
              e.phone2 && { icon:"📱", label:"অফিস ফোন", value:e.phone2, link:`tel:${e.phone2}`, color:"#059669" },
              e.email && { icon:"✉️", label:"ইমেইল", value:e.email, link:`mailto:${e.email}`, color:"#7c3aed" },
              e.address && { icon:"📍", label:"ঠিকানা", value:e.address },
            ].filter(Boolean).map((row, i) => (
              <div key={i} style={{ display:"flex", gap:12, padding:"12px 16px",
                background:"#f8fafc", borderRadius:12, alignItems:"flex-start" }}>
                <span style={{ fontSize:18, marginTop:1 }}>{row.icon}</span>
                <div>
                  <div style={{ fontSize:11, color:"#94a3b8", marginBottom:3 }}>{row.label}</div>
                  {row.link ? (
                    <a href={row.link} style={{ color:row.color||"#1e293b", fontWeight:700, fontSize:15, textDecoration:"none" }}>
                      {row.value}
                    </a>
                  ) : (
                    <div style={{ color:"#1e293b", fontWeight:600, fontSize:14, lineHeight:1.5 }}>{row.value}</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginTop:20 }}>
            <a href={`tel:${e.phone}`} style={{ textDecoration:"none" }}>
              <button className="btn" style={{ width:"100%", background:"linear-gradient(135deg,#1d4ed8,#1e3a8a)",
                color:"#fff", padding:"13px", borderRadius:12, fontSize:15, fontWeight:700,
                boxShadow:"0 6px 20px rgba(29,78,216,.3)" }}>
                📞 কল করুন
              </button>
            </a>
            <button className="btn" onClick={() => {
              navigator.share?.({ title:e.name, text:`${e.name} - ${e.designation}\n${e.phone}` })
                .catch(() => navigator.clipboard?.writeText(`${e.name}\n${e.designation}\n${e.phone}`));
            }} style={{ background:"#f1f5f9", border:"1.5px solid #e2e8f0",
              color:"#475569", padding:"13px", borderRadius:12, fontSize:14, fontWeight:600 }}>
              🔗 শেয়ার করুন
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Submit Form ─────────────────────────────────────────────
function SubmitForm({ form, setForm, onSubmit }) {
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const fields = [
    { key:"name", label:"কর্মকর্তার নাম *", placeholder:"মোঃ আব্দুল করিম" },
    { key:"designation", label:"পদবি *", placeholder:"উপজেলা শিক্ষা অফিসার" },
    { key:"office", label:"অফিসের নাম *", placeholder:"উপজেলা শিক্ষা অফিস" },
    { key:"phone", label:"মোবাইল নম্বর *", placeholder:"01711-XXXXXX" },
    { key:"phone2", label:"অফিস ফোন (ঐচ্ছিক)", placeholder:"02477-XXXXXX" },
    { key:"address", label:"অফিসের ঠিকানা *", placeholder:"উপজেলা পরিষদ, ডুমুরিয়া, খুলনা" },
    { key:"email", label:"ইমেইল (ঐচ্ছিক)", placeholder:"office@gov.bd" },
    { key:"submittedBy", label:"আপনার নাম (ঐচ্ছিক)", placeholder:"তথ্যদাতার নাম" },
  ];
  const inputStyle = { width:"100%", border:"1.5px solid #e2e8f0", padding:"10px 14px",
    borderRadius:10, fontSize:14, background:"#f8fafc", color:"#1e293b" };
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
      <div style={{ background:"#dbeafe", borderRadius:10, padding:"10px 14px", fontSize:13, color:"#1e3a8a" }}>
        ℹ️ তথ্য জমা দেওয়ার পর এডমিন অনুমোদন করলে সাইটে দেখাবে।
      </div>
      <div>
        <label style={{ fontSize:12, color:"#64748b", marginBottom:5, display:"block" }}>ক্যাটাগরি *</label>
        <select value={form.category} onChange={e => upd("category", e.target.value)} style={inputStyle}>
          {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
        </select>
      </div>
      {fields.map(f => (
        <div key={f.key}>
          <label style={{ fontSize:12, color:"#64748b", marginBottom:5, display:"block" }}>{f.label}</label>
          <input value={form[f.key]} onChange={e => upd(f.key, e.target.value)}
            placeholder={f.placeholder} style={inputStyle} />
        </div>
      ))}
      <button className="btn" onClick={onSubmit} style={{ background:"linear-gradient(135deg,#1d4ed8,#1e3a8a)",
        color:"#fff", padding:"14px", borderRadius:12, fontSize:15, fontWeight:700, marginTop:4,
        boxShadow:"0 6px 20px rgba(29,78,216,.3)" }}>
        ✅ জমা দিন
      </button>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
//  ADMIN PANEL
// ════════════════════════════════════════════════════════════
function AdminPanel({ entries, pending, approve, reject, onAdd, onDelete, onToggleFeatured, onLogout }) {
  const [tab, setTab] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [selCat, setSelCat] = useState("all");
  const [form, setForm] = useState({ name:"",designation:"",office:"",category:"admin",phone:"",phone2:"",address:"",email:"",featured:false });
  const [addDone, setAddDone] = useState(false);
  const [confirmDel, setConfirmDel] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type="success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2800);
  };

  const approved = entries.filter(e => e.approved);
  const filtered = useMemo(() => {
    let list = approved;
    if (selCat !== "all") list = list.filter(e => e.category === selCat);
    if (search) { const q=search.toLowerCase(); list=list.filter(e=>e.name.toLowerCase().includes(q)||e.office.toLowerCase().includes(q)); }
    return list;
  }, [approved, selCat, search]);

  const handleApprove = (id) => { approve(id); showToast("✅ তথ্য অনুমোদিত হয়েছে!"); };
  const handleReject = (id) => { reject(id); showToast("❌ তথ্য প্রত্যাখ্যান করা হয়েছে.","error"); };
  const handleAdd = () => {
    if (!form.name || !form.phone || !form.designation) return;
    onAdd({ ...form, id:genId(), approved:true });
    setAddDone(true); showToast("✅ নতুন তথ্য সফলভাবে যোগ হয়েছে!");
    setTimeout(() => { setAddDone(false); setForm({ name:"",designation:"",office:"",category:"admin",phone:"",phone2:"",address:"",email:"",featured:false }); }, 2000);
  };
  const handleDelete = (id) => { onDelete(id); setConfirmDel(null); showToast("🗑️ তথ্য মুছে ফেলা হয়েছে.","error"); };

  const TABS = [
    { id:"dashboard", label:"ড্যাশবোর্ড", icon:"📊" },
    { id:"pending", label:`অপেক্ষমাণ (${pending.length})`, icon:"⏳" },
    { id:"entries", label:"সব তথ্য", icon:"📋" },
    { id:"addNew", label:"নতুন যোগ", icon:"➕" },
  ];

  const inputStyle = { width:"100%", border:"1.5px solid #e2e8f0", padding:"10px 14px",
    borderRadius:10, fontSize:14, background:"#f8fafc", color:"#1e293b" };

  return (
    <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column" }}>
      {/* Toast */}
      {toast && (
        <div style={{ position:"fixed", top:20, right:20, zIndex:9999,
          background: toast.type==="error"?"#ef4444":"#059669",
          color:"#fff", padding:"12px 20px", borderRadius:12, fontSize:14, fontWeight:600,
          boxShadow:"0 8px 28px rgba(0,0,0,.2)", animation:"slideDown .3s ease" }}>
          {toast.msg}
        </div>
      )}

      {/* Admin Nav */}
      <nav style={{ background:"linear-gradient(135deg,#0f172a,#1e293b)",
        padding:"0 20px", position:"sticky", top:0, zIndex:100,
        boxShadow:"0 4px 20px rgba(0,0,0,.3)" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", height:60, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ width:38, height:38, borderRadius:10, background:"rgba(255,255,255,.1)",
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>🔐</div>
            <div>
              <div style={{ color:"#fff", fontWeight:700, fontSize:15 }}>এডমিন প্যানেল</div>
              <div style={{ color:"#64748b", fontSize:11 }}>ডুমুরিয়া উপজেলা পোর্টাল</div>
            </div>
          </div>
          <div style={{ display:"flex", gap:6, flexWrap:"wrap" }} className="admin-tabs">
            {TABS.map(t => (
              <button key={t.id} className="btn" onClick={() => setTab(t.id)} style={{
                background: tab===t.id ? "#1d4ed8" : "rgba(255,255,255,.06)",
                color: tab===t.id ? "#fff" : "#94a3b8",
                border:`1px solid ${tab===t.id?"#1d4ed8":"rgba(255,255,255,.1)"}`,
                padding:"8px 14px", borderRadius:8, fontSize:13, fontWeight:600 }}>
                {t.icon} {t.label}
              </button>
            ))}
            <button className="btn" onClick={onLogout} style={{ background:"rgba(239,68,68,.15)",
              border:"1px solid rgba(239,68,68,.3)", color:"#f87171",
              padding:"8px 14px", borderRadius:8, fontSize:13 }}>
              ← বের হন
            </button>
          </div>
        </div>
      </nav>

      <div style={{ flex:1, maxWidth:1200, margin:"0 auto", width:"100%", padding:"24px 16px" }}>

        {/* ── DASHBOARD */}
        {tab === "dashboard" && (
          <div style={{ animation:"fadeUp .3s ease" }}>
            <div style={{ marginBottom:28 }}>
              <h2 style={{ fontSize:22, fontWeight:700, color:"#1e293b", marginBottom:6 }}>স্বাগতম, এডমিন! 👋</h2>
              <div style={{ color:"#64748b" }}>পোর্টালের সামগ্রিক অবস্থা এক নজরে</div>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:16, marginBottom:28 }} className="stats-grid">
              {[
                { icon:"📋", label:"মোট এন্ট্রি", value:approved.length, bg:"#dbeafe", color:"#1d4ed8" },
                { icon:"⏳", label:"অপেক্ষমাণ অনুমোদন", value:pending.length, bg:"#fef3c7", color:"#d97706" },
                { icon:"⭐", label:"ফিচার্ড", value:approved.filter(e=>e.featured).length, bg:"#d1fae5", color:"#059669" },
                { icon:"🗂️", label:"ক্যাটাগরি", value:CATEGORIES.length, bg:"#ede9fe", color:"#7c3aed" },
              ].map((s,i) => (
                <div key={i} style={{ background:"#fff", borderRadius:18, padding:22,
                  border:"1.5px solid #f1f5f9", boxShadow:"0 2px 10px rgba(0,0,0,.05)" }}>
                  <div style={{ width:44, height:44, borderRadius:12, background:s.bg,
                    display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, marginBottom:12 }}>{s.icon}</div>
                  <div style={{ fontSize:28, fontWeight:800, color:s.color }}>{s.value}</div>
                  <div style={{ color:"#64748b", fontSize:13, marginTop:4 }}>{s.label}</div>
                </div>
              ))}
            </div>

            {pending.length > 0 && (
              <div style={{ background:"#fff", borderRadius:20, border:"1.5px solid #fef3c7",
                padding:24, boxShadow:"0 2px 10px rgba(0,0,0,.05)" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
                  <div style={{ fontWeight:700, fontSize:16, color:"#1e293b" }}>⏳ অপেক্ষমাণ অনুমোদন</div>
                  <button className="btn" onClick={() => setTab("pending")} style={{
                    background:"#1d4ed8", color:"#fff", padding:"6px 14px", borderRadius:20, fontSize:13 }}>
                    সব দেখুন
                  </button>
                </div>
                {pending.slice(0, 3).map(p => (
                  <PendingRow key={p.id} p={p} onApprove={() => handleApprove(p.id)} onReject={() => handleReject(p.id)} />
                ))}
                {pending.length > 3 && (
                  <div style={{ textAlign:"center", marginTop:12, color:"#64748b", fontSize:12 }}>
                    এবং আরও {pending.length - 3}টি অপেক্ষমাণ...
                  </div>
                )}
              </div>
            )}

            {/* Category breakdown */}
            <div style={{ background:"#fff", borderRadius:20, border:"1.5px solid #f1f5f9",
              padding:24, boxShadow:"0 2px 10px rgba(0,0,0,.05)", marginTop:20 }}>
              <div style={{ fontWeight:700, fontSize:16, color:"#1e293b", marginBottom:16 }}>ক্যাটাগরি অনুযায়ী তথ্য</div>
              <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                {CATEGORIES.map(c => {
                  const count = approved.filter(e => e.category === c.id).length;
                  const pct = approved.length ? (count/approved.length)*100 : 0;
                  return (
                    <div key={c.id} style={{ display:"flex", alignItems:"center", gap:12 }}>
                      <span style={{ fontSize:18, minWidth:24 }}>{c.icon}</span>
                      <div style={{ fontSize:13, color:"#475569", minWidth:130 }}>{c.label}</div>
                      <div style={{ flex:1, background:"#f1f5f9", borderRadius:4, height:8, overflow:"hidden" }}>
                        <div style={{ width:`${pct}%`, height:"100%", background:c.color, borderRadius:4, transition:"width 1s" }} />
                      </div>
                      <div style={{ fontSize:13, fontWeight:700, color:c.color, minWidth:24 }}>{count}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── PENDING */}
        {tab === "pending" && (
          <div style={{ animation:"fadeUp .3s ease" }}>
            <div style={{ marginBottom:20 }}>
              <h2 style={{ fontSize:20, fontWeight:700, color:"#1e293b" }}>⏳ অপেক্ষমাণ তথ্য ({pending.length})</h2>
              <div style={{ color:"#64748b", fontSize:13 }}>ব্যবহারকারীরা যে তথ্য জমা দিয়েছেন</div>
            </div>
            {pending.length === 0 ? (
              <div style={{ background:"#fff", borderRadius:20, padding:60, textAlign:"center" }}>
                <div style={{ fontSize:48 }}>✅</div>
                <div style={{ color:"#059669", fontSize:18, fontWeight:700, marginTop:12 }}>সব তথ্য অনুমোদিত!</div>
                <div style={{ color:"#94a3b8", marginTop:8 }}>কোনো অপেক্ষমাণ তথ্য নেই।</div>
              </div>
            ) : pending.map(p => (
              <div key={p.id} style={{ background:"#fff", borderRadius:18, padding:22,
                border:"1.5px solid #fef3c7", marginBottom:14, boxShadow:"0 2px 10px rgba(0,0,0,.05)" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:12 }}>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:700, fontSize:16, color:"#1e293b", marginBottom:4 }}>{p.name}</div>
                    <div style={{ color:"#64748b", fontSize:13, marginBottom:2 }}>{p.designation}</div>
                    <div style={{ color:"#94a3b8", fontSize:12 }}>🏢 {p.office}</div>
                    <div style={{ marginTop:8, display:"flex", gap:10, flexWrap:"wrap" }}>
                      <span style={{ background:"#dbeafe", color:"#1d4ed8", fontSize:12, padding:"2px 10px", borderRadius:20 }}>📞 {p.phone}</span>
                      <span style={{ background:"#f1f5f9", color:"#475569", fontSize:12, padding:"2px 10px", borderRadius:20 }}>📍 {p.address}</span>
                      <span style={{ background:"#fef3c7", color:"#d97706", fontSize:12, padding:"2px 10px", borderRadius:20 }}>👤 {p.submittedBy}</span>
                      <span style={{ background:"#f1f5f9", color:"#94a3b8", fontSize:11, padding:"2px 10px", borderRadius:20 }}>{p.submittedAt}</span>
                    </div>
                  </div>
                  <div style={{ display:"flex", gap:10, flexShrink:0 }}>
                    <button className="btn" onClick={() => handleApprove(p.id)} style={{
                      background:"linear-gradient(135deg,#059669,#047857)", color:"#fff",
                      padding:"10px 20px", borderRadius:10, fontSize:14, fontWeight:700,
                      boxShadow:"0 4px 14px rgba(5,150,105,.3)" }}>
                      ✅ অনুমোদন
                    </button>
                    <button className="btn" onClick={() => handleReject(p.id)} style={{
                      background:"#fef2f2", border:"1.5px solid #fecaca",
                      color:"#dc2626", padding:"10px 18px", borderRadius:10, fontSize:14, fontWeight:700 }}>
                      ❌ প্রত্যাখ্যান
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── ENTRIES MANAGEMENT */}
        {tab === "entries" && (
          <div style={{ animation:"fadeUp .3s ease" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20, flexWrap:"wrap", gap:12 }}>
              <div>
                <h2 style={{ fontSize:20, fontWeight:700, color:"#1e293b" }}>📋 সকল তথ্য ({approved.length})</h2>
              </div>
              <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
                <input value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="খুঁজুন..."
                  style={{ ...inputStyle, width:200 }} />
                <select value={selCat} onChange={e => setSelCat(e.target.value)} style={inputStyle}>
                  <option value="all">সব ক্যাটাগরি</option>
                  {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
                </select>
              </div>
            </div>

            <div style={{ background:"#fff", borderRadius:20, overflow:"auto",
              border:"1.5px solid #f1f5f9", boxShadow:"0 2px 10px rgba(0,0,0,.05)" }}>
              <div style={{ overflowX:"auto" }}>
                <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13, minWidth:800 }}>
                  <thead>
                    <tr style={{ background:"linear-gradient(135deg,#0f172a,#1e293b)", color:"#fff" }}>
                      {["নাম","পদবি","অফিস","মোবাইল","ক্যাটাগরি","ফিচার্ড","কার্যক্রম"].map(h => (
                        <th key={h} style={{ padding:"13px 14px", textAlign:"left", fontWeight:600, whiteSpace:"nowrap" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((e, i) => {
                      const c = cat(e.category);
                      return (
                        <tr key={e.id} style={{ background:i%2===0?"#fff":"#f8fafc", borderBottom:"1px solid #f1f5f9" }}>
                          <td style={{ padding:"11px 14px", fontWeight:700, color:"#1e293b" }}>{e.name}</td>
                          <td style={{ padding:"11px 14px", color:"#64748b", fontSize:12 }}>{e.designation}</td>
                          <td style={{ padding:"11px 14px", color:"#64748b", fontSize:12 }}>{e.office}</td>
                          <td style={{ padding:"11px 14px", color:"#1d4ed8", fontWeight:700 }}>{e.phone}</td>
                          <td style={{ padding:"11px 14px" }}>
                            <span style={{ background:`${c?.color}15`, color:c?.color, border:`1px solid ${c?.color}30`,
                              fontSize:11, padding:"2px 8px", borderRadius:20, fontWeight:600 }}>
                              {c?.icon} {c?.label}
                            </span>
                          </td>
                          <td style={{ padding:"11px 14px" }}>
                            <button className="btn" onClick={() => onToggleFeatured(e.id)} style={{
                              background:e.featured?"#fef3c7":"#f1f5f9",
                              border:`1px solid ${e.featured?"#fcd34d":"#e2e8f0"}`,
                              color:e.featured?"#d97706":"#94a3b8",
                              padding:"4px 10px", borderRadius:20, fontSize:12 }}>
                              {e.featured ? "⭐ হ্যাঁ" : "☆ না"}
                            </button>
                          </td>
                          <td style={{ padding:"11px 14px" }}>
                            <button className="btn" onClick={() => setConfirmDel(e.id)} style={{
                              background:"#fef2f2", border:"1px solid #fecaca",
                              color:"#dc2626", padding:"5px 12px", borderRadius:8, fontSize:12 }}>
                              🗑️ মুছুন
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ── ADD NEW */}
        {tab === "addNew" && (
          <div style={{ animation:"fadeUp .3s ease", maxWidth:620 }}>
            <div style={{ marginBottom:20 }}>
              <h2 style={{ fontSize:20, fontWeight:700, color:"#1e293b" }}>➕ নতুন তথ্য যোগ করুন</h2>
              <div style={{ color:"#64748b", fontSize:13 }}>এডমিন হিসেবে সরাসরি অনুমোদিত এন্ট্রি যোগ করুন</div>
            </div>
            <div style={{ background:"#fff", borderRadius:20, padding:28,
              border:"1.5px solid #f1f5f9", boxShadow:"0 2px 10px rgba(0,0,0,.05)" }}>
              {addDone ? (
                <div style={{ textAlign:"center", padding:40 }}>
                  <div style={{ fontSize:56 }}>✅</div>
                  <div style={{ fontSize:18, fontWeight:700, color:"#059669", marginTop:12 }}>সফলভাবে যোগ হয়েছে!</div>
                </div>
              ) : (
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                  {[
                    { key:"name", label:"কর্মকর্তার নাম *", span:2 },
                    { key:"designation", label:"পদবি *", span:2 },
                    { key:"office", label:"অফিসের নাম *", span:2 },
                    { key:"phone", label:"মোবাইল নম্বর *", span:1 },
                    { key:"phone2", label:"অফিস ফোন", span:1 },
                    { key:"email", label:"ইমেইল", span:1 },
                    { key:"address", label:"ঠিকানা", span:1 },
                  ].map(f => (
                    <div key={f.key} style={{ gridColumn:`span ${f.span}` }}>
                      <label style={{ fontSize:12, color:"#64748b", marginBottom:5, display:"block" }}>{f.label}</label>
                      <input value={form[f.key]||""} onChange={e => setForm(ff=>({...ff,[f.key]:e.target.value}))}
                        style={inputStyle} />
                    </div>
                  ))}
                  <div>
                    <label style={{ fontSize:12, color:"#64748b", marginBottom:5, display:"block" }}>ক্যাটাগরি *</label>
                    <select value={form.category} onChange={e => setForm(f=>({...f,category:e.target.value}))} style={inputStyle}>
                      {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
                    </select>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:10, paddingTop:20 }}>
                    <input type="checkbox" id="feat" checked={form.featured} onChange={e=>setForm(f=>({...f,featured:e.target.checked}))} />
                    <label htmlFor="feat" style={{ fontSize:14, color:"#475569", cursor:"pointer" }}>⭐ ফিচার্ড হিসেবে দেখান</label>
                  </div>
                  <div style={{ gridColumn:"span 2" }}>
                    <button className="btn" onClick={handleAdd} style={{
                      width:"100%", background:"linear-gradient(135deg,#1d4ed8,#1e3a8a)",
                      color:"#fff", padding:"15px", borderRadius:12, fontSize:16, fontWeight:700,
                      boxShadow:"0 6px 20px rgba(29,78,216,.3)" }}>
                      ✅ যোগ করুন
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Delete confirm */}
      {confirmDel && (
        <div onClick={() => setConfirmDel(null)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.5)",
          zIndex:500, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <div onClick={e=>e.stopPropagation()} style={{ background:"#fff", borderRadius:20, padding:32, maxWidth:360, width:"90%",
            boxShadow:"0 24px 60px rgba(0,0,0,.2)", animation:"fadeUp .2s ease", textAlign:"center" }}>
            <div style={{ fontSize:48, marginBottom:12 }}>🗑️</div>
            <div style={{ fontSize:18, fontWeight:700, color:"#1e293b", marginBottom:8 }}>মুছে ফেলবেন?</div>
            <div style={{ color:"#64748b", fontSize:14, marginBottom:24 }}>এই তথ্যটি স্থায়ীভাবে মুছে যাবে।</div>
            <div style={{ display:"flex", gap:12 }}>
              <button className="btn" onClick={() => setConfirmDel(null)} style={{
                flex:1, background:"#f1f5f9", color:"#475569", padding:"12px", borderRadius:10, fontSize:14 }}>
                বাতিল
              </button>
              <button className="btn" onClick={() => handleDelete(confirmDel)} style={{
                flex:1, background:"#dc2626", color:"#fff", padding:"12px", borderRadius:10, fontSize:14, fontWeight:700 }}>
                হ্যাঁ, মুছুন
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Pending Row ─────────────────────────────────────────────
function PendingRow({ p, onApprove, onReject }) {
  return (
    <div style={{ background:"#fffbeb", border:"1px solid #fcd34d", borderRadius:14,
      padding:"14px 18px", marginBottom:10, display:"flex",
      justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10 }}>
      <div style={{ flex:1 }}>
        <div style={{ fontWeight:700, color:"#1e293b", fontSize:15 }}>{p.name}</div>
        <div style={{ color:"#64748b", fontSize:12 }}>{p.designation} · {p.office}</div>
        <div style={{ color:"#1d4ed8", fontSize:13, fontWeight:600 }}>{p.phone}</div>
      </div>
      <div style={{ display:"flex", gap:8 }}>
        <button className="btn" onClick={onApprove} style={{ background:"#059669", color:"#fff",
          padding:"7px 16px", borderRadius:8, fontSize:13, fontWeight:700 }}>✅ অনুমোদন</button>
        <button className="btn" onClick={onReject} style={{ background:"#fef2f2", border:"1px solid #fecaca",
          color:"#dc2626", padding:"7px 14px", borderRadius:8, fontSize:13 }}>❌ বাতিল</button>
      </div>
    </div>
  );
}

// ── Generic Modal ───────────────────────────────────────────
function Modal({ onClose, title, children }) {
  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.5)",
      zIndex:500, display:"flex", alignItems:"center", justifyContent:"center",
      padding:20, backdropFilter:"blur(4px)", overflowY:"auto" }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:"#fff", borderRadius:24,
        width:"100%", maxWidth:520, maxHeight:"90vh", overflowY:"auto",
        boxShadow:"0 32px 80px rgba(0,0,0,.25)", animation:"fadeUp .3s ease" }}>
        <div style={{ padding:"20px 24px", borderBottom:"1px solid #f1f5f9",
          display:"flex", justifyContent:"space-between", alignItems:"center",
          position:"sticky", top:0, background:"#fff", borderRadius:"24px 24px 0 0", zIndex:1 }}>
          <div style={{ fontWeight:700, fontSize:18, color:"#1e293b" }}>{title}</div>
          <button onClick={onClose} style={{ background:"#fef2f2", border:"none",
            color:"#ef4444", width:34, height:34, borderRadius:10, cursor:"pointer", fontSize:18 }}>×</button>
        </div>
        <div style={{ padding:"20px 24px" }}>{children}</div>
      </div>
    </div>
  );
}