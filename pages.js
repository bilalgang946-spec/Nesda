
/* ================= NESDA - منطق الصفحات ================= */
const P = document.body.dataset.page;

/* ============ الرئيسية ============ */
if(P==="home"){
  document.getElementById("homeServices").innerHTML = SERVICES.slice(0,6).map(s=>`
    <div class="card"><div class="card-icon"><i class="fa-solid ${s.icon}"></i></div>
      <h3>${s.title}</h3><p>${s.desc}</p>
      <a class="btn btn-outline btn-sm" href="services.html">${t("common.learn")}</a></div>`).join("");

  document.getElementById("homePrograms").innerHTML = PROGRAMS.map(p=>`
    <div class="card"><div class="card-icon"><i class="fa-solid ${p.icon}"></i></div>
      <h3>${p.title}</h3><p>${p.desc}</p>
      <a class="btn btn-outline btn-sm" href="programs.html">${t("common.learn")}</a></div>`).join("");

  document.getElementById("homeSteps").innerHTML = STEPS.map((s,i)=>`
    <div class="tl-item"><span class="step-num">المرحلة ${i+1}</span><h3 style="margin-bottom:6px">${s.t}</h3><p style="color:var(--muted);font-size:.92rem">${s.d}</p></div>`).join("");

  const stats = [["+12500","مشروع مرافق"],["58","مديرية ولائية"],["+4200","مؤسسة منشأة"],["96%","نسبة رضا المستفيدين"]];
  document.getElementById("homeStats").innerHTML = stats.map(s=>`
    <div class="stat-item"><div class="num" data-count="${s[0]}">0</div><div class="lbl">${s[1]}</div></div>`).join("");
  // عدّاد الأرقام
  const io = new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){
      const el = e.target, target = el.dataset.count, num = parseInt(target.replace(/\D/g,""));
      let cur=0; const step = Math.ceil(num/80);
      const iv = setInterval(()=>{ cur+=step; if(cur>=num){cur=num;clearInterval(iv);} el.textContent = (target.startsWith("+")?"+":"")+cur.toLocaleString("ar-DZ")+(target.endsWith("%")?"%":""); },20);
      io.unobserve(el);
    }
  }),{threshold:.4});
  document.querySelectorAll("[data-count]").forEach(el=>io.observe(el));

  const news = dbGet("news",[]).slice(0,3);
  document.getElementById("homeNews").innerHTML = news.map(n=>`
    <article class="news-card"><div class="news-img"><img src="${n.img}" alt="${esc(n.title)}" loading="lazy"><span class="news-cat">${n.cat}</span></div>
      <div class="news-body"><span class="date"><i class="fa-regular fa-calendar"></i> ${n.date}</span>
      <h3>${esc(n.title)}</h3><p>${esc(n.body).split("\n")[0].slice(0,110)}...</p>
      <a class="btn btn-outline btn-sm" href="news-detail.html?id=${n.id}">${t("common.learn")}</a></div></article>`).join("");

  document.getElementById("homeStories").innerHTML = SUCCESS_STORIES.map(s=>`
    <div class="card" style="text-align:center">
      <img src="${s.img}" alt="${s.name}" style="width:90px;height:90px;border-radius:50%;object-fit:cover;margin:0 auto 16px;border:3px solid var(--primary-light)">
      <p style="font-style:italic;color:var(--muted)">"${s.quote}"</p>
      <h3 style="margin-top:14px;font-size:1rem">${s.name}</h3>
      <span class="badge badge-approved">${s.sector} - ${s.wilaya}</span></div>`).join("");

  document.getElementById("homeFaq").innerHTML = FAQS.map(f=>`
    <div class="faq-item"><button class="faq-q" onclick="this.parentElement.classList.toggle('open')">${f.q}<i class="fa-solid fa-chevron-down"></i></button>
      <div class="faq-a">${f.a}</div></div>`).join("");
}

/* ============ من نحن ============ */
if(P==="about"){
  const branches = [["الجزائر العاصمة","المقر المركزي - 12 شارع ديدوش مراد"],["وهران","حي المقري، الطريق الوطني رقم 11"],["سطيف","تعاونية النصر، شارع العربي بن مهيدي"],["قسنطينة","زواغي عثمان، حي الخروب"],["ورقلة","شارع محمد بوضياف المدينة الجديدة"],["تلمسان","حي المنصورة الطريق الوطني رقم 22"]];
  document.getElementById("branchList").innerHTML = branches.map(b=>`
    <div class="card"><div class="card-icon"><i class="fa-solid fa-building"></i></div>
      <h3>${b[0]}</h3><p>${b[1]}</p>
      <span class="badge badge-received">مديرية ولائية</span></div>`).join("");
}

/* ============ الخدمات ============ */
if(P==="services"){
  function renderServices(list){
    document.getElementById("servicesGrid").innerHTML = list.map(s=>`
      <div class="card">
        <img src="${s.img}" alt="${s.title}" style="height:170px;width:calc(100% + 56px);margin:-28px -28px 20px;object-fit:cover">
        <div class="card-icon"><i class="fa-solid ${s.icon}"></i></div>
        <h3>${s.title}</h3><p>${s.desc}</p>
        <button class="btn btn-primary btn-sm" onclick="openService(${s.id})">${t("common.learn")}</button></div>`).join("");
  }
  renderServices(SERVICES);
  document.getElementById("serviceSearch").addEventListener("input", e=>{
    const q = e.target.value.trim();
    renderServices(SERVICES.filter(s=> (s.title+s.desc).includes(q)));
  });
  window.openService = function(id){
    const s = SERVICES.find(x=>x.id===id);
    let ov = document.getElementById("serviceModal");
    if(!ov){ ov=document.createElement("div"); ov.id="serviceModal"; ov.className="modal-overlay"; document.body.appendChild(ov); }
    ov.innerHTML = `<div class="modal" style="width:min(560px,100%)">
      <button class="close-x" onclick="closeModal('serviceModal')"><i class="fa-solid fa-xmark"></i></button>
      <img src="${s.img}" style="height:180px;width:100%;object-fit:cover;border-radius:10px;margin-bottom:18px">
      <h3><i class="fa-solid ${s.icon}" style="color:var(--primary)"></i> ${s.title}</h3>
      <p style="color:var(--muted);margin:12px 0 20px">${s.details}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <a class="btn btn-primary" href="register.html">${t("common.register")}</a>
        <a class="btn btn-outline" href="contact.html">${t("nav.contact")}</a></div></div>`;
    ov.classList.add("show");
  };
}

/* ============ برامج الدعم ============ */
if(P==="programs"){
  document.getElementById("programsGrid").innerHTML = PROGRAMS.map((p,i)=>`
    <div class="card"><div class="card-icon"><i class="fa-solid ${p.icon}"></i></div>
      <h3>${p.title}</h3><p>${p.desc}</p>
      <a class="btn btn-primary btn-sm" href="register.html">${t("common.register")}</a></div>`).join("");
}

/* ============ إنشاء مؤسسة ============ */
if(P==="create"){
  document.getElementById("guideSteps").innerHTML = STEPS.map((s,i)=>`
    <div class="tl-item"><span class="step-num">الخطوة ${i+1}</span><h3 style="margin-bottom:6px">${s.t}</h3>
      <p style="color:var(--muted);font-size:.92rem">${s.d}</p>
      ${i===3?'<a class="btn btn-accent btn-sm" style="margin-top:10px" href="register.html"><i class="fa-solid fa-file-signature"></i> افتح ملفك الآن</a>':""}</div>`).join("");
}

/* ============ التسجيل الإلكتروني ============ */
if(P==="register"){
  fillSelect(document.querySelector("[name=wilaya]"), WILAYAS);
  fillSelect(document.querySelector("[name=level]"), STUDY_LEVELS);
  fillSelect(document.querySelector("[name=domain]"), DOMAINS);
  fillSelect(document.querySelector("[name=ptype]"), PROJECT_TYPES);
  document.getElementById("regForm").addEventListener("submit", e=>{
    e.preventDefault();
    const form = e.target;
    if(!validateForm(form)){ toast("يرجى تصحيح الحقول المطلوبة قبل الإرسال","error"); return; }
    const fd = new FormData(form);
    const reqs = dbGet("requests",[]);
    const rec = {
      id: genRequestId(),
      name: fd.get("name")+" "+fd.get("surname"),
      email: fd.get("email"), phone: fd.get("phone"),
      wilaya: fd.get("wilaya"), commune: fd.get("commune"),
      level: fd.get("level"), domain: fd.get("domain"),
      ptype: fd.get("ptype"), desc: fd.get("desc"), extra: fd.get("extra")||"",
      birth: fd.get("birth"), status:"received", date: new Date().toISOString().slice(0,10)
    };
    reqs.unshift(rec); dbSet("requests",reqs);
    const notifs = dbGet("notifs",[]);
    notifs.unshift({id:Date.now(),title:"تم استلام طلب تسجيل جديد",date:rec.date,body:"تم تسجيل طلب "+rec.name+" برقم "+rec.id});
    dbSet("notifs",notifs);
    document.getElementById("regForm").style.display="none";
    document.getElementById("regSuccess").style.display="block";
    document.getElementById("regId").textContent = rec.id;
    toast("تم تسجيل طلبك بنجاح","ok");
  });
  document.getElementById("copyId").addEventListener("click", ()=>{
    const id = document.getElementById("regId").textContent;
    if(navigator.clipboard) navigator.clipboard.writeText(id).then(()=>toast("تم نسخ رقم الملف","ok"));
  });
}

/* ============ متابعة الملفات ============ */
if(P==="track"){
  document.getElementById("trackForm").addEventListener("submit", e=>{
    e.preventDefault();
    const id = document.getElementById("trackInput").value.trim();
    const box = document.getElementById("trackResult");
    box.innerHTML = "";
    if(!id){ toast("يرجى إدخال رقم الملف","error"); return; }
    const rec = dbGet("requests",[]).find(r=>r.id===id);
    if(!rec){
      box.innerHTML = `<div class="empty-state"><i class="fa-solid fa-file-circle-xmark"></i><h3>الملف غير موجود</h3><p>تأكد من رقم الملف المكوّن من 8 أرقام، أو جرّب: <b>NES-2026-0001</b></p></div>`;
      return;
    }
    const idx = TRACK_STATUSES.findIndex(s=>s.key===rec.status);
    box.innerHTML = `
      <div class="form-card">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:8px">
          <div><h3>ملف رقم: ${rec.id}</h3><p style="color:var(--muted)">${esc(rec.name)} — ${esc(rec.domain)}</p></div>
          ${statusBadge(rec.status)}
        </div>
        <div class="track-steps">
          <div class="track-fill" style="width:${idx/(TRACK_STATUSES.length-1)*80}%"></div>
          ${TRACK_STATUSES.map((s,i)=>`
            <div class="ts-item ${i<idx?"done":i===idx?"current":""}"><div class="ts-dot">${i<idx?'<i class="fa-solid fa-check"></i>':i+1}</div><small>${s.label}</small></div>`).join("")}
        </div>
        <div class="panel" style="background:var(--primary-light);border-color:transparent">
          <b>${TRACK_STATUSES[idx].label}:</b> ${TRACK_STATUSES[idx].desc}
        </div>
        <p style="color:var(--muted);font-size:.85rem">تاريخ التقديم: ${rec.date} — آخر تحديث: ${new Date().toLocaleDateString("ar-DZ")}</p>
      </div>`;
  });
  const demo = getParam("id"); if(demo){ document.getElementById("trackInput").value = demo; document.getElementById("trackForm").dispatchEvent(new Event("submit")); }
}

/* ============ الأخبار ============ */
if(P==="news"){
  let curCat = t("common.all");
  function renderNews(){
    const q = (document.getElementById("newsSearch").value||"").trim();
    let list = dbGet("news",[]);
    if(curCat!==t("common.all")) list = list.filter(n=>n.cat===curCat);
    if(q) list = list.filter(n=> (n.title+n.body).includes(q));
    document.getElementById("newsGrid").innerHTML = list.length ? list.map(n=>`
      <article class="news-card"><div class="news-img"><img src="${n.img}" alt="" loading="lazy"><span class="news-cat">${n.cat}</span></div>
        <div class="news-body"><span class="date"><i class="fa-regular fa-calendar"></i> ${n.date}</span>
        <h3>${esc(n.title)}</h3><p>${esc(n.body).split("\n")[0].slice(0,110)}...</p>
        <a class="btn btn-outline btn-sm" href="news-detail.html?id=${n.id}">قراءة الخبر كاملاً</a></div></article>`).join("")
    : `<div class="empty-state" style="grid-column:1/-1"><i class="fa-solid fa-newspaper"></i><p>لا توجد أخبار مطابقة</p></div>`;
  }
  const cats = [t("common.all"),...new Set(dbGet("news",[]).map(n=>n.cat))];
  document.getElementById("newsFilters").innerHTML = cats.map(c=>`<button class="chip ${c===curCat?"active":""}" data-cat="${c}">${c}</button>`).join("");
  document.querySelectorAll("#newsFilters .chip").forEach(b=>b.addEventListener("click",()=>{
    curCat = b.dataset.cat;
    document.querySelectorAll("#newsFilters .chip").forEach(x=>x.classList.toggle("active",x===b));
    renderNews();
  }));
  document.getElementById("newsSearch").addEventListener("input", renderNews);
  renderNews();
  document.getElementById("storiesGrid").innerHTML = SUCCESS_STORIES.map(s=>`
    <div class="card" style="text-align:center">
      <img src="${s.img}" style="width:90px;height:90px;border-radius:50%;object-fit:cover;margin:0 auto 16px;border:3px solid var(--primary-light)">
      <p style="font-style:italic;color:var(--muted);font-size:.92rem">"${s.quote}"</p>
      <h3 style="margin-top:14px;font-size:1rem">${s.name}</h3>
      <span class="badge badge-approved">${s.sector} - ${s.wilaya}</span></div>`).join("");
}

/* ============ صفحة الخبر ============ */
if(P==="news-detail"){
  const id = getParam("id");
  const n = dbGet("news",[]).find(x=>x.id===id) || dbGet("news",[])[0];
  document.getElementById("ndTitle").textContent = n.title;
  document.getElementById("ndMeta").innerHTML = `<span class="badge badge-received">${n.cat}</span> <span style="color:var(--muted)"><i class="fa-regular fa-calendar"></i> ${n.date} — <i class="fa-regular fa-user"></i> النشرة الإعلامية للوكالة</span>`;
  document.getElementById("ndImg").src = n.img;
  document.getElementById("ndBody").innerHTML = n.body.split("\n").filter(p=>p.trim()).map(p=>`<p style="margin-bottom:16px;color:var(--text)">${esc(p)}</p>`).join("");
  const rel = dbGet("news",[]).filter(x=>x.id!==n.id).slice(0,3);
  document.getElementById("ndRelated").innerHTML = rel.map(r=>`
    <a class="card" href="news-detail.html?id=${r.id}" style="display:block">
      <span class="badge badge-review">${r.cat}</span><h3 style="font-size:.98rem;margin-top:10px">${esc(r.title)}</h3>
      <span class="date" style="color:var(--muted);font-size:.8rem"><i class="fa-regular fa-calendar"></i> ${r.date}</span></a>`).join("");
}

/* ============ فضاء المقاولين ============ */
if(P==="entrepreneur"){
  const user = currentUser();
  if(!user || user.role!=="user"){
    document.getElementById("entContent").innerHTML = `
      <div class="form-card" style="max-width:480px;margin:0 auto;text-align:center">
        <i class="fa-solid fa-lock" style="font-size:2.4rem;color:var(--primary);margin-bottom:16px"></i>
        <h3>هذا الفضاء مخصص للمقاولين المسجلين</h3>
        <p style="color:var(--muted);margin:12px 0 22px">سجّل الدخول بالحساب التجريبي <b>user@nesda.dz / 123456</b> أو أنشئ طلب تسجيل جديد.</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-primary" onclick="openLoginModal()">${t("common.login")}</button>
          <a class="btn btn-outline" href="register.html">${t("common.register")}</a></div></div>`;
  } else {
    const myReqs = dbGet("requests",[]).filter(r=>r.email===user.email || true).slice(0,5);
    const notifs = dbGet("notifs",[]);
    const msgs = [
      {from:"مكلف المرافقة",text:"مرحباً، تمت جدولة أول جلسة توجيه يوم الثلاثاء القادم على الساعة 10:00.",me:false},
      {from:"أنت",text:"شكراً، سأحضر بجميع الوثائق المطلوبة.",me:true},
      {from:"الإدارة",text:"تذكير: يرجى تحديث وصف مشروعك في خانة المعلومات الإضافية.",me:false}
    ];
    const sections = {
      profile: `<div class="form-card">
        <h3 style="margin-bottom:20px"><i class="fa-solid fa-user" style="color:var(--primary)"></i> ${t("ent.profile")}</h3>
        <div style="display:flex;gap:18px;align-items:center;margin-bottom:24px">
          <div style="width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg,var(--primary),var(--accent));display:grid;place-items:center;color:#fff;font-size:2rem;font-weight:900">${user.name[0]}</div>
          <div><h3>${user.name}</h3><p style="color:var(--muted)">${user.email}</p><span class="badge badge-approved">حساب نشط</span></div></div>
        <div class="form-grid">
          <div class="field"><label>الهاتف</label><input value="0550123456"></div>
          <div class="field"><label>${t("form.wilaya")}</label><input value="الجزائر"></div>
          <div class="field"><label>المستوى التعليمي</label><input value="جامعي - ليسانس"></div>
          <div class="field"><label>تاريخ انضمامه</label><input value="2026-11-20" disabled></div>
        </div>
        <button class="btn btn-primary" style="margin-top:20px" onclick="toast('تم حفظ التعديلات بنجاح','ok')">${t("common.save")}</button></div>`,
      project: `<div class="panel"><h3><i class="fa-solid fa-briefcase"></i> ${t("ent.project")}</h3>
        <div class="grid grid-2">
          <div class="card"><h3>منصة رقمية لربط المزارعين</h3><p>مشروع ناشئ في مرحلة النموذج الأولي، يستهدف 5 ولايات فلاحية في السنة الأولى.</p>${statusBadge("review")}</div>
          <div class="card"><h3>مؤشرات الأداء</h3>
            <p>نسبة إنجاز دراسة الجدوى: <b>75%</b></p>
            <div style="background:var(--border);border-radius:20px;height:10px;margin:8px 0 16px"><div style="width:75%;height:100%;border-radius:20px;background:linear-gradient(90deg,var(--primary),var(--accent))"></div></div>
            <p>اكتمال الملف الإداري: <b>40%</b></p>
            <div style="background:var(--border);border-radius:20px;height:10px"><div style="width:40%;height:100%;border-radius:20px;background:var(--primary)"></div></div></div>
        </div></div>`,
      requests: `<div class="panel"><h3><i class="fa-solid fa-folder-open"></i> ${t("ent.requests")}</h3>
        <div class="table-wrap"><table><thead><tr><th>رقم الملف</th><th>المشروع</th><th>التاريخ</th><th>الحالة</th><th></th></tr></thead>
        <tbody>${myReqs.map(r=>`<tr><td><b>${r.id}</b></td><td>${esc(r.domain)}</td><td>${r.date}</td><td>${statusBadge(r.status)}</td>
        <td><a class="btn btn-outline btn-sm" href="track.html?id=${r.id}">متابعة</a></td></tr>`).join("")}</tbody></table></div></div>`,
      notifs: `<div class="panel"><h3><i class="fa-solid fa-bell"></i> ${t("ent.notifs")}</h3>
        ${notifs.map(n=>`<div class="notif-item"><span class="notif-dot"></span><div><b>${esc(n.title)}</b><p style="color:var(--muted);font-size:.88rem">${esc(n.body)}</p><small style="color:var(--muted)">${n.date}</small></div></div>`).join("")}</div>`,
      messages: `<div class="panel"><h3><i class="fa-solid fa-comments"></i> ${t("ent.messages")}</h3>
        ${msgs.map(m=>`<div class="msg-bubble ${m.me?"me":""}"><small style="display:block;font-weight:800;color:var(--primary)">${m.from}</small>${m.text}</div>`).join("")}
        <form id="msgForm" style="display:flex;gap:10px;margin-top:16px">
          <input id="msgInput" placeholder="اكتب رسالتك هنا..." style="flex:1;padding:12px 16px;border:1.5px solid var(--border);border-radius:10px;background:var(--bg);color:var(--text);font-family:var(--font)">
          <button class="btn btn-primary" type="submit"><i class="fa-solid fa-paper-plane"></i></button></form></div>`,
      settings: `<div class="form-card"><h3 style="margin-bottom:20px"><i class="fa-solid fa-gear" style="color:var(--primary)"></i> ${t("ent.settings")}</h3>
        <div class="form-grid">
          <div class="field"><label>البريد الإلكتروني</label><input value="${user.email}"></div>
          <div class="field"><label>كلمة المرور الحالية</label><input type="password" value="123456"></div>
          <div class="field full"><label>كلمة المرور الجديدة</label><input type="password" placeholder="اتركها فارغة للإبقاء على الحالية"></div>
          <div class="field full"><label><input type="checkbox" checked> تلقي الإشعارات عبر البريد الإلكتروني</label></div>
          <div class="field full"><label><input type="checkbox" checked> تلقي رسائل SMS</label></div>
        </div>
        <div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap">
          <button class="btn btn-primary" onclick="toast('تم حفظ الإعدادات','ok')">${t("common.save")}</button>
          <button class="btn btn-outline" style="border-color:#dc3545;color:#dc3545" onclick="if(confirm('هل أنت متأكد من حذف الحساب؟ (تجريبي)')){localStorage.removeItem('nesda_session');location.href='index.html'}">${t("common.delete")} الحساب</button>
        </div></div>`
    };
    document.getElementById("entContent").innerHTML = `
      <div class="ent-shell">
        <nav class="ent-menu" id="entMenu">
          <a data-s="profile" class="active"><i class="fa-solid fa-user"></i> ${t("ent.profile")}</a>
          <a data-s="project"><i class="fa-solid fa-briefcase"></i> ${t("ent.project")}</a>
          <a data-s="requests"><i class="fa-solid fa-folder-open"></i> ${t("ent.requests")}</a>
          <a data-s="notifs"><i class="fa-solid fa-bell"></i> ${t("ent.notifs")}</a>
          <a data-s="messages"><i class="fa-solid fa-comments"></i> ${t("ent.messages")}</a>
          <a data-s="settings"><i class="fa-solid fa-gear"></i> ${t("ent.settings")}</a>
          <a onclick="logout()" style="color:#dc3545;cursor:pointer"><i class="fa-solid fa-right-from-bracket"></i> ${t("common.logout")}</a>
        </nav>
        <div id="entSection">${sections.profile}</div>
      </div>`;
    function show(s){
      document.querySelectorAll("#entMenu a[data-s]").forEach(a=>a.classList.toggle("active",a.dataset.s===s));
      document.getElementById("entSection").innerHTML = sections[s];
      const mf = document.getElementById("msgForm");
      if(mf) mf.addEventListener("submit", e=>{
        e.preventDefault();
        const v = document.getElementById("msgInput").value.trim();
        if(!v) return;
        const w = document.getElementById("entSection");
        w.querySelector(".panel").insertAdjacentHTML("beforeend", `<div class="msg-bubble me"><small style="display:block;font-weight:800;color:var(--accent)">أنت</small>${esc(v)}</div>`);
        document.getElementById("msgInput").value="";
        toast("تم إرسال رسالتك","ok");
      });
    }
    document.querySelectorAll("#entMenu a[data-s]").forEach(a=>a.addEventListener("click",()=>show(a.dataset.s)));
  }
}

/* ============ اتصل بنا ============ */
if(P==="contact"){
  document.getElementById("contactForm").addEventListener("submit", e=>{
    e.preventDefault();
    const form = e.target;
    if(!validateForm(form)){ toast("يرجى ملء جميع الحقول المطلوبة بشكل صحيح","error"); return; }
    const fd = new FormData(form);
    const msgs = dbGet("messages",[]);
    msgs.unshift({id:Date.now(),name:fd.get("name"),email:fd.get("email"),phone:fd.get("phone"),subject:fd.get("subject"),body:fd.get("body"),date:new Date().toISOString().slice(0,10),read:false});
    dbSet("messages",msgs);
    form.reset();
    toast("تم إرسال رسالتك بنجاح، سنعاود الاتصال بك قريباً","ok");
  });
}

/* ============ لوحة تحكم الإدارة ============ */
if(P==="admin"){
  const user = currentUser();
  if(!user || user.role!=="admin"){
    document.getElementById("adminContent").innerHTML = `
      <div class="form-card" style="max-width:460px;margin:60px auto;text-align:center">
        <i class="fa-solid fa-shield-halved" style="font-size:2.4rem;color:var(--primary);margin-bottom:16px"></i>
        <h3>منطقة محظورة</h3>
        <p style="color:var(--muted);margin:12px 0 22px">لوحة التحكم متاحة للمسؤولين فقط. للتجربة استخدم: <b>admin@nesda.dz / admin123</b></p>
        <button class="btn btn-primary" onclick="openLoginModal()">${t("common.login")}</button></div>`;
  } else {
    let curTab = "dash";
    const reqs = ()=>dbGet("requests",[]);
    const msgs = ()=>dbGet("messages",[]);
    const newsL = ()=>dbGet("news",[]);

    const tabs = {
      dash: `<h2 style="margin-bottom:20px">نظرة عامة</h2>
        <div class="kpi-grid">
          <div class="kpi"><div class="ic" style="background:var(--primary)"><i class="fa-solid fa-users"></i></div><div><div class="v">3 480</div><div class="l">${t("admin.users")}</div></div></div>
          <div class="kpi"><div class="ic" style="background:var(--accent)"><i class="fa-solid fa-file-signature"></i></div><div><div class="v">${reqs().length}</div><div class="l">طلبات مسجلة (محلياً)</div></div></div>
          <div class="kpi"><div class="ic" style="background:var(--gold)"><i class="fa-solid fa-briefcase"></i></div><div><div class="v">4 214</div><div class="l">${t("admin.projects")}</div></div></div>
          <div class="kpi"><div class="ic" style="background:#dc3545"><i class="fa-solid fa-bell"></i></div><div><div class="v">${reqs().filter(r=>r.status==="received").length}</div><div class="l">طلبات جديدة تنتظر الدراسة</div></div></div>
        </div>
        <div class="grid grid-2">
          <div class="panel"><h3><i class="fa-solid fa-chart-pie"></i> توزيع حالات الطلبات</h3><canvas id="chStatus" height="220"></canvas></div>
          <div class="panel"><h3><i class="fa-solid fa-chart-column"></i> طلبات التسجيل الشهرية</h3><canvas id="chMonthly" height="220"></canvas></div>
        </div>
        <div class="panel"><h3><i class="fa-solid fa-inbox"></i> آخر الطلبات الواردة</h3>
          <div class="table-wrap"><table><thead><tr><th>الرقم</th><th>الاسم</th><th>المجال</th><th>الحالة</th></tr></thead>
          <tbody>${reqs().slice(0,5).map(r=>`<tr><td>${r.id}</td><td>${esc(r.name)}</td><td>${esc(r.domain)}</td><td>${statusBadge(r.status)}</td></tr>`).join("")}</tbody></table></div></div>`,
      requests: `<h2 style="margin-bottom:20px">${t("admin.requests")}</h2>
        <div class="panel"><div class="table-wrap"><table><thead><tr><th>الرقم</th><th>الاسم</th><th>البريد</th><th>الولاية</th><th>الحالة</th><th>إجراءات</th></tr></thead>
        <tbody>${reqs().map(r=>`<tr>
          <td><b>${r.id}</b><br><small style="color:var(--muted)">${r.date}</small></td>
          <td>${esc(r.name)}</td><td>${esc(r.email)}</td><td>${esc(r.wilaya)}</td><td>
          <select onchange="adminSetStatus('${r.id}',this.value)" style="padding:6px 10px;border:1.5px solid var(--border);border-radius:8px;background:var(--bg);color:var(--text)">
            ${TRACK_STATUSES.map(s=>`<option value="${s.key}" ${r.status===s.key?"selected":""}>${s.label}</option>`).join("")}
          </select></td>
          <td><button class="btn btn-outline btn-sm" onclick="adminViewReq('${r.id}')"><i class="fa-solid fa-eye"></i></button>
              <button class="btn btn-outline btn-sm" style="border-color:#dc3545;color:#dc3545" onclick="adminDelReq('${r.id}')"><i class="fa-solid fa-trash"></i></button></td>
        </tr>`).join("")}</tbody></table></div></div>`,
      users: `<h2 style="margin-bottom:20px">${t("admin.users")}</h2>
        <div class="panel"><div class="table-wrap"><table><thead><tr><th>الاسم</th><th>البريد</th><th>الولاية</th><th>عدد الطلبات</th><th>الحالة</th></tr></thead>
        <tbody>
          <tr><td>أمين بوعلام</td><td>amine.demo@mail.dz</td><td>الجزائر</td><td>1</td><td><span class="badge badge-approved">نشط</span></td></tr>
          <tr><td>سارة مرابط</td><td>sara.demo@mail.dz</td><td>وهران</td><td>1</td><td><span class="badge badge-approved">نشط</span></td></tr>
          <tr><td>يوسف حمادي</td><td>youcef.demo@mail.dz</td><td>سطيف</td><td>1</td><td><span class="badge badge-pending">موقوف مؤقتاً</span></td></tr>
          <tr><td>مؤسسة النور للخدمات</td><td>contact@elnour.dz</td><td>البليدة</td><td>2</td><td><span class="badge badge-approved">نشط</span></td></tr>
        </tbody></table></div></div>`,
      projects: `<h2 style="margin-bottom:20px">${t("admin.projects")}</h2>
        <div class="panel"><div class="table-wrap"><table><thead><tr><th>المشروع</th><th>المالك</th><th>القطاع</th><th>مرحلة المرافقة</th><th>الحالة</th></tr></thead>
        <tbody>
          <tr><td>منصة رقمية لربط المزارعين</td><td>أمين بوعلام</td><td>رقمنة</td><td>دراسة الجدوى</td><td><span class="badge badge-review">قيد المرافقة</span></td></tr>
          <tr><td>تركيب ألواح شمسية</td><td>سارة مرابط</td><td>طاقات متجددة</td><td>ما بعد الإنشاء</td><td><span class="badge badge-approved">نشط</span></td></tr>
          <tr><td>ورشة الفخار التقليدي</td><td>يوسف حمادي</td><td>صناعات تقليدية</td><td>استكمال الوثائق</td><td><span class="badge badge-info">معلّق</span></td></tr>
          <tr><td>مصنع تعبئة المياه المعدنية</td><td>مؤسسة النور</td><td>صناعة</td><td>التوجيه للتمويل</td><td><span class="badge badge-review">قيد الدراسة</span></td></tr>
        </tbody></table></div></div>`,
      news: `<h2 style="margin-bottom:20px">${t("admin.news")}</h2>
        <div class="panel"><form id="newsForm" class="form-grid" style="margin-bottom:22px">
          <div class="field"><label>عنوان الخبر</label><input name="title" required></div>
          <div class="field"><label>التصنيف</label><select name="cat" required><option>إعلان رسمي</option><option>فعاليات</option><option>تكوين</option><option>قصة نجاح</option></select></div>
          <div class="field full"><label>نص الخبر</label><textarea name="body" rows="3" required></textarea></div>
          <div class="field full"><button class="btn btn-primary" type="submit"><i class="fa-solid fa-plus"></i> نشر خبر جديد</button></div>
        </form>
        <div class="table-wrap"><table><thead><tr><th>العنوان</th><th>التصنيف</th><th>التاريخ</th><th>إجراءات</th></tr></thead>
        <tbody id="newsTbody">${newsL().map(n=>`<tr><td>${esc(n.title)}</td><td>${n.cat}</td><td>${n.date}</td>
          <td><button class="btn btn-outline btn-sm" onclick="adminDelNews('${n.id}')"><i class="fa-solid fa-trash"></i></button></td></tr>`).join("")}</tbody></table></div></div>`,
      messages: `<h2 style="margin-bottom:20px">${t("admin.messages")}</h2>
        <div class="panel">${msgs().map(m=>`
          <div class="notif-item"><span class="notif-dot"></span>
            <div style="flex:1"><div style="display:flex;justify-content:space-between;flex-wrap:wrap"><b>${esc(m.subject)}</b><small style="color:var(--muted)">${esc(m.name)} — ${m.date}</small></div>
            <p style="color:var(--muted);font-size:.9rem">${esc(m.body)}</p>
            <small style="color:var(--muted)">${esc(m.email)} | ${esc(m.phone)}</small>
            <div style="margin-top:8px"><button class="btn btn-outline btn-sm" style="border-color:#dc3545;color:#dc3545" onclick="adminDelMsg(${m.id})"><i class="fa-solid fa-trash"></i> ${t("common.delete")}</button></div>
            </div></div>`).join("") || '<div class="empty-state">لا توجد رسائل</div>'}</div>`,
      settings: `<h2 style="margin-bottom:20px">${t("admin.settings")}</h2>
        <div class="form-card form-grid">
          <div class="field"><label>اسم المنصة</label><input value="NESDA - منصة دعم المقاولاتية"></div>
          <div class="field"><label>البريد الرسمي</label><input value="contact@nesda-demo.dz"></div>
          <div class="field full"><label>نبذة قصيرة (تظهر في الصفحة الرئيسية)</label><textarea rows="3">منصة رقمية لمرافقة حاملي المشاريع ودعم المقاولاتية في الجزائر.</textarea></div>
          <div class="field"><label>الهاتف</label><input value="023 45 67 89"></div>
          <div class="field"><label>العنوان</label><input value="12 شارع ديدوش مراد، الجزائر"></div>
          <div class="field full"><label><input type="checkbox" checked> تفعيل التسجيل الإلكتروني</label></div>
          <div class="field full"><button class="btn btn-primary" onclick="toast('تم حفظ إعدادات الموقع','ok')">${t("common.save")}</button></div>
        </div>`
    };

    document.getElementById("adminContent").innerHTML = `
      <div class="admin-shell">
        <aside class="sidebar">
          <div class="brand"><div class="brand-logo">N</div><div class="brand-name" style="color:#fff">لوحة التحكم<small style="color:#7d8ba3">مسؤول المنصة</small></div></div>
          <a data-t="dash" class="active"><i class="fa-solid fa-gauge-high"></i> ${t("admin.dashboard")}</a>
          <a data-t="requests"><i class="fa-solid fa-file-signature"></i> ${t("admin.requests")}</a>
          <a data-t="users"><i class="fa-solid fa-users"></i> ${t("admin.users")}</a>
          <a data-t="projects"><i class="fa-solid fa-briefcase"></i> ${t("admin.projects")}</a>
          <a data-t="news"><i class="fa-solid fa-newspaper"></i> ${t("admin.news")}</a>
          <a data-t="messages"><i class="fa-solid fa-envelope"></i> ${t("admin.messages")}</a>
          <a data-t="settings"><i class="fa-solid fa-gear"></i> ${t("admin.settings")}</a>
          <a href="index.html"><i class="fa-solid fa-arrow-left"></i> ${t("admin.back")}</a>
          <a onclick="logout()" style="cursor:pointer"><i class="fa-solid fa-right-from-bracket"></i> ${t("common.logout")}</a>
        </aside>
        <main class="admin-main" id="adminTab"></main>
      </div>`;

    function drawCharts(){
      const st = TRACK_STATUSES.map(s=>reqs().filter(r=>r.status===s.key).length);
      new Chart(document.getElementById("chStatus"),{type:"doughnut",data:{labels:TRACK_STATUSES.map(s=>s.label),
        datasets:[{data:st,backgroundColor:["#0b5ed7","#d4a017","#fd7e14","#1f9d63","#6c757d"],borderWidth:0}]},
        options:{plugins:{legend:{position:"bottom",labels:{font:{family:"Tajawal"},boxWidth:12}}},maintainAspectRatio:true}});
      new Chart(document.getElementById("chMonthly"),{type:"bar",data:{labels:["جوان","جويلية","أوت","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],
        datasets:[{label:"طلبات",data:[120,145,160,178,210,236,reqs().length+195],backgroundColor:"#0b5ed7",borderRadius:8}]},
        options:{plugins:{legend:{display:false}},scales:{y:{beginAtZero:true}}}});
    }
    function showTab(k){
      curTab = k;
      document.querySelectorAll(".sidebar a[data-t]").forEach(a=>a.classList.toggle("active",a.dataset.t===k));
      document.getElementById("adminTab").innerHTML = tabs[k];
      if(k==="dash") drawCharts();
      const nf = document.getElementById("newsForm");
      if(nf) nf.addEventListener("submit", e=>{
        e.preventDefault();
        if(!validateForm(nf)) return;
        const fd = new FormData(nf);
        const list = dbGet("news",[]);
        list.unshift({id:"N"+Date.now(),cat:fd.get("cat"),title:fd.get("title"),date:new Date().toISOString().slice(0,10),
          img:"https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",body:fd.get("body")});
        dbSet("news",list); toast("تم نشر الخبر بنجاح","ok"); showTab("news");
      });
    }
    document.querySelectorAll(".sidebar a[data-t]").forEach(a=>a.addEventListener("click",()=>showTab(a.dataset.t)));
    window.adminSetStatus = function(id,st){
      const list = dbGet("requests",[]); const r = list.find(x=>x.id===id);
      if(r){ r.status = st; dbSet("requests",list); toast("تم تحديث حالة الملف "+id+" إلى: "+t("status."+st),"ok"); }
    };
    window.adminViewReq = function(id){
      const r = dbGet("requests",[]).find(x=>x.id===id); if(!r) return;
      let ov = document.getElementById("reqModal");
      if(!ov){ ov=document.createElement("div"); ov.id="reqModal"; ov.className="modal-overlay"; document.body.appendChild(ov); }
      ov.innerHTML = `<div class="modal" style="width:min(560px,100%)">
        <button class="close-x" onclick="closeModal('reqModal')"><i class="fa-solid fa-xmark"></i></button>
        <h3>طلب ${r.id}</h3>
        <div style="margin:16px 0;display:grid;gap:8px;font-size:.92rem">
          <p><b>الاسم:</b> ${esc(r.name)}</p><p><b>البريد:</b> ${esc(r.email)}</p><p><b>الهاتف:</b> ${esc(r.phone)}</p>
          <p><b>الولاية:</b> ${esc(r.wilaya)} - ${esc(r.commune)}</p><p><b>المستوى:</b> ${esc(r.level)}</p>
          <p><b>المجال:</b> ${esc(r.domain)}</p><p><b>نوع المشروع:</b> ${esc(r.ptype)}</p>
          <p><b>الوصف:</b> ${esc(r.desc)}</p>${r.extra?`<p><b>معلومات إضافية:</b> ${esc(r.extra)}</p>`:""}
          <p>${statusBadge(r.status)}</p></div>
        <button class="btn btn-primary btn-block" onclick="closeModal('reqModal')">${t("common.close")}</button></div>`;
      ov.classList.add("show");
    };
    window.adminDelReq = function(id){
      if(!confirm("حذف الطلب "+id+"؟")) return;
      dbSet("requests", dbGet("requests",[]).filter(r=>r.id!==id));
      toast("تم حذف الطلب","ok"); showTab("requests");
    };
    window.adminDelNews = function(id){
      if(!confirm("حذف هذا الخبر؟")) return;
      dbSet("news", dbGet("news",[]).filter(n=>n.id!==id));
      toast("تم حذف الخبر","ok"); showTab("news");
    };
    window.adminDelMsg = function(id){
      dbSet("messages", dbGet("messages",[]).filter(m=>m.id!==id));
      toast("تم حذف الرسالة","ok"); showTab("messages");
    };
    showTab("dash");
  }
}
