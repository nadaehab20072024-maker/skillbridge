// الواجهة وحفظ البيانات
const T = {
  en: { hello:"Welcome", best:"Best match", good:"Average match", mySkills:"Your skills", opportunities:"Opportunities", tagline:"Matching Omani students with jobs and internships", jobs:"Job matches", top:"Top 3 skills", profile:"Student profile", employer:"Post a job",
    search:"Search by keyword", allSectors:"All sectors", allTypes:"All types", job:"Job", internship:"Internship", gap:"Skill gap report", back:"Back",
    met:"Met", below:"Below level", missing:"Missing", essential:"Essential", desirable:"Desirable", skill:"Skill", status:"Status", required:"Required", yours:"Your level",
    importance:"Importance", points:"Points", none:"None", noResults:"No results", gain:"extra points", inJobs:"Jobs", reach:"Reach", now:"now", learn:"Learn",
    allMet:"You meet every requirement in every job.", name:"Name", major:"Major", title:"Job title", sector:"Sector", location:"Location", type:"Type",
    skills:"Skills", level:"Level", addSkill:"+ Add skill", save:"Save", addStudent:"+ New student", del:"Delete", publish:"Publish job", choose:"Choose…",
    errFields:"Please fill in every field.", errSkill:"Add at least one skill and leave no skill name empty.", errDup:"The same skill is listed twice.",
    errEssential:"At least one Essential skill is required.", saved:"Saved.", added:"Job added. Match for", reset:"Reset demo data", confirm:"Are you sure?",
    noSave:"The browser blocked saving. Data will be lost on refresh." },
  ar: { hello:"مرحباً", best:"أعلى تطابق", good:"متوسط التطابق", mySkills:"مهاراتك", opportunities:"الفرص المتاحة", tagline:"نربط الطلاب العُمانيين بالوظائف وفرص التدريب", jobs:"الوظائف المناسبة", top:"أهم 3 مهارات", profile:"ملف الطالب", employer:"إضافة وظيفة",
    search:"ابحث بكلمة مفتاحية", allSectors:"كل القطاعات", allTypes:"كل الأنواع", job:"وظيفة", internship:"تدريب", gap:"تقرير فجوة المهارات", back:"رجوع",
    met:"مستوفاة", below:"أقل من المستوى", missing:"مفقودة", essential:"أساسية", desirable:"مرغوبة", skill:"المهارة", status:"الحالة", required:"المطلوب", yours:"مستواك",
    importance:"التصنيف", points:"النقاط", none:"لا يوجد", noResults:"لا توجد نتائج", gain:"نقاط إضافية", inJobs:"عدد الوظائف", reach:"الوصول إلى", now:"الحالي", learn:"تعلّم",
    allMet:"أنت تستوفي جميع متطلبات كل الوظائف.", name:"الاسم", major:"التخصص", title:"المسمى الوظيفي", sector:"القطاع", location:"الموقع", type:"النوع",
    skills:"المهارات", level:"المستوى", addSkill:"+ إضافة مهارة", save:"حفظ", addStudent:"+ طالب جديد", del:"حذف", publish:"نشر الوظيفة", choose:"اختر…",
    errFields:"يرجى تعبئة جميع الحقول.", errSkill:"أضف مهارة واحدة على الأقل ولا تترك اسم مهارة فارغاً.", errDup:"المهارة نفسها مكررة.",
    errEssential:"يجب وجود مهارة أساسية واحدة على الأقل.", saved:"تم الحفظ.", added:"تمت إضافة الوظيفة. نسبة تطابق", reset:"استعادة البيانات التجريبية", confirm:"هل أنت متأكد؟",
    noSave:"المتصفح منع الحفظ، ستضيع البيانات عند تحديث الصفحة." }
};

const KEY = "skillbridge-v1";
const $ = id => document.getElementById(id);
const fresh = () => ({ ...JSON.parse(JSON.stringify(SEED)), current: "s1", lang: "ar" });

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || fresh(); }
  catch { return fresh(); }
}
let db = load();
let view = "jobs", openJob = null, editing = null; // editing = النموذج المفتوح حالياً
const filters = { q: "", sector: "", type: "" };

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(db)); }
  catch { notify(t("noSave"), true); }
}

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
  document.documentElement.lang = db.lang;
  document.documentElement.dir = db.lang === "ar" ? "rtl" : "ltr";
  $("tagline").textContent = t("tagline");
  $("langBtn").textContent = db.lang === "ar" ? "English" : "العربية";
  $("studentSelect").innerHTML = options(db.students.map(s => [s.id, s.name]), student().id);
  $("tabs").innerHTML = ["jobs", "top", "profile", "employer"].map(v =>
    `<button data-view="${v}" class="${v === view ? "active" : ""}">${t(v)}</button>`).join("");
  $("skillList").innerHTML = SKILLS.map(s => `<option value="${esc(s[li()])}">`).join("");
  $("sectorList").innerHTML = SECTORS.map(s => `<option value="${esc(s[li()])}">`).join("");
  $("locationList").innerHTML = LOCATIONS.map(s => `<option value="${esc(s[li()])}">`).join("");
  ({ jobs: showJobs, top: showTop, profile: showForm, employer: showForm })[view]();
}

/* ---------- الوظائف والبحث ---------- */
function showJobs() {
  if (openJob) return showGap();
  const sectors = [...new Set(db.jobs.map(j => j.sector))];
  const me = student(), ranked = rankJobs(me, db.jobs);
  const stat = (value, text) => `<div class="stat"><b>${value}</b><span>${text}</span></div>`;
  $("main").innerHTML = `<section class="hero">
      <div class="avatar">${esc([...me.name.trim()][0])}</div>
      <div class="who"><h2>${t("hello")}${db.lang === "ar" ? "،" : ","} ${esc(me.name)}</h2><p>${esc(me.major)}</p>
        <p>${me.skills.map(s => `<span class="chip">${esc(label(SKILLS, s.skill))} · ${levelName(s.level)}</span>`).join("")}</p></div>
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
  $("list").innerHTML = matches.map(({ job: j, score }) => `<div class="card job">
      <div class="job-head">
        <div><span class="badge type-${j.type}">${t(j.type)}</span><h3>${esc(jobTitle(j))}</h3>
          <p class="muted">${esc(label(SECTORS, j.sector))} · ${esc(label(LOCATIONS, j.location))}</p></div>
        ${ring(score)}
      </div>
      <p>${j.skills.map(s => `<span class="tag">${esc(label(SKILLS, s.skill))}</span>`).join("")}</p>
      <button class="primary" data-open="${j.id}">${t("gap")}</button>
    </div>`).join("") || `<p>${t("noResults")}</p>`;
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

/* ---------- أهم 3 مهارات ---------- */
function showTop() {
  const list = topSkills(student(), db.jobs);
  $("main").innerHTML = list.map((s, i) => {
    const course = COURSES[s.skill] || ["Coursera", "https://www.coursera.org/search?query=" + encodeURIComponent(s.skill)];
    return `<div class="card"><h3>${i + 1}. ${esc(label(SKILLS, s.skill))}</h3>
      <p><span class="tag met" dir="auto">+${s.gain} ${t("gain")}</span><span class="tag">${t("inJobs")}: ${s.jobs}</span></p>
      <p>${t("now")}: ${levelName(s.have)} · ${t("reach")}: <b>${levelName(s.target)}</b></p>
      <p>${t("learn")}: <a href="${course[1]}" target="_blank" rel="noopener">${esc(course[0])}</a></p></div>`;
  }).join("") || `<div class="card">${t("allMet")}</div>`;
}

/* ---------- نموذج الطالب ونموذج صاحب العمل ---------- */
const blankSkill = () => ({ skill: "", level: 1, essential: true });
const blankJob = () => ({ kind: "job", title: "", sector: "", location: "", type: "", skills: [blankSkill()] });
const studentForm = s => ({ kind: "student", id: s.id, name: s.name, major: s.major,
  skills: s.skills.map(x => ({ skill: label(SKILLS, x.skill), level: x.level })) });

function showForm() {
  const isJob = view === "employer";
  if (!editing || (editing.kind === "job") !== isJob) editing = isJob ? blankJob() : studentForm(student());
  const f = editing;
  const input = (key, list) => `<div><label>${t(key)}</label><input data-field="${key}" value="${esc(f[key])}" ${list ? `list="${list}"` : ""}></div>`;
  const rows = f.skills.map((s, i) => `<div class="row skill-row">
      <input data-row="${i}" data-key="skill" list="skillList" placeholder="${t("skill")}" value="${esc(s.skill)}">
      <select data-row="${i}" data-key="level" aria-label="${t("level")}">${options(LEVELS.map((l, n) => [n + 1, l[li()]]), s.level)}</select>
      ${isJob ? `<select data-row="${i}" data-key="essential">${options([[true, t("essential")], [false, t("desirable")]], s.essential)}</select>` : ""}
      <button type="button" class="danger" data-remove="${i}">✕</button></div>`).join("");
  $("main").innerHTML = `<form class="card" id="form">
      <div class="fields">${isJob
        ? input("title") + input("sector", "sectorList") + input("location", "locationList") +
          `<div><label>${t("type")}</label><select data-field="type">${options([["", t("choose")], ["job", t("job")], ["internship", t("internship")]], f.type)}</select></div>`
        : input("name") + input("major")}</div>
      <label>${t("skills")}</label>${rows}
      <p><button type="button" data-add>${t("addSkill")}</button></p>
      <div class="row"><button class="primary">${t(isJob ? "publish" : "save")}</button>
      ${isJob ? "" : `<button type="button" data-new>${t("addStudent")}</button>
        ${f.id && db.students.length > 1 ? `<button type="button" class="danger" data-delete>${t("del")}</button>` : ""}
        <button type="button" data-reset>${t("reset")}</button>`}</div>
    </form>`;
}

// ترجع رسالة الخطأ، أو قائمة المهارات الموحدة إذا كان كل شيء سليماً
function validate(f) {
  const fields = f.kind === "job" ? ["title", "sector", "location", "type"] : ["name", "major"];
  if (fields.some(k => !clean(f[k]))) return { error: t("errFields") };
  if (!f.skills.length || f.skills.some(s => !clean(s.skill))) return { error: t("errSkill") };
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
    const data = { id: f.id || "s" + Date.now(), name: clean(f.name), major: clean(f.major), skills };
    const i = db.students.findIndex(s => s.id === data.id);
    if (i >= 0) db.students[i] = data; else db.students.push(data);
    db.current = data.id; editing = null;
    save(); render(); notify(t("saved"));
  }
}

/* ---------- الأحداث ---------- */
$("studentSelect").onchange = e => { db.current = e.target.value; editing = null; notify(); save(); render(); };
$("langBtn").onclick = () => { db.lang = db.lang === "ar" ? "en" : "ar"; notify(); save(); render(); };
$("tabs").onclick = e => {
  if (!e.target.dataset.view) return;
  view = e.target.dataset.view; openJob = null; editing = null; notify(); render();
};
// نحفظ كل ما يُكتب في النموذج داخل editing حتى لا يضيع عند إعادة الرسم
$("main").addEventListener("input", e => {
  const d = e.target.dataset;
  if (d.field) editing[d.field] = e.target.value;
  if (d.key) editing.skills[d.row][d.key] =
    d.key === "level" ? Number(e.target.value) : d.key === "essential" ? e.target.value === "true" : e.target.value;
});
$("main").addEventListener("submit", e => { e.preventDefault(); submitForm(); });
$("main").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if ("open" in d) { openJob = d.open || null; notify(); render(); window.scrollTo(0, 0); }
  if ("add" in d) { editing.skills.push(blankSkill()); render(); }
  if ("remove" in d) { editing.skills.splice(Number(d.remove), 1); render(); }
  if ("new" in d) { editing = { kind: "student", name: "", major: "", skills: [blankSkill()] }; notify(); render(); }
  if ("delete" in d && confirm(t("confirm"))) {
    db.students = db.students.filter(s => s.id !== editing.id);
    db.current = db.students[0].id; editing = null; save(); render();
  }
  if ("reset" in d && confirm(t("confirm"))) { db = { ...fresh(), lang: db.lang }; editing = null; save(); render(); }
});

render();
