export function getClientAIResponse(message: string): string {
  const query = message.toLowerCase().trim();

  // Research queries
  if (
    query.includes("research") ||
    query.includes("pqfc") ||
    query.includes("ml-kem") ||
    query.includes("biometric") ||
    query.includes("iris") ||
    query.includes("fingerprint") ||
    query.includes("saggaf") ||
    query.includes("smail") ||
    query.includes("fall detection") ||
    query.includes("quantum") ||
    query.includes("بحث") ||
    query.includes("أبحاث") ||
    query.includes("ابحاث") ||
    query.includes("كوانتم") ||
    query.includes("بايومتريك")
  ) {
    return `🔬 Research Experience:

1. 🛡 Student Researcher, Post-Quantum Biometrics (Aug 2026 – Present):
   • Supervised by Dr. Alawi Al-Saggaf, Senior Lecturer, KFUPM (Dhahran, Saudi Arabia).
   • Built iris, fingerprint, and face templates for Dr. Al-Saggaf's post-quantum fuzzy commitment scheme (PQFC).
   • Iris: Daugman segmentation + CNN on 20,000 images — 99.78% accuracy, FAR under 0.1% with PQFC (paper: 99.1%).
   • Fingerprint: LEADER minutiae, MCC, VLAD, SimHash on 2,688 images — EER fell from 7.03% to 3.44% with PQFC.
   • Tested ML-KEM, NIST's post-quantum standard (FIPS 203), alongside RSA in a user login system.

2. 🏥 Researcher, Specialized Medical AI Lab (SMAIL) (Dec 2026 – Present):
   • Researching fall detection for real homes that works in poor light and clutter without sending raw video off the device.`;
  }

  // Projects queries
  if (
    query.includes("project") ||
    query.includes("build") ||
    query.includes("haq") ||
    query.includes("menabonka") ||
    query.includes("masar") ||
    query.includes("linku") ||
    query.includes("dn watch") ||
    query.includes("labunc") ||
    query.includes("cs50") ||
    query.includes("hungerstation") ||
    query.includes("مشاريع") ||
    query.includes("مشروع") ||
    query.includes("اعمال") ||
    query.includes("أعمال") ||
    query.includes("برمج")
  ) {
    return `🚀 Thamer Almaqhawi's Projects:

1. 💳 Haq | Fernas:
   • Built the backend of a fintech platform that verifies invoices before lenders finance them.
2. 🎨 MenaBonka | Fernas:
   • Platform pairing Saudi artists with 10 studios (6 Japanese); invested in by the Literature Commission.
3. 🗺 KFUPM Masar | Fernas:
   • Co-built a campus app with 3D buildings, room search, live navigation, and bus times.
4. 🔗 LinkU | Fernas (in development):
   • Building a platform that helps university students find tech internships in Riyadh.
5. 📊 DN Watch | GitHub:
   • Web tool that shows KFUPM students how many more classes they can miss before a DN.
6. 🧪 labunc | GitHub:
   • Go command-line tool that propagates measurement uncertainty through lab-report formulas.
7. 🏢 Office Navigation App | HungerStation (Aug 2026):
   • Built the Node.js backend of an internal office-navigation app; presented it to 300+ attendees, including senior leadership.
8. 🎓 CS50x & CS50AI | Harvard:
   • Flask event-booking app with an admin dashboard, and a Bayesian city-prediction model.`;
  }

  // Education / Honors / Certifications / CTF
  if (
    query.includes("education") ||
    query.includes("kfupm") ||
    query.includes("sat") ||
    query.includes("ielts") ||
    query.includes("harvard") ||
    query.includes("gpa") ||
    query.includes("school") ||
    query.includes("ctf") ||
    query.includes("aramco") ||
    query.includes("ibm") ||
    query.includes("honor") ||
    query.includes("cert") ||
    query.includes("جامعة") ||
    query.includes("بترول") ||
    query.includes("دراسة") ||
    query.includes("شهادة") ||
    query.includes("شهادات") ||
    query.includes("درجات") ||
    query.includes("جائزة")
  ) {
    return `🎓 Education, Honors & Certifications:

• 🏛 University: Bachelor of Science in Computer Science @ King Fahd University of Petroleum and Minerals (KFUPM), Dhahran — Expected June 2030.
• 🏫 High School: Saud Al-Faisal Secondary School, Riyadh — High School Diploma, 98.86% (June 2026).
• 📊 Standardized Scores: SAT 1510/1600 (Math 800/800) | IELTS Academic 7.5.
• 🏆 Honors & Certifications:
   - 9th Place Nationally, Resilience in Action CTF (Aramco × Immersive, against company employees).
   - Data, AI, and Cybersecurity Fundamentals — IBM SkillsBuild (2026).
   - Harvard University: CS50x & CS50AI.`;
  }

  // Experience / Entrepreneurship / Leadership / Darajah / Fernas
  if (
    query.includes("experience") ||
    query.includes("intern") ||
    query.includes("work") ||
    query.includes("job") ||
    query.includes("club") ||
    query.includes("bayswater") ||
    query.includes("water") ||
    query.includes("fernas") ||
    query.includes("فرناس") ||
    query.includes("darajah") ||
    query.includes("درجة") ||
    query.includes("dvf") ||
    query.includes("cto") ||
    query.includes("ceo") ||
    query.includes("founder") ||
    query.includes("مؤسس") ||
    query.includes("venture") ||
    query.includes("فنتشر") ||
    query.includes("leadership") ||
    query.includes("خبرة") ||
    query.includes("تدريب") ||
    query.includes("وظيفة")
  ) {
    return `💼 Entrepreneurship, Leadership & Experience:

1. 💡 Selected Founder, Dhahran Venture Founders (DVF) · CEO & Co-Founder, Darajah (fintech) (Sep 2026 – Present):
   • Co-founded Darajah to fund new businesses banks reject; funders pay SAR 500 per business monthly + 2% success fee.
   • Built a bilingual prototype with 3 views (founder, funder, team) and pitched it to investors at DVF Founders' Day.

2. 🚀 Co-Founder and CTO @ Fernas, venture studio (June 2026 – Present):
   • Lead tech for 6 products and 2 research projects: Haq, MenaBonka, LinkU, KFUPM Masar, Scalendars, FernasLabs.

3. 👥 Development and Growth Committee Leader @ KFUPM Computer Club (Aug 2026 – Present):
   • Lead the committee's 3 projects: the club's website, its Notion workspace, and a Telegram bot.

4. 🏢 Software Engineering Intern @ HungerStation (Aug 2026, Riyadh):
   • Built the Node.js backend of an internal office-navigation app; presented it to 300+ attendees, including senior leadership.

5. 🇬🇧 Student Ambassador (Internship) @ Bayswater (Sep – Dec 2023, Liverpool, UK):
   • Ambassador responsible for the institute's Middle Eastern students, guiding them and supporting them at events.

6. 💧 Co-Founder & Accountant, Community Water Initiative (Sep 2021 – June 2024): delivered 2,500+ bottles every week.
7. 🎮 Founder & Community Manager, online games platform (Sep 2021 – June 2023): grew it to 2,600+ members.`;
  }

  // Skills / Tech stack
  if (
    query.includes("skill") ||
    query.includes("language") ||
    query.includes("stack") ||
    query.includes("tool") ||
    query.includes("pytorch") ||
    query.includes("go") ||
    query.includes("c++") ||
    query.includes("sql") ||
    query.includes("مهار") ||
    query.includes("تقني")
  ) {
    return `🛠 Technical Skills:

• Programming: Python, Go, C, C++, JavaScript, SQL, HTML, CSS.
• Tools: Node.js, Flask, PyTorch, Git, Notion.
• Areas: Post-quantum cryptography, cybersecurity, biometrics, AI, full-stack development.
• Languages: Arabic, English.`;
  }

  // Contact / Socials
  if (
    query.includes("contact") ||
    query.includes("email") ||
    query.includes("github") ||
    query.includes("linkedin") ||
    query.includes("social") ||
    query.includes("phone") ||
    query.includes("cv") ||
    query.includes("resume") ||
    query.includes("hire") ||
    query.includes("تواصل") ||
    query.includes("ايميل")
  ) {
    return `📬 Contact Details:

• ✉️ Email: thamer5800@gmail.com
• 📱 Phone: +966 50 185 8513
• 💼 LinkedIn: https://linkedin.com/in/thamer-almaqhawi
• 💻 GitHub: https://github.com/ThamerAlmaqhawi
• 📍 Location: Dhahran & Riyadh, Saudi Arabia`;
  }

  // General Intro fallback
  return `Hello! I am Thamer Almaqhawi's AI Assistant. Thamer is a Computer Science student at KFUPM, Post-Quantum Biometrics & Medical AI Researcher, Co-Founder & CTO @ Fernas, and CEO & Co-Founder @ Darajah (DVF).

You can ask me about:
• 🔬 Research (Post-Quantum Biometrics PQFC & ML-KEM, SMAIL Medical AI)
• 🚀 Ventures & Projects (Darajah, Fernas, Haq, MenaBonka, KFUPM Masar, LinkU, DN Watch, labunc)
• 💼 Internships & Leadership (HungerStation, KFUPM Computer Club, Bayswater)
• 🏆 Honors & Scores (9th Nationally Aramco × Immersive CTF, 1510 SAT, IBM SkillsBuild)
• 📬 Contact, GitHub & LinkedIn

What would you like to know?`;
}
