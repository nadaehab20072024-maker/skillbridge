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

// الرد بدون إنترنت
function offlineReply(q) {
  const me = student(), ar = db.lang === "ar";
  const best = rankJobs(me, db.jobs)[0], gaps = topSkills(me, db.jobs);
  const list = gaps.map((s, i) => `${i + 1}. ${label(SKILLS, s.skill)} (+${s.gain}) - ${(COURSES[s.skill] || ["", "https://www.coursera.org/search?query=" + encodeURIComponent(s.skill)])[1]}`).join("\n");
  if (/وظيف|تدريب|job|intern/i.test(q) && best)
    return (ar ? "أنسب فرصة لك: " : "Your best match: ") + `${jobTitle(best.job)} - ${best.score}%`;
  if (!gaps.length) return t("allMet");
  return (ar ? "أهم ما ينقصك، مع مصدر لكل مهارة:\n" : "Your biggest gaps, with a source for each:\n") + list;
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
          contents: history.slice(-10).map(m => ({ role: m.me ? "user" : "model", parts: [{ text: m.text }] }))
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
  if (!text || waiting) return;
  const history = chat();
  history.push({ me: true, text });
  if (!getKey()) history.push({ text: offlineReply(text), note: t("offline") });
  else {
    waiting = true; render();
    try { history.push({ text: await askGemini(history) }); }
    catch (e) { history.push({ text: offlineReply(text), note: `${t("aiError")} ${e.message}. ${t("offline")}` }); }
    waiting = false;
  }
  save();
  if (view === "assistant") render();
}

function showAssistant() {
  const linkify = s => esc(s).replace(/\*\*/g, "").replace(/https?:\/\/[^\s<)]+/g, u => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`);
  $("main").innerHTML = `<div class="card">
      <label>${t("key")}</label>
      <div class="row"><input id="key" type="password" autocomplete="off" value="${esc(getKey())}">
        <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">${t("keyHelp")} ↗</a></div>
      <p class="muted">${t("privacy")}</p></div>
    <div class="card"><div id="messages">${chat().map(m => `<div class="msg ${m.me ? "mine" : ""}" dir="auto">${m.note ? `<small>${esc(m.note)}</small>` : ""}${linkify(m.text)}</div>`).join("")}
      ${waiting ? `<div class="msg">${t("thinking")}</div>` : ""}</div>
      <p>${["q1", "q2", "q3"].map(k => `<button class="pick" data-ask="${t(k)}">${t(k)}</button>`).join(" ")}</p>
      <form id="chatForm" class="row"><input id="question" placeholder="${t("ask")}"><button class="primary">${t("send")}</button><button type="button" data-clear>${t("clear")}</button></form></div>`;
  $("messages").scrollTop = $("messages").scrollHeight;
  $("key").onchange = e => { try { sessionStorage.setItem("gkey", e.target.value.trim()); } catch {} };
}
