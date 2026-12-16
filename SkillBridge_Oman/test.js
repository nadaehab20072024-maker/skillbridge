// تشغيل الاختبار: node test.js
const assert = require("assert");
const { canon, evaluateJob, rankJobs, topSkills } = require("./logic.js");

const student = { skills: [{ skill: "A", level: 2 }, { skill: "B", level: 1 }] };
const job = { id: "x", skills: [
  { skill: "A", level: 2, essential: true },   // مستوفاة: 2 من 2
  { skill: "B", level: 3, essential: true },   // أقل: 1 من 2
  { skill: "C", level: 1, essential: false }   // مفقودة: 0 من 1
] };
const r = evaluateJob(student, job);
assert.strictEqual(r.earned, 3);
assert.strictEqual(r.max, 5);
assert.strictEqual(r.score, 60);

const low = { id: "y", skills: [{ skill: "C", level: 2, essential: true }] };
assert.deepStrictEqual(rankJobs(student, [low, job]).map(x => x.job.id), ["x", "y"]);
assert.deepStrictEqual(topSkills(student, [job, low]).map(s => [s.skill, s.gain, s.target]), [["C", 3, 2], ["B", 1, 3]]);
assert.strictEqual(canon([["Python", "بايثون"]], "  بايثون "), "Python");
console.log("All tests passed");
