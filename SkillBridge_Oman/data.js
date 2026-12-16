// البيانات الأولية. كل عنصر في القوائم: [الاسم بالإنجليزية, الاسم بالعربية]
const LEVELS = [["Beginner","مبتدئ"], ["Intermediate","متوسط"], ["Advanced","متقدم"]]; // المستوى = 1 أو 2 أو 3

const SKILLS = [
  ["Python","بايثون"], ["SQL","SQL"], ["JavaScript","جافاسكربت"], ["HTML/CSS","HTML/CSS"], ["Git","Git"],
  ["Networking","الشبكات"], ["Cybersecurity","الأمن السيبراني"], ["Data Analysis","تحليل البيانات"], ["Excel","إكسل"],
  ["Power BI","Power BI"], ["Communication","التواصل"], ["English","اللغة الإنجليزية"], ["Teamwork","العمل الجماعي"],
  ["Project Management","إدارة المشاريع"], ["Digital Marketing","التسويق الرقمي"], ["Customer Service","خدمة العملاء"],
  ["Supply Chain","سلاسل الإمداد"], ["AutoCAD","أوتوكاد"], ["Electrical Systems","الأنظمة الكهربائية"],
  ["Quality Control","ضبط الجودة"], ["Occupational Safety","السلامة المهنية"], ["Accounting","المحاسبة"]
];

const SECTORS = [
  ["ICT","تقنية المعلومات"], ["Logistics","اللوجستيات"], ["Tourism","السياحة"], ["Renewable Energy","الطاقة المتجددة"],
  ["Manufacturing","الصناعات التحويلية"], ["Fisheries & Food Security","الثروة السمكية والأمن الغذائي"],
  ["Finance","القطاع المالي"], ["Healthcare","الصحة"], ["Mining","التعدين"]
];

const LOCATIONS = [
  ["Muscat","مسقط"], ["Sohar","صحار"], ["Salalah","صلالة"], ["Duqm","الدقم"], ["Nizwa","نزوى"], ["Sur","صور"], ["Ibri","عبري"]
];

// مهارة مطلوبة: [المهارة, المستوى المطلوب, أساسية؟]
const req = (skill, level, essential) => ({ skill, level, essential });
const job = (id, en, ar, sector, location, type, skills) => ({ id, title: en, titleAr: ar, sector, location, type, skills });

const SEED = {
  students: [
    { id: "s1", name: "أحمد البلوشي", major: "علوم الحاسوب", skills: [
      { skill: "Python", level: 2 }, { skill: "SQL", level: 1 }, { skill: "HTML/CSS", level: 3 },
      { skill: "English", level: 2 }, { skill: "Teamwork", level: 3 } ] },
    { id: "s2", name: "مريم الحارثية", major: "إدارة الأعمال", skills: [
      { skill: "Excel", level: 3 }, { skill: "Communication", level: 3 }, { skill: "Digital Marketing", level: 2 },
      { skill: "English", level: 2 }, { skill: "Accounting", level: 1 } ] }
  ],
  jobs: [
    job("j1", "Junior Web Developer", "مطور ويب مبتدئ", "ICT", "Muscat", "job",
      [req("JavaScript",2,true), req("HTML/CSS",2,true), req("Git",1,false), req("SQL",2,false)]),
    job("j2", "Data Analyst Intern", "متدرب تحليل بيانات", "Finance", "Muscat", "internship",
      [req("Excel",2,true), req("SQL",2,true), req("Data Analysis",1,true), req("Power BI",1,false), req("Python",1,false)]),
    job("j3", "Logistics Coordinator", "منسق لوجستيات", "Logistics", "Sohar", "job",
      [req("Supply Chain",2,true), req("Excel",2,true), req("English",2,false), req("Communication",2,false)]),
    job("j4", "Solar Energy Intern", "متدرب طاقة شمسية", "Renewable Energy", "Duqm", "internship",
      [req("Electrical Systems",2,true), req("Occupational Safety",1,true), req("AutoCAD",1,false), req("Teamwork",2,false)]),
    job("j5", "Tourism Marketing Officer", "أخصائي تسويق سياحي", "Tourism", "Salalah", "job",
      [req("Digital Marketing",2,true), req("Communication",3,true), req("English",3,false), req("Customer Service",2,false)]),
    job("j6", "Quality Control Trainee", "متدرب ضبط جودة", "Manufacturing", "Sohar", "internship",
      [req("Quality Control",1,true), req("Occupational Safety",2,true), req("Excel",1,false), req("Teamwork",2,false)]),
    job("j7", "Fisheries Data Assistant", "مساعد بيانات الثروة السمكية", "Fisheries & Food Security", "Sur", "job",
      [req("Data Analysis",2,true), req("Excel",2,true), req("Python",2,false), req("English",1,false)]),
    job("j8", "IT Support Intern", "متدرب دعم تقني", "Healthcare", "Nizwa", "internship",
      [req("Networking",2,true), req("Customer Service",1,true), req("Cybersecurity",1,false), req("English",2,false)])
  ]
};

// مصادر تعلم مقترحة. أي مهارة غير موجودة هنا نعرض لها بحثاً في Coursera
const COURSES = {
  "Python": ["Kaggle Learn: Python", "https://www.kaggle.com/learn/python"],
  "SQL": ["SQLBolt", "https://sqlbolt.com"],
  "JavaScript": ["freeCodeCamp", "https://www.freecodecamp.org/learn"],
  "HTML/CSS": ["freeCodeCamp", "https://www.freecodecamp.org/learn"],
  "Git": ["Learn Git Branching", "https://learngitbranching.js.org"],
  "Networking": ["Cisco Networking Academy", "https://www.netacad.com"],
  "Cybersecurity": ["Cisco Networking Academy", "https://www.netacad.com"],
  "Power BI": ["Microsoft Learn", "https://learn.microsoft.com/training/"],
  "Excel": ["Microsoft Learn", "https://learn.microsoft.com/training/"]
};
