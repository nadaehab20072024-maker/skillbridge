// كل الحسابات هنا (بدون أي تعامل مع الواجهة) ليسهل شرحها واختبارها
const clean = s => String(s).trim().replace(/\s+/g, " ");

// يحوّل ما كتبه المستخدم (عربي أو إنجليزي) إلى اسم موحد، حتى تتطابق "python" مع "بايثون"
function canon(list, text) {
  const t = clean(text).toLowerCase();
  const found = list.find(([en, ar]) => en.toLowerCase() === t || ar.toLowerCase() === t);
  return found ? found[0] : clean(text);
}
const same = (a, b) => a.toLowerCase() === b.toLowerCase();

// تقييم مهارة واحدة: الأساسية نقطتان، المرغوبة نقطة، والمستوى الأقل نصف النقاط
function evaluateSkill(student, r) {
  const max = r.essential ? 2 : 1;
  const mine = student.skills.find(s => same(s.skill, r.skill));
  if (!mine) return { ...r, status: "missing", have: 0, points: 0, max };
  if (mine.level >= r.level) return { ...r, status: "met", have: mine.level, points: max, max };
  return { ...r, status: "below", have: mine.level, points: max / 2, max };
}

// نسبة التطابق = (النقاط المكتسبة / النقاط الممكنة) × 100 مقربة لأقرب عدد صحيح
function evaluateJob(student, job) {
  const rows = job.skills.map(r => evaluateSkill(student, r));
  const earned = rows.reduce((sum, r) => sum + r.points, 0);
  const max = rows.reduce((sum, r) => sum + r.max, 0);
  return { job, rows, earned, max, score: max ? Math.round(earned * 100 / max) : 0 };
}

const rankJobs = (student, jobs) =>
  jobs.map(j => evaluateJob(student, j)).sort((a, b) => b.score - a.score || b.earned - a.earned);

// أهم 3 مهارات: لكل مهارة ناقصة نجمع النقاط التي سيكسبها الطالب في كل الوظائف لو أتقنها
function topSkills(student, jobs, n = 3) {
  const gains = {};
  jobs.forEach(j => evaluateJob(student, j).rows.forEach(r => {
    if (r.status === "met") return;
    const key = r.skill.toLowerCase();
    const g = gains[key] || (gains[key] = { skill: r.skill, gain: 0, jobs: 0, target: 0, have: r.have });
    g.gain += r.max - r.points;
    g.jobs += 1;
    g.target = Math.max(g.target, r.level); // المستوى الذي يكفي لجميع الوظائف
  }));
  return Object.values(gains)
    .sort((a, b) => b.gain - a.gain || b.jobs - a.jobs || a.skill.localeCompare(b.skill))
    .slice(0, n);
}

// نقاط القوة: مهارات الطالب التي تستوفي متطلب وظيفة واحدة على الأقل
function strengths(student, jobs) {
  return student.skills.map(s => ({ ...s, jobs: jobs.filter(j =>
    j.skills.some(r => same(r.skill, s.skill) && s.level >= r.level)).length }))
    .filter(s => s.jobs).sort((a, b) => b.jobs - a.jobs || b.level - a.level);
}

// للاختبار من سطر الأوامر
if (typeof module !== "undefined") module.exports = { canon, evaluateJob, rankJobs, topSkills, strengths };
