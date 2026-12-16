// المساعد الذكي: يرسل ملف الطالب ونتائجه إلى Gemini، وبدون مفتاح يرد رداً آلياً بسيطاً
const MODELS = ["gemini-3.8-flash", "gemini-3.5-flash-lite"]; // الثاني احتياطي
let waiting = false;

const getKey = () => { try { return sessionStorage.getItem("gkey") || ""; } catch { return ""; } };
const chat = () => db.chats[student().id] || (db.chats[student().id] = []);

// ما يعرفه المساعد عن الطالب (بدون اسمه)
function context() {
  const me = student();
  const lv = n => n ? LEVELS[n - 1][0] : "none";
  return `You are a career coach inside SkillBridge Oman, an app matching Omani students to jobs.
Base every answer on the student's data below. Give practical steps, trusted learning sources, and help with problems in their courses.
Never invent job openings or change the scores. Reply in ${db.lang === "ar" ? "Arabic" : "English"} unless the student writes in another language. Be concise.
Major: ${me.major}
Skills: ${me.skills.map(s => `${s.skill} (${lv(s.level)})`).join(", ")}
Jobs ranked by weighted match:
${rankJobs(me, db.jobs).map(r => `- ${r.job.title} [${r.job.sector}, ${r.job.type}] ${r.score}%: gaps: ${r.rows.filter(x => x.status !== "met").map(x => `${x.skill} needs ${lv(x.level)}, has ${lv(x.have)}`).join("; ") || "none"}`).join("\n")}
Top skills to learn: ${topSkills(me, db.jobs).map(s => `${s.skill} (+${s.gain} points)`).join(", ") || "none"}`;
}

/* ===== وكيل SkillBridge: يعمل داخل التطبيق بقواعد واضحة وبيانات الطالب، بدون إنترنت ===== */
let lastSkill = null, pendingImage = null;

// توحيد الكتابة العربية والإنجليزية قبل المقارنة
const norm = s => String(s).toLowerCase().replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[\u064B-\u0652]/g, "");

function hasWord(text, word) {
  const w = norm(word);
  if (/[\u0600-\u06FF]/.test(w)) return text.includes(w);
  return new RegExp("(^|[^a-z])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "($|[^a-z])").test(text);
}

function findSkill(q) {
  const known = [...SKILLS, ...db.jobs.flatMap(j => j.skills.map(s => [s.skill, s.skill]))];
  return known.flatMap(([en, ar]) => [[en, en], [ar, en]]).sort((a, b) => b[0].length - a[0].length)
    .find(([name]) => hasWord(q, name))?.[1];
}

const sourceLink = skill => (COURSES[skill] || ["", "https://www.coursera.org/search?query=" + encodeURIComponent(skill)])[1];

function agentReply(question) {
  const q = norm(question), me = student(), ar = db.lang === "ar";
  const say = (a, e) => ar ? a : e;
  const is = words => new RegExp(norm(words)).test(q);
  const ranked = rankJobs(me, db.jobs), gaps = topSkills(me, db.jobs, 1000);
  const found = findSkill(q);
  if (found) lastSkill = found;

  // أوامر التنقل (مفيدة مع الصوت)
  if (is("^ *(افتح|اذهب|open|go to)")) {
    const target = is("ملف|profile") ? "profile" : is("وظا|تدريب|job") ? "jobs" : is("قوه|ضعف|تحليل|gap|analysis") ? "analysis" : null;
    if (target) { setTimeout(() => { view = target; openJob = null; editing = null; render(); }, 600); return say("حسناً، أفتح ", "Opening ") + t(target); }
  }
  // تحديث المهارات من المحادثة
  if (found && is("خلصت|انهيت|اكملت|اضف|ارفع|finished|completed|add |raise")) {
    setTimeout(() => raiseSkill(found), 300);
    return say(`سأرفع مستواك في ${label(SKILLS, found)} درجة واحدة بعد تأكيدك.`, `I will raise your ${found} level by one after you confirm.`);
  }
  // مشكلة في كورس
  if (is("مشكل|صعب|ما فهمت|مافهمت|ما افهم|علقت|خطا|stuck|error|problem|difficult|understand")) {
    const name = lastSkill ? label(SKILLS, lastSkill) : say("هذا الموضوع", "this topic");
    return say(`لنحلها خطوة بخطوة في ${name}:\n1. حدد الجزء الذي توقفت عنده بجملة واحدة.\n2. إن ظهرت رسالة خطأ فانسخها كما هي وابحث عنها.\n3. ارجع للدرس السابق وطبّق مثالاً أصغر.\n4. اشرح ما فهمته بصوت عالٍ، ومكان التعثر هو ما تحتاج مراجعته.\n5. إذا استمرت المشكلة فاسأل أستاذك أو منتدى الكورس.`,
      `Let's solve it step by step (${name}):\n1. Describe where you got stuck in one sentence.\n2. Copy the exact error message and search for it.\n3. Go back one lesson and try a smaller example.\n4. Explain it aloud to find the unclear part.\n5. Still stuck? Ask your lecturer or the course forum.`) +
      (lastSkill ? "\n" + sourceLink(lastSkill) : "");
  }
  // وظيفة محددة
  const named = ranked.find(r => q.includes(norm(r.job.title)) || (r.job.titleAr && q.includes(norm(r.job.titleAr))));
  if (named) {
    const missing = named.rows.filter(r => r.status !== "met");
    return `${jobTitle(named.job)}: ${named.score}% (${named.earned}/${named.max})\n` + (missing.map(r =>
      `• ${label(SKILLS, r.skill)}: ${levelName(r.have)} → ${levelName(r.level)}  ${sourceLink(r.skill)}`).join("\n") || say("أنت مستوفٍ لكل المتطلبات.", "You meet every requirement."));
  }
  if (is("كيف تحسب|نقاط التطابق|النسبه|score|calculat")) return t("how");
  if (is("ضعف|ينقص|ناقص|weak|missing|gap")) return gaps.length ? say("أهم نقاط ضعفك:\n", "Your biggest gaps:\n") +
    gaps.slice(0, 5).map((s, i) => `${i + 1}. ${label(SKILLS, s.skill)} (+${s.gain})`).join("\n") : t("allMet");
  if (is("قوه|قوتي|strength|strong|good at")) {
    const good = strengths(me, db.jobs);
    return good.length ? say("نقاط قوتك:\n", "Your strengths:\n") + good.map(s => `• ${label(SKILLS, s.skill)} - ${levelName(s.level)}`).join("\n") : say("لم تستوفِ متطلباً بعد. ابدأ بأول مهارة في خطتك.", "No requirement met yet. Start with your first gap.");
  }
  if (is("وظيف|تدريب|انسب|job|intern|suit")) return say("أنسب 3 فرص لك:\n", "Your top 3 matches:\n") +
    ranked.slice(0, 3).map((r, i) => `${i + 1}. ${jobTitle(r.job)} - ${r.score}%`).join("\n");
  // مهارة محددة أو متابعة الحديث عنها
  const skill = found || (is("اتعلمها|كورس|مصدر|خطه لها|learn it|course|source") ? lastSkill : null);
  if (skill) {
    const mine = me.skills.find(s => same(s.skill, skill));
    const wanting = db.jobs.filter(j => j.skills.some(r => same(r.skill, skill))).map(jobTitle);
    return `${label(SKILLS, skill)}: ${say("مستواك", "your level")} ${levelName(mine?.level)}\n${say("تطلبها", "Required by")}: ${wanting.slice(0, 4).join("، ") || t("none")}\n${say("المصدر", "Source")}: ${sourceLink(skill)}\n${say("طبّق ما تتعلمه في مشروع صغير، ثم قل لي: خلصت", "Practise with a small project, then tell me: finished")} ${label(SKILLS, skill)}`;
  }
  if (is("اتعلم|خطه|ابدا|نصيح|اطور|learn|plan|first|advice|improve")) {
    if (!gaps.length) return t("allMet");
    return say("خطتك المقترحة:\n", "Your suggested plan:\n") + gaps.slice(0, 3).map((s, i) =>
      `${say("المرحلة", "Stage")} ${i + 1}: ${label(SKILLS, s.skill)} → ${levelName(s.target)} (+${s.gain})\n${sourceLink(s.skill)}`).join("\n");
  }
  if (is("سيره|مقابله|cv|resume|interview")) return say("للسيرة والمقابلة:\n• ضع أقوى مهاراتك أولاً مع مشروع يثبت كل واحدة.\n• جهّز مثالاً حقيقياً عن العمل الجماعي وحل مشكلة.\n• اربط إجابتك بمتطلبات الوظيفة نفسها.", "CV and interview:\n• Lead with your strongest skills, each with a project.\n• Prepare a real teamwork and problem-solving example.\n• Tie your answers to the job requirements.");
  return say(`أهلاً ${me.name}. أنا وكيل SkillBridge وأعرف ملفك. اسألني مثلاً:\n• ما نقاط ضعفي؟\n• ما أنسب وظيفة لي؟\n• كيف أتعلم SQL؟\n• عندي مشكلة في الكورس\n• خلصت كورس إكسل`,
    `Hi ${me.name}. I am the SkillBridge agent and I know your profile. Try:\n• What are my weak points?\n• Which job suits me?\n• How do I learn SQL?\n• I am stuck in my course\n• I finished an Excel course`);
}

/* ===== الصوت ===== */
function speak(text) {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/https?:\/\/\S+/g, ""));
  u.lang = db.lang === "ar" ? "ar-SA" : "en-US";
  speechSynthesis.speak(u);
}

function listen() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) return notify(t("noMic"), true);
  const r = new Recognition();
  r.lang = db.lang === "ar" ? "ar-OM" : "en-US";
  r.onresult = e => { notify(); sendMessage(e.results[0][0].transcript); };
  r.onerror = () => notify(t("noMic"), true);
  notify(t("listening"));
  r.start();
}

/* ===== الصور والشهادات ===== */
// نصغّر الصورة قبل حفظها حتى لا تمتلئ الذاكرة
function addImage(file) {
  if (!file) return;
  const img = new Image();
  img.onload = () => {
    const k = Math.min(1, 700 / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = img.width * k; c.height = img.height * k;
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(img.src);
    pendingImage = c.toDataURL("image/jpeg", 0.7);
    render();
  };
  img.src = URL.createObjectURL(file);
}

function saveCertificate() {
  const me = student(), skill = $("certSkill").value;
  (me.certs || (me.certs = [])).push({ skill, img: pendingImage });
  chat().push({ me: true, text: "🎓 " + label(SKILLS, skill), img: pendingImage }, { text: t("certSaved") });
  pendingImage = null; save(); render();
  raiseSkill(skill); // يسأل الطالب قبل رفع المستوى
}

async function askGemini(history) {
  let error;
  for (const model of MODELS) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": getKey() },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: context() }] },
          contents: history.slice(-10).map(m => ({ role: m.me ? "user" : "model",
            parts: [{ text: m.text }, ...(m.img ? [{ inlineData: { mimeType: "image/jpeg", data: m.img.split(",")[1] } }] : [])] }))
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message || res.status);
      const text = (data.candidates?.[0]?.content?.parts || []).map(p => p.text || "").join("");
      if (!text) throw new Error("empty reply");
      return text;
    } catch (e) { error = e; }
  }
  throw error;
}

async function sendMessage(text) {
  text = text.trim();
  const img = getKey() ? pendingImage : null;
  if ((!text && !img) || waiting) return;
  const history = chat();
  history.push({ me: true, text: text || "?", ...(img && { img }) });
  if (img) pendingImage = null;
  let reply;
  if (!getKey()) reply = { text: agentReply(text) };
  else {
    waiting = true; render();
    try { reply = { text: await askGemini(history), note: "Gemini" }; }
    catch (e) { reply = { text: agentReply(text), note: `${t("aiError")} ${e.message}` }; }
    waiting = false;
  }
  history.push(reply);
  if (db.access.speak) speak(reply.text);
  save();
  if (view === "assistant") render();
}

// مربع الكتابة ثابت أسفل الصفحة
function showAssistant() {
  const linkify = s => esc(s).replace(/\*\*/g, "").replace(/https?:\/\/[^\s<)]+/g, u => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`);
  const messages = chat().length ? chat() : [{ text: agentReply("") }];
  $("main").innerHTML = `<div class="chat">
    <details class="settings"><summary>⚙️ ${t("settings")}</summary>
      <label for="key">${t("advanced")}</label><input id="key" type="password" autocomplete="off" value="${esc(getKey())}">
      <p class="muted">${t("privacy")}</p><button type="button" data-clear>${t("clear")}</button></details>
    <div id="messages" aria-live="polite">${messages.map(m => `<div class="msg ${m.me ? "mine" : ""}" dir="auto">${m.note ? `<small>${esc(m.note)}</small>` : ""}${m.img ? `<img class="cert" src="${m.img}" alt="">` : ""}${linkify(m.text)}${m.me ? "" : ` <button class="say" data-say="${esc(m.text)}" aria-label="${t("read")}">🔊</button>`}</div>`).join("")}
      ${waiting ? `<div class="msg">${t("thinking")}</div>` : ""}</div>
    <div class="composer">
      ${pendingImage ? `<div class="row"><img class="cert" src="${pendingImage}" alt=""><label for="certSkill">${t("certFor")}</label>
        <select id="certSkill">${options(SKILLS.map(s => [s[0], s[li()]]), lastSkill)}</select><button type="button" class="primary" data-cert>${t("saveCert")}</button></div>` : ""}
      <div class="row">${["q1", "q2", "q3"].map(k => `<button type="button" class="pick" data-ask="${t(k)}">${t(k)}</button>`).join("")}</div>
      <form id="chatForm" class="bar-input">
        <label class="icon" title="${t("attach")}">📎<input id="image" type="file" accept="image/*" aria-label="${t("attach")}"></label>
        <button type="button" class="icon" data-mic aria-label="${t("mic")}" title="${t("mic")}">🎤</button>
        <input id="question" placeholder="${t("ask")}" autocomplete="off"><button class="primary">${t("send")}</button></form>
    </div></div>`;
  $("messages").scrollTop = $("messages").scrollHeight;
  $("key").onchange = e => { try { sessionStorage.setItem("gkey", e.target.value.trim()); } catch {} };
}
