
/* ================= NESDA - النواة الرئيسية ================= */

/* ---------- قاعدة بيانات محلية (localStorage) ---------- */
function dbGet(key, fallback){
  try{ const v = localStorage.getItem("nesda_"+key); return v ? JSON.parse(v) : fallback; }
  catch(e){ return fallback; }
}
function dbSet(key, val){ localStorage.setItem("nesda_"+key, JSON.stringify(val)); }

function seedDB(){
  if(!localStorage.getItem("nesda_seeded")){
    dbSet("requests", [
      {id:"NES-2026-0001",name:"أمين بوعلام",email:"amine.demo@mail.dz",phone:"0550123456",wilaya:"الجزائر",commune:"باب الزوار",level:"جامعي - ليسانس",domain:"الخدمات الرقمية وتكنولوجيا المعلومات",ptype:"مؤسسة ناشئة (Startup)",desc:"منصة رقمية لربط المزارعين بالمستهلكين مباشرة مع خدمة توصيل.",extra:"مشروع مبتكر قابل للتوسع",status:"review",date:"2026-11-28"},
      {id:"NES-2026-0002",name:"سارة مرابط",email:"sara.demo@mail.dz",phone:"0661234567",wilaya:"وهران",commune:"بئر الجير",level:"ماستر",domain:"الطاقات المتجددة",ptype:"مؤسسة صغيرة",desc:"تركيب ألواح شمسية للمنازل والمؤسسات الصغيرة.",extra:"",status:"approved",date:"2026-11-15"},
      {id:"NES-2026-0003",name:"يوسف حمادي",email:"youcef.demo@mail.dz",phone:"0770987654",wilaya:"سطيف",commune:"سطيف",level:"تكوين مهني",domain:"الصناعات التقليدية",ptype:"مؤسسة مصغرة",desc:"ورشة لصناعة وتصدير الأواني الفخارية التقليدية.",extra:"تراث عائلي",status:"info",date:"2026-12-01"}
    ]);
    dbSet("messages", [
      {id:1,name:"خالد بن عيسى",email:"khaled.demo@mail.dz",phone:"0555001122",subject:"استفسار حول برنامج أنسجه",body:"أود معرفة شروط الانخراط في الدورة الخامسة وموعد إقفال التسجيلات.",date:"2026-12-03",read:false},
      {id:2,name:"مؤسسة النور للخدمات",email:"contact@elnour.dz",phone:"0662334455",subject:"طلب موعد استشارة",body:"نطلب موعداً لاستشارة حول التحول الرقمي لمؤسستنا.",date:"2026-12-05",read:false}
    ]);
    dbSet("news", NEWS_SEED);
    dbSet("notifs", [
      {id:1,title:"تذكير: اقتراب موعد إغلاق التسجيل في برنامج أنسجه",date:"2026-12-06",body:"تبقى 25 يوماً على إغلاق باب الترشح للدورة الخامسة."},
      {id:2,title:"ورشة: التسويق الرقمي للمؤسسات الصغيرة",date:"2026-12-04",body:"ورشة مجانية يوم الخميس المقبل بالمقر المركزي، التسجيل عبر فضاء المقاولين."}
    ]);
    localStorage.setItem("nesda_seeded","1");
  }
}
seedDB();

/* ---------- اللغة والمظهر ---------- */
let LANG = dbGet("lang","ar");
let THEME = dbGet("theme","light");
function t(key){ return (I18N[LANG] && I18N[LANG][key]) || (I18N.ar[key]) || key; }
function applyTheme(){
  document.documentElement.setAttribute("data-theme", THEME);
  document.querySelectorAll("[data-theme-icon]").forEach(el=>{
    el.className = THEME==="dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  });
}
function setTheme(v){ THEME=v; dbSet("theme",v); applyTheme(); }
function setLang(v){
  LANG=v; dbSet("lang",v);
  document.documentElement.lang = v;
  document.documentElement.dir = (v==="ar") ? "rtl" : "ltr";
  renderHeader(); renderFooter();
  if(window.renderPageTexts) renderPageTexts();
}
applyTheme();
document.documentElement.lang = LANG;
document.documentElement.dir = (LANG==="ar") ? "rtl" : "ltr";

/* ---------- تسجيل الدخول التجريبي ---------- */
const DEMO_USER = {email:"user@nesda.dz",pass:"123456",name:"مستخدم تجريبي"};
const DEMO_ADMIN = {email:"admin@nesda.dz",pass:"admin123",name:"مدير المنصة"};
function currentUser(){ return dbGet("session",null); }
function login(email,pass){
  if(email===DEMO_ADMIN.email && pass===DEMO_ADMIN.pass){ dbSet("session",{role:"admin",name:DEMO_ADMIN.name,email}); return {ok:true,role:"admin"}; }
  if(email===DEMO_USER.email && pass===DEMO_USER.pass){ dbSet("session",{role:"user",name:DEMO_USER.name,email}); return {ok:true,role:"user"}; }
  return {ok:false,msg:"بيانات الدخول غير صحيحة. للتجربة: user@nesda.dz / 123456 أو admin@nesda.dz / admin123"};
}
function logout(){ localStorage.removeItem("nesda_session"); toast("تم تسجيل الخروج بنجاح","ok"); setTimeout(()=>location.href="index.html",800); }

/* ---------- الترويسة والتذييل ---------- */
function navLink(href,key,page,sub){
  const active = (sub||[]).some(s=>s.href===page) || href===page ? "active" : "";
  if(sub){
    return `<li class="${active}"><a class="nav-link" href="${href}">${t(key)} <i class="fa-solid fa-chevron-down" style="font-size:.7rem"></i></a>
      <div class="dropdown">${sub.map(s=>`<a href="${s.href}"><i class="fa-solid fa-circle-dot" style="font-size:.55rem"></i>${t(s.key)}</a>`).join("")}</div></li>`;
  }
  return `<li class="${active}"><a class="nav-link" href="${href}">${t(key)}</a></li>`;
}
function renderHeader(){
  const page = document.body.dataset.page || "";
  const user = currentUser();
  const authBtn = user
    ? (user.role==="admin"
        ? `<a class="btn btn-primary btn-sm" href="admin.html"><i class="fa-solid fa-gauge-high"></i> لوحة التحكم</a>`
        : `<a class="btn btn-primary btn-sm" href="entrepreneur.html"><i class="fa-solid fa-user"></i> ${user.name}</a>`)
    : `<button class="btn btn-primary btn-sm" onclick="openLoginModal()"><i class="fa-solid fa-right-to-bracket"></i> ${t("common.login")}</button>`;
  document.getElementById("site-header").innerHTML = `
  <div class="container nav-wrap">
    <a class="brand" href="index.html">
      <div class="brand-logo">N</div>
      <div class="brand-name">الوكالة الوطنية لدعم وتنمية المقاولاتية<small>NESDA - مشروع جامعي غير رسمي</small></div>
    </a>
    <ul class="main-nav" id="mainNav">
      ${navLink("index.html","nav.home",page)}
      ${navLink("about.html","nav.about",page,[{href:"about.html",key:"nav.about.sub1"},{href:"about.html#structure",key:"nav.about.sub2"}])}
      ${navLink("services.html","nav.services",page,[{href:"services.html",key:"nav.services.sub1"}])}
      ${navLink("programs.html","nav.programs",page)}
      ${navLink("create-business.html","nav.create",page)}
      ${navLink("register.html","nav.register",page)}
      ${navLink("track.html","nav.track",page)}
      ${navLink("news.html","nav.news",page,[{href:"news.html",key:"nav.news.sub1"},{href:"news.html#stories",key:"nav.news.sub2"}])}
      ${navLink("entrepreneur.html","nav.entrepreneur",page)}
      ${navLink("contact.html","nav.contact",page)}
    </ul>
    <div class="nav-actions">
      <select class="icon-btn" style="width:auto;padding:0 10px;font-family:var(--font);font-weight:700" onchange="setLang(this.value)" title="${t("common.lang")}">
        <option value="ar" ${LANG==="ar"?"selected":""}>عربية</option>
        <option value="fr" ${LANG==="fr"?"selected":""}>FR</option>
        <option value="en" ${LANG==="en"?"selected":""}>EN</option>
      </select>
      <button class="icon-btn" onclick="setTheme(THEME==='dark'?'light':'dark')" title="${t("common.theme")}"><i data-theme-icon class="fa-solid fa-moon"></i></button>
      <button class="icon-btn" onclick="openSearch()"><i class="fa-solid fa-magnifying-glass"></i></button>
      ${authBtn}
      <button class="icon-btn hamburger" onclick="document.getElementById('mainNav').classList.toggle('open')"><i class="fa-solid fa-bars"></i></button>
    </div>
  </div>`;
  applyTheme();
}
function renderFooter(){
  document.getElementById("site-footer").innerHTML = `
  <div class="container">
    <div class="disclaimer"><i class="fa-solid fa-triangle-exclamation"></i> هذا الموقع مشروع جامعي مستقل وغير رسمي لأغراض تعليمية وعرض تجريبي فقط، ولا يمثل أي جهة حكومية حقيقية.</div>
    <div class="footer-grid">
      <div>
        <div class="brand" style="margin-bottom:16px">
          <div class="brand-logo">N</div>
          <div class="brand-name" style="color:#fff">NESDA<small style="color:#7d8ba3">دعم وتنمية المقاولاتية</small></div>
        </div>
        <p style="font-size:.88rem">منصة رقمية تجريبية لمرافقة حاملي المشاريع ودعم المقاولاتية في الجزائر: التسجيل، المرافقة، التكوين، التوجيه نحو التمويل وخدمات ما بعد الإنشاء.</p>
        <div class="soc">
          <a href="#" onclick="event.preventDefault();toast('رابط تجريبي للعرض فقط')"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#" onclick="event.preventDefault();toast('رابط تجريبي للعرض فقط')"><i class="fa-brands fa-linkedin-in"></i></a>
          <a href="#" onclick="event.preventDefault();toast('رابط تجريبي للعرض فقط')"><i class="fa-brands fa-x-twitter"></i></a>
          <a href="#" onclick="event.preventDefault();toast('رابط تجريبي للعرض فقط')"><i class="fa-brands fa-youtube"></i></a>
        </div>
      </div>
      <div>
        <h4>روابط سريعة</h4>
        <a href="about.html">${t("nav.about")}</a>
        <a href="services.html">${t("nav.services")}</a>
        <a href="programs.html">${t("nav.programs")}</a>
        <a href="create-business.html">${t("nav.create")}</a>
      </div>
      <div>
        <h4>الخدمات الإلكترونية</h4>
        <a href="register.html">${t("nav.register")}</a>
        <a href="track.html">${t("nav.track")}</a>
        <a href="entrepreneur.html">${t("nav.entrepreneur")}</a>
        <a href="contact.html">${t("nav.contact")}</a>
      </div>
      <div>
        <h4>اتصل بنا</h4>
        <a href="#"><i class="fa-solid fa-location-dot"></i> 12 شارع ديدوش مراد، الجزائر العاصمة (عنوان تجريبي)</a>
        <a href="#"><i class="fa-solid fa-phone"></i> 023 45 67 89 (تجريبي)</a>
        <a href="#"><i class="fa-solid fa-envelope"></i> contact@nesda-demo.dz</a>
        <a href="#"><i class="fa-solid fa-clock"></i> الأحد - الخميس: 08:30 - 16:30</a>
      </div>
    </div>
    <div class="footer-bottom">جميع الحقوق محفوظة © 2026 - مشروع جامعي تجريبي غير رسمي</div>
  </div>`;
}

/* ---------- نافذة تسجيل الدخول ---------- */
function openLoginModal(){
  let ov = document.getElementById("loginModal");
  if(!ov){
    ov = document.createElement("div"); ov.id="loginModal"; ov.className="modal-overlay";
    ov.innerHTML = `<div class="modal">
      <button class="close-x" onclick="closeModal('loginModal')"><i class="fa-solid fa-xmark"></i></button>
      <h3><i class="fa-solid fa-right-to-bracket" style="color:var(--primary)"></i> ${t("common.login")}</h3>
      <p style="color:var(--muted);font-size:.85rem;margin-bottom:18px">حسابات تجريبية: <b>user@nesda.dz / 123456</b> — <b>admin@nesda.dz / admin123</b></p>
      <form id="loginForm" novalidate>
        <div class="field" style="margin-bottom:14px"><label>${t("form.email")}</label><input type="email" name="email" required></div>
        <div class="field" style="margin-bottom:18px"><label>كلمة المرور</label><input type="password" name="pass" required></div>
        <button class="btn btn-primary btn-block" type="submit">${t("common.login")}</button>
      </form></div>`;
    document.body.appendChild(ov);
    document.getElementById("loginForm").addEventListener("submit", e=>{
      e.preventDefault();
      const fd = new FormData(e.target);
      const r = login(fd.get("email").trim(), fd.get("pass"));
      if(r.ok){ closeModal("loginModal"); toast("مرحباً بك، تم تسجيل الدخول بنجاح","ok");
        setTimeout(()=>location.href = r.role==="admin" ? "admin.html" : "entrepreneur.html", 700);
      } else { toast(r.msg,"error"); }
    });
  }
  ov.classList.add("show");
}
function closeModal(id){ document.getElementById(id).classList.remove("show"); }
document.addEventListener("click", e=>{
  if(e.target.classList && e.target.classList.contains("modal-overlay")) e.target.classList.remove("show");
});

/* ---------- البحث الشامل ---------- */
function searchIndex(){
  const items = [];
  SERVICES.forEach(s=>items.push({type:"خدمة",title:s.title,text:s.desc,href:"services.html"}));
  PROGRAMS.forEach(p=>items.push({type:"برنامج",title:p.title,text:p.desc,href:"programs.html"}));
  dbGet("news",[]).forEach(n=>items.push({type:"خبر",title:n.title,text:n.body,href:"news-detail.html?id="+n.id}));
  STEPS.forEach(s=>items.push({type:"دليل",title:s.t,text:s.d,href:"create-business.html"}));
  return items;
}
function openSearch(){
  let ov = document.getElementById("searchModal");
  if(!ov){
    ov = document.createElement("div"); ov.id="searchModal"; ov.className="modal-overlay";
    ov.innerHTML = `<div class="modal" style="width:min(620px,100%)">
      <button class="close-x" onclick="closeModal('searchModal')"><i class="fa-solid fa-xmark"></i></button>
      <h3><i class="fa-solid fa-magnifying-glass" style="color:var(--primary)"></i> ${t("common.search")}</h3>
      <div class="search-box" style="margin:16px 0"><input id="globalSearchInput" placeholder="ابحث في الخدمات، البرامج، الأخبار، الدليل..." oninput="doSearch(this.value)"></div>
      <div id="searchResults" style="max-height:300px;overflow-y:auto"></div></div>`;
    document.body.appendChild(ov);
  }
  ov.classList.add("show");
  setTimeout(()=>document.getElementById("globalSearchInput").focus(),100);
  doSearch("");
}
function doSearch(q){
  const box = document.getElementById("searchResults");
  q = (q||"").trim();
  let res = searchIndex();
  if(q) res = res.filter(i=> (i.title+i.text).includes(q));
  res = res.slice(0,12);
  box.innerHTML = res.length ? res.map(i=>`
    <a href="${i.href}" style="display:block;padding:12px 14px;border-radius:10px;border:1px solid var(--border);margin-bottom:8px;transition:.2s">
      <span class="badge badge-review" style="margin-inline-end:8px">${i.type}</span>
      <b>${i.title}</b><div style="color:var(--muted);font-size:.82rem">${i.text.slice(0,90)}...</div>
    </a>`).join("")
  : `<div class="empty-state"><i class="fa-solid fa-inbox"></i><p>لا توجد نتائج مطابقة</p></div>`;
}

/* ---------- التنبيهات ---------- */
function toast(msg,type){
  let wrap = document.getElementById("toast-wrap");
  if(!wrap){ wrap=document.createElement("div"); wrap.id="toast-wrap"; document.body.appendChild(wrap); }
  const el = document.createElement("div");
  el.className = "toast "+(type==="error"?"error":"");
  el.innerHTML = `<i class="fa-solid ${type==="error"?"fa-circle-xmark":"fa-circle-check"}" style="color:${type==="error"?"#dc3545":"var(--accent)"};margin-inline-end:8px"></i>${msg}`;
  wrap.appendChild(el);
  setTimeout(()=>{ el.style.opacity="0"; el.style.transition=".4s"; setTimeout(()=>el.remove(),400); },3400);
}

/* ---------- أدوات النماذج ---------- */
function validateForm(form){
  let ok = true;
  form.querySelectorAll("[required]").forEach(inp=>{
    const field = inp.closest(".field"); field.classList.remove("error");
    let valid = inp.value.trim() !== "";
    if(valid && inp.type==="email") valid = /^\S+@\S+\.\S+$/.test(inp.value);
    if(valid && inp.type==="tel") valid = /^[0-9+\s]{9,15}$/.test(inp.value);
    if(!valid){ field.classList.add("error"); ok=false; }
  });
  return ok;
}
function fillSelect(sel, arr){ sel.innerHTML = `<option value="">— اختر —</option>`+arr.map(x=>`<option>${x}</option>`).join(""); }
function statusBadge(s){
  const map = {received:"badge-received",review:"badge-review",info:"badge-info",approved:"badge-approved",closed:"badge-closed"};
  return `<span class="badge ${map[s]||"badge-review"}">${t("status."+s)}</span>`;
}
function genRequestId(){
  const reqs = dbGet("requests",[]);
  return "NES-2026-"+String(reqs.length+1).padStart(4,"0");
}
function esc(s){ return String(s||"").replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function getParam(name){ return new URLSearchParams(location.search).get(name); }

renderHeader(); renderFooter();
