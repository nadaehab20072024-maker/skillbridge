// الواجهة وحفظ البيانات
const T = {
  en: { access:"Vision support", bigText:"Larger text (low vision)", contrast:"High contrast (low vision)", colorblind:"Color-blind friendly colors", autoRead:"Read replies aloud (blind users)", read:"Read aloud", forEmployers:"For employers", certs:"My certificates", certFor:"Which skill is this certificate for?", saveCert:"Save certificate", certSaved:"Certificate saved to your profile.", mic:"Speak", attach:"Attach image", listening:"Listening…", noMic:"Voice input is not available here. Use Chrome or Edge and allow the microphone.", settings:"Assistant settings", advanced:"Advanced connection code (optional)", filterSkills:"Search skills…", setupTitle:"Tell us about yourself", setupText:"Enter your details and pick your skills to see how ready you are for the job market.", start:"Start", demo:"Use demo students",
    market:"Skills in the job market (click to select)", custom:"Another skill…", add:"Add", colors:"Colors", analysis:"Strengths & gaps", assistant:"SkillBridge agent",
    strong:"Strengths", weak:"Weaknesses", usedIn:"Jobs met", done:"I finished a course, raise my level", raise:"Raise your level for this skill?", raised:"Level updated. Match scores recalculated.",
    sources:"Trusted sources", details:"Requirements and how to qualify", ready:"Ready", near:"Almost ready", develop:"Needs development", how:"Essential = 2 points, Desirable = 1. Below level = half, missing = 0.",
     ask:"Ask about your skills, a job or a course problem…", send:"Send", clear:"Clear chat", thinking:"Thinking…",
    offline:"SkillBridge agent", aiError:"Could not reach the AI:", privacy:"With a code, your major, skills, results, messages and images are sent to Google Gemini. Without it, everything stays on your device.",
    q1:"What are my weak points?", q2:"What should I learn first?", q3:"Which job suits me best?", hello:"Welcome", best:"Best match", good:"Average match", mySkills:"Your skills", opportunities:"Opportunities", tagline:"Matching Omani students with jobs and internships", jobs:"Job matches", top:"Top 3 skills", profile:"Student profile", employer:"Post a job (employers)",
    search:"Search by keyword", allSectors:"All sectors", allTypes:"All types", job:"Job", internship:"Internship", gap:"Skill gap report", back:"Back",
    met:"Met", below:"Below level", missing:"Missing", essential:"Essential", desirable:"Desirable", skill:"Skill", status:"Status", required:"Required", yours:"Your level",
    importance:"Importance", points:"Points", none:"None", noResults:"No results", gain:"extra points", inJobs:"Jobs", reach:"Reach", now:"now", learn:"Learn",
    allMet:"You meet every requirement in every job.", name:"Name", major:"Major", title:"Job title", sector:"Sector", location:"Location", type:"Type",
    skills:"Skills", level:"Level", addSkill:"+ Add skill", save:"Save", addStudent:"+ New student", del:"Delete", publish:"Publish job", choose:"Choose…",
    errFields:"Please fill in every field.", errSkill:"Add at least one skill and leave no skill name empty.", errDup:"The same skill is listed twice.",
    errEssential:"At least one Essential skill is required.", saved:"Saved.", added:"Job added. Match for", reset:"Reset demo data", confirm:"Are you sure?",
    noSave:"The browser blocked saving. Data will be lost on refresh.",
    users:"Users", usersHint:"Add several users to show how the results change from one student to another.", active:"Active", switchTo:"Switch", addUser:"Add new user", quickUser:"Quick demo user", newUser:"New user", editUser:"Edit profile",
    userAdded:"User added", switched:"Now using", noMoreDemo:"All demo users are already added.", signOut:"Sign out", welcomeBack:"Welcome back", lastVisit:"Last visit", continueAs:"Continue as", best1:"Best match",
    pin:"Access code (4 digits)", pinKeep:"Leave empty to keep it", errPin:"The access code must be exactly 4 digits.", errName:"Please choose a different name.", signIn:"Sign in", wrongLogin:"Wrong name or access code.",
    demoTitle:"Try a demo account", demoHint:"For guidance only. These are sample students, not real people.", demoTag:"Demo", create:"Create my account", myAccount:"My account", private:"Your account is private. Other users cannot open it from this app.", demoAccounts:"Demo accounts (for guidance)", newDemo:"New demo user", exitDemo:"Exit demo",
    tempSave:"Saving is limited in this browser: your data stays only until you close this tab." },
  ar: { access:"دعم ضعف البصر والعمى", bigText:"تكبير الخط (ضعف البصر)", contrast:"تباين عالٍ (ضعف البصر)", colorblind:"ألوان لعمى الألوان", autoRead:"قراءة الردود صوتياً (للمكفوفين)", read:"استمع", forEmployers:"لأصحاب العمل", certs:"شهاداتي", certFor:"هذه الشهادة لأي مهارة؟", saveCert:"حفظ الشهادة", certSaved:"حُفظت الشهادة في ملفك.", mic:"تحدث", attach:"إرفاق صورة", listening:"أستمع إليك…", noMic:"التسجيل الصوتي غير متاح هنا. استخدم Chrome أو Edge واسمح بالميكروفون.", settings:"إعدادات المساعد", advanced:"رمز الربط المتقدم (اختياري)", filterSkills:"ابحث عن مهارة…", setupTitle:"عرّفنا بنفسك", setupText:"أدخل بياناتك واختر مهاراتك لتعرف مدى جاهزيتك لسوق العمل.", start:"ابدأ", demo:"استخدم الطلاب التجريبيين",
    market:"مهارات مطلوبة في سوق العمل (اضغط للاختيار)", custom:"مهارة أخرى…", add:"إضافة", colors:"الألوان", analysis:"نقاط القوة والضعف", assistant:"وكيل SkillBridge",
    strong:"نقاط القوة", weak:"نقاط الضعف", usedIn:"وظائف تستوفيها", done:"أنهيت كورساً، ارفع مستواي", raise:"رفع مستواك في هذه المهارة؟", raised:"تم تحديث المستوى وإعادة حساب النسب.",
    sources:"مصادر موثوقة", details:"المتطلبات وكيف تتأهل", ready:"جاهز", near:"قريب من الجاهزية", develop:"تحتاج تطوير", how:"الأساسية = نقطتان، المرغوبة = نقطة. أقل من المستوى = النصف، المفقودة = صفر.",
     ask:"اسأل عن مهاراتك أو وظيفة أو مشكلة في كورس…", send:"إرسال", clear:"مسح المحادثة", thinking:"جارٍ التفكير…",
    offline:"وكيل SkillBridge", aiError:"تعذر الوصول للذكاء الاصطناعي:", privacy:"عند إدخال الرمز تُرسل تخصصك ومهاراتك ونتائجك ورسائلك وصورك إلى Google Gemini. بدونه يبقى كل شيء في جهازك.",
    q1:"ما هي نقاط ضعفي؟", q2:"ماذا أتعلم أولاً؟", q3:"ما أنسب وظيفة لي؟", hello:"مرحباً", best:"أعلى تطابق", good:"متوسط التطابق", mySkills:"مهاراتك", opportunities:"الفرص المتاحة", tagline:"نربط الطلاب العُمانيين بالوظائف وفرص التدريب", jobs:"الوظائف المناسبة", top:"أهم 3 مهارات", profile:"ملف الطالب", employer:"نشر وظيفة (صاحب عمل)",
    search:"ابحث بكلمة مفتاحية", allSectors:"كل القطاعات", allTypes:"كل الأنواع", job:"وظيفة", internship:"تدريب", gap:"تقرير فجوة المهارات", back:"رجوع",
    met:"مستوفاة", below:"أقل من المستوى", missing:"مفقودة", essential:"أساسية", desirable:"مرغوبة", skill:"المهارة", status:"الحالة", required:"المطلوب", yours:"مستواك",
    importance:"التصنيف", points:"النقاط", none:"لا يوجد", noResults:"لا توجد نتائج", gain:"نقاط إضافية", inJobs:"عدد الوظائف", reach:"الوصول إلى", now:"الحالي", learn:"تعلّم",
    allMet:"أنت تستوفي جميع متطلبات كل الوظائف.", name:"الاسم", major:"التخصص", title:"المسمى الوظيفي", sector:"القطاع", location:"الموقع", type:"النوع",
    skills:"المهارات", level:"المستوى", addSkill:"+ إضافة مهارة", save:"حفظ", addStudent:"+ طالب جديد", del:"حذف", publish:"نشر الوظيفة", choose:"اختر…",
    errFields:"يرجى تعبئة جميع الحقول.", errSkill:"أضف مهارة واحدة على الأقل ولا تترك اسم مهارة فارغاً.", errDup:"المهارة نفسها مكررة.",
    errEssential:"يجب وجود مهارة أساسية واحدة على الأقل.", saved:"تم الحفظ.", added:"تمت إضافة الوظيفة. نسبة تطابق", reset:"استعادة البيانات التجريبية", confirm:"هل أنت متأكد؟",
    noSave:"المتصفح منع الحفظ، ستضيع البيانات عند تحديث الصفحة.",
    users:"المستخدمون", usersHint:"أضف أكثر من مستخدم لتعرض كيف تتغير النتائج من طالب إلى آخر.", active:"الحالي", switchTo:"تبديل", addUser:"إضافة مستخدم جديد", quickUser:"مستخدم تجريبي سريع", newUser:"مستخدم جديد", editUser:"تعديل الملف",
    userAdded:"تمت إضافة المستخدم", switched:"أنت الآن", noMoreDemo:"كل المستخدمين التجريبيين مضافون.", signOut:"تسجيل الخروج", welcomeBack:"أهلاً بعودتك", lastVisit:"آخر زيارة", continueAs:"تابع باسم", best1:"أعلى تطابق",
    pin:"رمز الدخول (4 أرقام)", pinKeep:"اتركه فارغاً للإبقاء على الحالي", errPin:"رمز الدخول يجب أن يكون 4 أرقام بالضبط.", errName:"اختر اسماً مختلفاً.", signIn:"تسجيل الدخول", wrongLogin:"الاسم أو رمز الدخول غير صحيح.",
    demoTitle:"جرّب حساباً تجريبياً", demoHint:"للإرشاد فقط. هؤلاء طلاب افتراضيون وليسوا أشخاصاً حقيقيين.", demoTag:"تجريبي", create:"إنشاء حسابي", myAccount:"حسابي", private:"حسابك خاص. لا يستطيع مستخدم آخر فتحه من هذا التطبيق.", demoAccounts:"حسابات تجريبية (للإرشاد)", newDemo:"مستخدم تجريبي جديد", exitDemo:"الخروج من التجربة",
    tempSave:"الحفظ محدود في هذا المتصفح: بياناتك تبقى فقط حتى تغلق هذه التبويبة." }
};

const KEY = "skillbridge-v1";
const $ = id => document.getElementById(id);
const fresh = () => ({ ...JSON.parse(JSON.stringify(SEED)), current: "s1", lang: "ar", theme: "ocean", dark: false, access: {}, onboarded: false, signedOut: false, chats: {}, lastVisit: 0 });

/* ---------- التخزين: يحاول localStorage أولاً، وإذا منعه المتصفح (مثل iframe في Streamlit) يحفظ في window.name حتى لا يضيع الدخول عند التحديث ---------- */
const TAB = "skillbridge:";
let persist = "local"; // local | tab
const readStore = () => {
  try { const v = localStorage.getItem(KEY); if (v) return v; } catch {}
  try { if (window.name.startsWith(TAB)) return window.name.slice(TAB.length); } catch {}
  return null;
};
const writeStore = text => {
  try { localStorage.setItem(KEY, text); persist = "local"; return true; } catch {}
  try { window.name = TAB + text; persist = "tab"; return true; } catch {}
  return false;
};

// رمز الدخول يُحفظ مشفراً (ليس أمناً حقيقياً لأن كل شيء في المتصفح، لكنه يخفي الحسابات عن بعضها)
function hashPin(str) {
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0, ch; i < str.length; i++) { ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return String(4294967296 * (2097151 & h2) + (h1 >>> 0));
}

let returning = null; // يحمل اسم الطالب وتاريخ آخر زيارة إذا كان قد دخل من قبل
function load() {
  try {
    const raw = readStore();
    const data = { ...fresh(), ...JSON.parse(raw) };
    SEED.jobs.forEach(j => { if (!data.jobs.some(x => x.id === j.id)) data.jobs.push(j); }); // وظائف أضيفت في تحديث
    // الحسابات التجريبية (أحمد ومريم والطلاب الجاهزون) تُعلّم demo، وأي حساب آخر خاص بصاحبه
    data.students.forEach(x => { if (x.demo === undefined) x.demo = ["s1", "s2"].includes(x.id) || PERSONAS.some(p => p.name === x.name); });
    if (raw && data.onboarded) returning = { name: (data.students.find(s => s.id === data.current) || data.students[0]).name, last: data.lastVisit };
    return data;
  }
  catch { return fresh(); }
}
let db = load();
let view = "jobs", openJob = null, editing = null; // editing = النموذج المفتوح حالياً
const opened = new Set();
const filters = { q: "", sector: "", type: "" };

function save() {
  db.lastVisit = Date.now();
  if (!writeStore(JSON.stringify(db))) notify(t("noSave"), true);
  else if (persist === "tab" && !warned) { warned = true; notify(t("tempSave"), true); }
}
let warned = false;

const t = k => T[db.lang][k];
const li = () => db.lang === "ar" ? 1 : 0;
// ترجمة اسم من القوائم، وإذا كان من إدخال المستخدم نعرضه كما هو
const label = (list, key) => (list.find(x => same(x[0], key)) || [key, key])[li()];
const levelName = n => n ? LEVELS[n - 1][li()] : t("none");
const jobTitle = j => db.lang === "ar" && j.titleAr ? j.titleAr : j.title;
// حماية من إدخال أكواد HTML في الحقول
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const student = () => db.students.find(s => s.id === db.current) || db.students[0];
const color = score => score >= 70 ? "var(--green)" : score >= 40 ? "var(--amber)" : "var(--red)";
// دائرة النسبة المئوية
const ring = score => `<div class="ring" style="background:conic-gradient(${color(score)} ${score}%, #e6ece9 0)"><span style="color:${color(score)}">${score}%</span></div>`;
const options = (pairs, selected) => pairs.map(([v, text]) =>
  `<option value="${esc(v)}" ${String(v) === String(selected) ? "selected" : ""}>${esc(text)}</option>`).join("");

function notify(message, isError) {
  $("notice").textContent = message || "";
  $("notice").className = isError ? "error" : "";
}

function render() {
  const root = document.documentElement;
  root.lang = db.lang;
  root.dir = db.lang === "ar" ? "rtl" : "ltr";
  root.dataset.theme = db.theme;
  root.dataset.dark = db.dark;
  root.dataset.big = !!db.access.big;
  root.dataset.contrast = !!db.access.contrast;
  root.dataset.cb = !!db.access.cb;
  document.body.classList.toggle("chatting", db.onboarded && view === "assistant");
  document.body.classList.toggle("setup", !db.onboarded);
  $("tagline").textContent = t("tagline");
  $("langBtn").textContent = db.lang === "ar" ? "English" : "العربية";
  $("darkBtn").textContent = db.dark ? "☀️" : "🌙";
  const scope = student().demo ? db.students.filter(s => s.demo) : [student()]; // الحساب العادي لا يرى غير نفسه
  $("studentSelect").innerHTML = options(scope.map(s => [s.id, s.name]), student().id);
  $("studentSelect").hidden = scope.length < 2;
  $("skillList").innerHTML = SKILLS.map(s => `<option value="${esc(s[li()])}">`).join("");
  $("sectorList").innerHTML = SECTORS.map(s => `<option value="${esc(s[li()])}">`).join("");
  $("majorList").innerHTML = MAJORS.map(s => `<option value="${esc(s[li()])}">`).join("");
  $("locationList").innerHTML = LOCATIONS.map(s => `<option value="${esc(s[li()])}">`).join("");
  showSide();
  if (!db.onboarded) return showForm();
  ({ jobs: showJobs, analysis: showAnalysis, profile: showForm, employer: showForm, assistant: showAssistant })[view]();
}

/* ---------- القائمة الجانبية ---------- */
const THEMES = ["ocean", "lavender", "rose", "emerald", "sunset", "slate"];
const themePicker = () => `<div class="row">${THEMES.map((n, i) =>
  `<button type="button" data-theme-pick="${n}" aria-label="${t("colors")} ${i + 1}" class="swatch ${n} ${db.theme === n ? "active" : ""}"></button>`).join("")}</div>`;

function showSide() {
  const me = student(), icons = { jobs:"💼", analysis:"📊", assistant:"🤖", profile:"👤" };
  const button = (v, icon) => `<button data-view="${v}" class="${v === view ? "active" : ""}">${icon} ${t(v)}</button>`;
  $("side").innerHTML = `<div class="me"><div class="avatar">${esc([...me.name.trim()][0])}</div>
      <b>${esc(me.name)}</b><span class="muted">${esc(me.major)}</span>
      ${me.demo ? `<span class="tag below">🧪 ${t("demoTag")}</span><button type="button" data-view="profile" data-users>👥 ${t("users")}</button>` : ""}</div>
    <nav>${Object.keys(icons).map(v => button(v, icons[v])).join("")}</nav>
    <label>${t("colors")}</label>${themePicker()}
    <details ${Object.values(db.access).some(Boolean) ? "open" : ""}><summary>♿ ${t("access")}</summary>
      ${[["big", "bigText"], ["contrast", "contrast"], ["cb", "colorblind"], ["speak", "autoRead"]].map(([k, text]) =>
        `<label class="check"><input type="checkbox" data-access="${k}" ${db.access[k] ? "checked" : ""}> ${t(text)}</label>`).join("")}
    </details>
    <nav class="employer"><small class="muted">${t("forEmployers")}</small>${button("employer", "➕")}</nav>`;
}

/* ---------- مصادر التعلم ---------- */
const link = (name, url) => `<a class="source" href="${esc(url)}" target="_blank" rel="noopener">${esc(name)} ↗</a>`;
const MS_SKILLS = ["Python", "SQL", "JavaScript", "Git", "Networking", "Cybersecurity", "Data Analysis", "Excel", "Power BI"];
function sources(skill, level) {
  const q = encodeURIComponent(`${skill} ${LEVELS[level - 1][0]}`);
  return (COURSES[skill] ? link(...COURSES[skill]) : "") +
    link("Coursera", "https://www.coursera.org/search?query=" + q) +
    link("edX", "https://www.edx.org/search?q=" + q) +
    (MS_SKILLS.includes(skill) && COURSES[skill]?.[0] !== "Microsoft Learn"
      ? link("Microsoft Learn", "https://learn.microsoft.com/en-us/training/browse/?terms=" + encodeURIComponent(skill)) : "");
}

/* ---------- نقاط القوة والضعف ---------- */
function showAnalysis() {
  const me = student();
  const good = strengths(me, db.jobs);
  const gaps = topSkills(me, db.jobs, 1000); // كل الفجوات مرتبة، وأول 3 هي الأهم
  const card = (s, i) => `<div class="card"><h3>${i < 3 ? "⭐ " + (i + 1) + ". " : ""}${esc(label(SKILLS, s.skill))}</h3>
    <p><span class="tag met">+${s.gain} ${t("gain")}</span><span class="tag">${t("inJobs")}: ${s.jobs}</span></p>
    <p>${t("now")}: ${levelName(s.have)} · ${t("reach")}: <b>${levelName(s.target)}</b></p>
    <p>${t("sources")}: ${sources(s.skill, s.target)}</p>
    <button data-raise="${esc(s.skill)}">✓ ${t("done")}</button></div>`;
  $("main").innerHTML = `<div class="card"><h3>💪 ${t("strong")}</h3>${good.map(s =>
      `<span class="tag met">${esc(label(SKILLS, s.skill))} · ${levelName(s.level)} · ${t("usedIn")}: ${s.jobs}</span>`).join("") || t("none")}</div>
    <h2>${t("top")}</h2><div class="grid">${gaps.slice(0, 3).map(card).join("") || `<div class="card">${t("allMet")}</div>`}</div>
    ${gaps.length > 3 ? `<h2>${t("weak")}</h2><div class="grid">${gaps.slice(3).map((s, i) => card(s, i + 3)).join("")}</div>` : ""}`;
}

// يرفع المستوى درجة واحدة، أو يضيف المهارة كمبتدئ
function raiseSkill(name) {
  if (!confirm(t("raise"))) return;
  const me = student(), mine = me.skills.find(s => same(s.skill, name));
  if (mine) mine.level = Math.min(3, mine.level + 1); else me.skills.push({ skill: name, level: 1 });
  editing = null; save(); render(); notify(t("raised"));
}

// متطلبات الوظيفة تحت كل بطاقة
function jobDetails(result) {
  const readiness = result.score >= 80 ? "ready" : result.score >= 50 ? "near" : "develop";
  return `<details data-job="${result.job.id}" ${opened.has(result.job.id) ? "open" : ""}><summary>${t("details")}</summary>
    <p><b>${t(readiness)}</b> · ${t("points")}: <span dir="ltr">${result.earned} / ${result.max}</span></p>
    <p class="muted">${t("how")}</p>
    ${result.rows.map(r => `<div class="req"><span class="tag ${r.status}">${t(r.status)}</span> <b>${esc(label(SKILLS, r.skill))}</b>
      <div class="muted">${t(r.essential ? "essential" : "desirable")} · ${t("yours")}: ${levelName(r.have)} · ${t("required")}: ${levelName(r.level)} · <span dir="ltr">${r.points}/${r.max}</span></div>
      ${r.status === "met" ? "" : `<div>${sources(r.skill, r.level)}</div>`}</div>`).join("")}
  </details>`;
}

/* ---------- الوظائف والبحث ---------- */
function showJobs() {
  if (openJob) return showGap();
  const sectors = [...new Set(db.jobs.map(j => j.sector))];
  const me = student(), ranked = rankJobs(me, db.jobs);
  const stat = (value, text) => `<div class="stat"><b>${value}</b><span>${text}</span></div>`;
  $("main").innerHTML = `<section class="hero">
      <div class="avatar">${esc([...me.name.trim()][0])}</div>
      <div class="who"><h2>${t("hello")}${db.lang === "ar" ? "،" : ","} ${esc(me.name)}</h2><p>${esc(me.major)}</p></div>
    </section>
    <div class="stats">
      ${stat((ranked[0] ? ranked[0].score : 0) + "%", t("best"))}
      ${stat(Math.round(ranked.reduce((a, r) => a + r.score, 0) / (ranked.length || 1)) + "%", t("good"))}
      ${stat(me.skills.length, t("mySkills"))}
      ${stat(db.jobs.length, t("opportunities"))}
    </div>
    <div class="row toolbar">
      <input id="q" type="search" placeholder="${t("search")}" value="${esc(filters.q)}">
      <select id="fSector">${options([["", t("allSectors")], ...sectors.map(s => [s, label(SECTORS, s)])], filters.sector)}</select>
      <select id="fType">${options([["", t("allTypes")], ["job", t("job")], ["internship", t("internship")]], filters.type)}</select>
    </div><div class="grid" id="list"></div>`;
  $("q").oninput = e => { filters.q = e.target.value; showList(); };
  $("fSector").onchange = e => { filters.sector = e.target.value; showList(); };
  $("fType").onchange = e => { filters.type = e.target.value; showList(); };
  showList();
}

function showList() {
  const q = clean(filters.q).toLowerCase();
  const matches = rankJobs(student(), db.jobs).filter(({ job: j }) => {
    // نبحث في النص العربي والإنجليزي معاً
    const words = [j.title, j.titleAr || "", j.sector, j.location, t(j.type), j.type,
      ...[SECTORS, LOCATIONS].flatMap(list => list.filter(x => x[0] === j.sector || x[0] === j.location).flat()),
      ...j.skills.flatMap(s => [s.skill, ...(SKILLS.find(x => x[0] === s.skill) || [])])].join(" ").toLowerCase();
    return words.includes(q) && (!filters.sector || j.sector === filters.sector) && (!filters.type || j.type === filters.type);
  });
  $("list").innerHTML = matches.map(result => { const { job: j, score } = result; return `<div class="card job">
      <div class="job-head">
        <div><span class="badge type-${j.type}">${t(j.type)}</span><h3>${esc(jobTitle(j))}</h3>
          <p class="muted">${esc(label(SECTORS, j.sector))} · ${esc(label(LOCATIONS, j.location))}</p></div>
        ${ring(score)}
      </div>
      <p>${j.skills.map(s => `<span class="tag">${esc(label(SKILLS, s.skill))}</span>`).join("")}</p>
      ${jobDetails(result)}
      <button class="listen" data-say="${esc(`${jobTitle(j)}. ${label(LOCATIONS, j.location)}. ${score}%`)}">🔊 ${t("read")}</button>
      <button class="primary" data-open="${j.id}">${t("gap")}</button>
    </div>`; }).join("") || `<p>${t("noResults")}</p>`;
}

function showGap() {
  const result = evaluateJob(student(), db.jobs.find(j => j.id === openJob));
  const j = result.job;
  const group = status => {
    const rows = result.rows.filter(r => r.status === status);
    return `<div class="card"><h3><span class="tag ${status}">${t(status)} (${rows.length})</span></h3>` + (rows.length ?
      `<table><tr><th>${t("skill")}</th><th>${t("importance")}</th><th>${t("yours")}</th><th>${t("required")}</th><th>${t("points")}</th></tr>` +
      rows.map(r => `<tr><td>${esc(label(SKILLS, r.skill))}</td><td>${t(r.essential ? "essential" : "desirable")}</td>
        <td>${levelName(r.have)}</td><td>${levelName(r.level)}</td><td dir="ltr">${r.points} / ${r.max}</td></tr>`).join("") + "</table>"
      : `<p class="muted">${t("none")}</p>`) + "</div>";
  };
  $("main").innerHTML = `<button data-open="">${t("back")}</button>
    <div class="card" style="margin-top:12px"><h3>${esc(jobTitle(j))}</h3>
      <p class="muted">${esc(label(SECTORS, j.sector))} · ${esc(label(LOCATIONS, j.location))} · ${t(j.type)}</p>
      ${ring(result.score)}
      <p>${t("points")}: <span dir="ltr">${result.earned} / ${result.max}</span></p></div>
    ${group("met")}${group("below")}${group("missing")}`;
}

/* ---------- نموذج الطالب ونموذج صاحب العمل ---------- */
const blankSkill = () => ({ skill: "", level: 1, essential: true });
const blankJob = () => ({ kind: "job", title: "", sector: "", location: "", type: "", skills: [blankSkill()] });
const studentForm = s => ({ kind: "student", id: s.id, demo: !!s.demo, pin: "", name: s.name, major: s.major,
  skills: s.skills.map(x => ({ skill: label(SKILLS, x.skill), level: x.level })) });

// صف مستخدم واحد
function userRow(s, now) {
  const best = rankJobs(s, db.jobs)[0] || { score: 0 };
  return `<div class="user ${now ? "active" : ""}"><div class="avatar">${esc([...s.name.trim()][0])}</div>
    <div class="who"><b>${esc(s.name)}</b><span class="muted">${esc(s.major)}</span></div>
    <span class="tag ${best.score >= 70 ? "met" : best.score >= 40 ? "below" : "missing"}" title="${t("best1")}">${best.score}%</span>
    ${now ? `<span class="tag met">${t("active")}</span>` : `<button type="button" data-switch="${esc(s.id)}">${t("switchTo")}</button>`}</div>`;
}

// الحساب العادي خاص: لا نعرض غيره. الحسابات التجريبية فقط يمكن التنقل بينها
function usersCard() {
  const me = student();
  if (!me.demo) return `<div class="card" id="users"><h3>🔒 ${t("myAccount")}</h3><p class="muted">${t("private")}</p>
    <div class="users">${userRow(me, true)}</div><div class="row"><button type="button" data-signout>🚪 ${t("signOut")}</button></div></div>`;
  return `<div class="card" id="users"><h3>🧪 ${t("demoAccounts")}</h3><p class="muted">${t("demoHint")}</p>
    <div class="users">${db.students.filter(s => s.demo).map(s => userRow(s, s.id === db.current)).join("")}</div>
    <div class="row"><button type="button" class="primary" data-new>➕ ${t("newDemo")}</button>
      <button type="button" data-quick>⚡ ${t("quickUser")}</button>
      <button type="button" data-signout>🚪 ${t("exitDemo")}</button></div></div>`;
}

// شاشة الدخول: تسجيل دخول بالاسم والرمز، أو حساب تجريبي للإرشاد
const loginCard = () => `<div class="card"><h3>🔑 ${t("signIn")}</h3>
  ${db.students.some(s => !s.demo) ? `<form id="loginForm" class="row"><input id="lname" placeholder="${t("name")}" autocomplete="off">
    <input id="lpin" type="password" inputmode="numeric" maxlength="4" placeholder="${t("pin")}" autocomplete="off"><button class="primary">${t("signIn")}</button></form><br>` : ""}
  <b>🧪 ${t("demoTitle")}</b><p class="muted">${t("demoHint")}</p>
  <div class="users">${db.students.filter(s => s.demo).map(s =>
    `<button type="button" class="user" data-login="${esc(s.id)}"><div class="avatar">${esc([...s.name.trim()][0])}</div>
      <div class="who"><b>${esc(s.name)}</b><span class="muted">${esc(s.major)}</span></div><span class="tag below">${t("demoTag")}</span></button>`).join("")}</div></div>`;

// يدخل الطالب ويفتح صفحة الوظائف
function enterAs(id) {
  db.current = id; db.onboarded = true; db.signedOut = false; editing = null; view = "jobs";
  save(); render(); window.scrollTo(0, 0); notify(`${t("welcomeBack")} ${student().name}`);
}
function doLogin() {
  const name = clean($("lname").value).toLowerCase(), pin = $("lpin").value;
  const s = db.students.find(x => !x.demo && clean(x.name).toLowerCase() === name && (!x.pin || x.pin === hashPin(x.id + ":" + pin)));
  if (!s) return notify(t("wrongLogin"), true);
  enterAs(s.id);
}

function showForm() {
  const setup = !db.onboarded;
  const isJob = !setup && view === "employer";
  if (!editing || (editing.kind === "job") !== isJob)
    editing = isJob ? blankJob() : setup ? { kind: "student", demo: false, pin: "", name: "", major: "", skills: [] } : studentForm(student());
  const f = editing;
  const input = (key, list) => `<div><label>${t(key)}</label><input data-field="${key}" value="${esc(f[key])}" ${list ? `list="${list}"` : ""}></div>`;
  const rows = f.skills.map((s, i) => `<div class="row skill-row">
      <input data-row="${i}" data-key="skill" list="skillList" placeholder="${t("skill")}" value="${esc(s.skill)}">
      <select data-row="${i}" data-key="level" aria-label="${t("level")}">${options(LEVELS.map((l, n) => [n + 1, l[li()]]), s.level)}</select>
      ${isJob ? `<select data-row="${i}" data-key="essential">${options([[true, t("essential")], [false, t("desirable")]], s.essential)}</select>` : ""}
      <button type="button" class="danger" data-remove="${i}">✕</button></div>`).join("");
  // مهارات سوق العمل مرتبة حسب عدد الوظائف التي تطلبها
  const demand = {};
  db.jobs.forEach(j => j.skills.forEach(r => demand[r.skill] = (demand[r.skill] || 0) + 1));
  const chosen = new Set(f.skills.map(s => canon(SKILLS, s.skill).toLowerCase()));
  const picker = `<p class="muted">${t("market")}</p><input type="search" id="skillFilter" placeholder="${t("filterSkills")}"><div class="picker">${[...new Set([...SKILLS.map(s => s[0]), ...Object.keys(demand)])].sort((a, b) => (demand[b] || 0) - (demand[a] || 0)).map(k =>
      `<button type="button" data-pick="${esc(k)}" class="pick ${chosen.has(k.toLowerCase()) ? "active" : ""}">${esc(label(SKILLS, k))}</button>`).join("")}</div>
    <div class="row skill-row"><input id="custom" list="skillList" placeholder="${t("custom")}"><button type="button" data-custom>${t("add")}</button></div>`;
  $("main").innerHTML = `${setup ? `<div class="hero"><div class="who"><h2>👋 ${t("setupTitle")}</h2><p>${t("setupText")}</p></div></div>${loginCard()}` : ""}
  ${!setup && !isJob ? usersCard() : ""}
  <form class="card" id="form">${setup ? `<h3>➕ ${t("create")}</h3>` : !isJob ? `<h3>${f.id ? "✏️ " + t("editUser") : "➕ " + t("newUser")}</h3>` : ""}
      <div class="fields">${isJob
        ? input("title") + input("sector", "sectorList") + input("location", "locationList") +
          `<div><label>${t("type")}</label><select data-field="type">${options([["", t("choose")], ["job", t("job")], ["internship", t("internship")]], f.type)}</select></div>`
        : input("name") + input("major", "majorList") + (f.demo ? "" : `<div><label>${t("pin")}</label><input data-field="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="new-password" placeholder="${f.id ? t("pinKeep") : "••••"}" value="${esc(f.pin || "")}"></div>`)}</div>
      <label>${t("skills")}</label>${isJob ? "" : picker}${rows}
      ${isJob ? `<p><button type="button" data-add>${t("addSkill")}</button></p>` : ""}
      ${setup ? `<label>${t("colors")}</label>${themePicker()}<br>` : ""}
      <div class="row"><button class="primary">${t(setup ? "start" : isJob ? "publish" : "save")}</button>
      ${setup || isJob ? "" : `
        ${f.id && (!f.demo || db.students.filter(x => x.demo).length > 1) ? `<button type="button" class="danger" data-delete>${t("del")}</button>` : ""}
        <button type="button" data-reset>${t("reset")}</button>`}</div>
    </form>
  ${!setup && !isJob && student().certs?.length ? `<div class="card"><h3>🎓 ${t("certs")}</h3><div class="row">${student().certs.map(c =>
    `<figure><img class="cert" src="${c.img}" alt="${esc(label(SKILLS, c.skill))}"><figcaption>${esc(label(SKILLS, c.skill))}</figcaption></figure>`).join("")}</div></div>` : ""}`;
}

// ترجع رسالة الخطأ، أو قائمة المهارات الموحدة إذا كان كل شيء سليماً
function validate(f) {
  const fields = f.kind === "job" ? ["title", "sector", "location", "type"] : ["name", "major"];
  if (fields.some(k => !clean(f[k]))) return { error: t("errFields") };
  if (!f.skills.length || f.skills.some(s => !clean(s.skill))) return { error: t("errSkill") };
  if (f.kind === "student" && !f.demo) {
    if ((!f.id || f.pin) && !/^\d{4}$/.test(f.pin || "")) return { error: t("errPin") };
    if (db.students.some(x => !x.demo && x.id !== f.id && clean(x.name).toLowerCase() === clean(f.name).toLowerCase())) return { error: t("errName") };
  }
  const skills = f.skills.map(s => ({ ...s, skill: canon(SKILLS, s.skill) }));
  if (new Set(skills.map(s => s.skill.toLowerCase())).size !== skills.length) return { error: t("errDup") };
  if (f.kind === "job" && !skills.some(s => s.essential)) return { error: t("errEssential") };
  return { skills };
}

function submitForm() {
  const f = editing;
  const { error, skills } = validate(f);
  if (error) return notify(error, true);
  if (f.kind === "job") {
    const newJob = { id: "j" + Date.now(), title: clean(f.title), sector: canon(SECTORS, f.sector),
      location: canon(LOCATIONS, f.location), type: f.type, skills };
    db.jobs.push(newJob);
    editing = null; view = "jobs"; openJob = newJob.id; // نفتح تقرير الوظيفة الجديدة فوراً
    save(); render();
    notify(`${t("added")} ${student().name}: ${evaluateJob(student(), newJob).score}%`);
  } else {
    const id = f.id || "s" + Date.now();
    const data = { id, name: clean(f.name), major: clean(f.major), skills, demo: !!f.demo };
    if (!f.demo && f.pin) data.pin = hashPin(id + ":" + f.pin);
    const i = db.students.findIndex(s => s.id === data.id);
    if (i >= 0) db.students[i] = { ...db.students[i], ...data }; else db.students.push(data);
    db.current = data.id; editing = null;
    const first = !db.onboarded;
    if (first) { db.onboarded = true; db.signedOut = false; view = "jobs"; }
    if (i < 0 && !first) view = "jobs"; // مستخدم جديد: نعرض نتائجه مباشرة
    save(); render(); window.scrollTo(0, 0);
    notify(first ? `${t("hello")} ${data.name} 🎉` : i < 0 ? `${t("userAdded")}: ${data.name}` : t("saved"));
  }
}

/* ---------- الأحداث ---------- */
$("studentSelect").onchange = e => { if (!student().demo || !db.students.find(x => x.id === e.target.value)?.demo) return; db.current = e.target.value; editing = null; notify(); save(); render(); };
$("langBtn").onclick = () => { db.lang = db.lang === "ar" ? "en" : "ar"; notify(); save(); render(); };
$("darkBtn").onclick = () => { db.dark = !db.dark; save(); render(); };
// في الهاتف: الضغط خارج القائمة يغلقها
document.querySelector(".content").addEventListener("click", () => { if (innerWidth <= 800) document.body.classList.remove("menu"); });
$("menuBtn").onclick = () => document.body.classList.toggle("menu");
$("side").onclick = e => {
  if (!e.target.dataset.view) return;
  view = e.target.dataset.view; openJob = null; editing = null; notify(); render();
  if (innerWidth <= 800) document.body.classList.remove("menu");
};
document.addEventListener("click", e => {
  const theme = e.target.dataset.themePick;
  if (theme) { db.theme = theme; save(); render(); }
});
$("side").addEventListener("change", e => {
  const k = e.target.dataset.access;
  if (k) { db.access[k] = e.target.checked; save(); render(); }
});
$("main").addEventListener("change", e => { if (e.target.id === "image") addImage(e.target.files[0]); });
// نتذكر البطاقات المفتوحة حتى لا تنغلق عند إعادة الرسم
$("main").addEventListener("toggle", e => {
  const id = e.target.dataset.job;
  if (id) e.target.open ? opened.add(id) : opened.delete(id);
}, true);
// نحفظ كل ما يُكتب في النموذج داخل editing حتى لا يضيع عند إعادة الرسم
$("main").addEventListener("input", e => {
  if (e.target.id === "skillFilter") {
    const q = norm(e.target.value);
    document.querySelectorAll("[data-pick]").forEach(b => b.hidden = !norm(b.dataset.pick + " " + b.textContent).includes(q));
  }
  const d = e.target.dataset;
  if (d.field) editing[d.field] = e.target.value;
  if (d.key) editing.skills[d.row][d.key] =
    d.key === "level" ? Number(e.target.value) : d.key === "essential" ? e.target.value === "true" : e.target.value;
});
$("main").addEventListener("submit", e => {
  e.preventDefault();
  if (e.target.id === "chatForm") sendMessage($("question").value);
  else if (e.target.id === "loginForm") doLogin();
  else submitForm();
});
$("main").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if ("say" in d) speak(d.say);
  if ("mic" in d) listen();
  if ("cert" in d) saveCertificate();
  if ("ask" in d) sendMessage(d.ask);
  if ("clear" in d) { db.chats[student().id] = []; save(); render(); }
  if ("open" in d) { openJob = d.open || null; notify(); render(); window.scrollTo(0, 0); }
  if ("raise" in d) raiseSkill(d.raise);
  if ("pick" in d || "custom" in d) {
    const name = canon(SKILLS, "pick" in d ? d.pick : $("custom").value);
    if (!name) return;
    const i = editing.skills.findIndex(s => same(canon(SKILLS, s.skill), name));
    if (i < 0) editing.skills.push({ skill: label(SKILLS, name), level: 1 });
    else if ("pick" in d) editing.skills.splice(i, 1);
    render();
  }
  if ("add" in d) { editing.skills.push(blankSkill()); render(); }
  if ("remove" in d) { editing.skills.splice(Number(d.remove), 1); render(); }
  if ("new" in d) { editing = { kind: "student", demo: true, pin: "", name: "", major: "", skills: [] }; notify(); render(); $("form").scrollIntoView({ behavior: "smooth" }); $("form").querySelector("input").focus(); }
  if ("switch" in d && student().demo && db.students.find(x => x.id === d.switch)?.demo) { db.current = d.switch; editing = null; save(); render(); notify(`${t("switched")} ${student().name}`); window.scrollTo(0, 0); }
  if ("quick" in d && student().demo) {
    const p = PERSONAS.find(x => !db.students.some(s => s.name === x.name));
    if (!p) return notify(t("noMoreDemo"), true);
    db.students.push({ id: "s" + Date.now(), demo: true, name: p.name, major: p.major, skills: JSON.parse(JSON.stringify(p.skills)) });
    db.current = db.students[db.students.length - 1].id; editing = null; view = "jobs";
    save(); render(); window.scrollTo(0, 0); notify(`${t("userAdded")}: ${p.name}`);
  }
  if ("signout" in d) { db.onboarded = false; db.signedOut = true; editing = null; view = "jobs"; save(); render(); notify(); }
  if ("login" in d && db.students.find(x => x.id === d.login)?.demo) enterAs(d.login);
  if ("delete" in d && confirm(t("confirm"))) {
    const wasDemo = student().demo;
    db.students = db.students.filter(s => s.id !== editing.id);
    delete db.chats[editing.id];
    db.current = (db.students.find(s => s.demo) || db.students[0]).id; editing = null;
    if (!wasDemo) { db.onboarded = false; db.signedOut = true; view = "jobs"; } // حذف الحساب العادي يرجعك لشاشة الدخول
    save(); render();
  }
  if ("reset" in d && confirm(t("confirm"))) { db = { ...fresh(), lang: db.lang, theme: db.theme, dark: db.dark }; editing = null; save(); render(); }
});

render();
// إذا دخل الطالب من قبل نرحب به مباشرة بدون إعادة التسجيل
if (returning) {
  const when = returning.last ? new Date(returning.last).toLocaleString(db.lang === "ar" ? "ar-OM" : "en-GB", { dateStyle: "medium", timeStyle: "short" }) : "";
  save();
  notify(`${t("welcomeBack")} ${returning.name} 👋${when ? " · " + t("lastVisit") + ": " + when : ""}`);
}
