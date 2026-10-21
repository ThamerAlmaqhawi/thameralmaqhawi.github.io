export function getClientAIResponse(message: string): string {
  const query = message.toLowerCase().trim();

  // Projects queries
  if (
    query.includes("project") ||
    query.includes("build") ||
    query.includes("hungerstation") ||
    query.includes("cs50") ||
    query.includes("bayesian") ||
    query.includes("ticket") ||
    query.includes("event") ||
    query.includes("game") ||
    query.includes("مشاريع") ||
    query.includes("مشروع") ||
    query.includes("اعمال") ||
    query.includes("أعمال") ||
    query.includes("برمج") ||
    query.includes("سوى")
  ) {
    return `🚀 Thamer Almaqhawi's Key Projects:

1. 🏢 Internal Employee Navigation Platform (HungerStation):
   • An internal office spatial navigation web application designed for locating desks, meeting rooms, and colleagues across office floors.
   • Developed the backend REST APIs using Node.js & Express; demoed live before 300+ employees and executive leadership.

2. 🤖 City Prediction AI Model (Harvard CS50AI Capstone):
   • A probabilistic machine learning model in Python utilizing Bayesian Networks to predict user city origins from unstructured activity logs.
   • Harvard University-certified capstone project.

3. 🎟 Full-Stack Event Booking Platform:
   • A robust ticketing platform built with C++, C#, and SQL featuring transactional safety to prevent concurrent double-bookings.

4. 🎮 Online Games Platform:
   • Multiplayer server platforms built with custom Lua/Java scripts and SQL databases, actively supporting a 2,600+ member community.

Would you like more technical details on any of these projects?`;
  }

  // Education / Scores / KFUPM
  if (
    query.includes("education") ||
    query.includes("kfupm") ||
    query.includes("sat") ||
    query.includes("ielts") ||
    query.includes("harvard") ||
    query.includes("gpa") ||
    query.includes("school") ||
    query.includes("جامعة") ||
    query.includes("بترول") ||
    query.includes("دراسة") ||
    query.includes("شهادة") ||
    query.includes("شهادات") ||
    query.includes("هارفارد") ||
    query.includes("درجات")
  ) {
    return `🎓 Academic Background & Certifications:

• 🏛 University: B.S. in Computer Science @ King Fahd University of Petroleum & Minerals (KFUPM) — Expected Graduation: June 2030.
• 🏫 High School: Saud Al-Faisal Secondary School with a 98.86% GPA.
• 📊 SAT International: 1510 / 1600 (Perfect 800/800 Math Score).
• 🌐 IELTS Academic: Overall 7.5 / 9.0 Band score.
• 📜 Certifications & Honors:
   - Harvard CS50x: Introduction to Computer Science (Nov 2025)
   - Harvard CS50AI: Introduction to Artificial Intelligence with Python (Dec 2025)
   - IBM SkillsBuild (2026): Data Fundamentals · AI Fundamentals · Cybersecurity Fundamentals`;
  }

  // Experience / Jobs / Internships / Fernas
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
    query.includes("cto") ||
    query.includes("founder") ||
    query.includes("مؤسس") ||
    query.includes("venture") ||
    query.includes("فنتشر") ||
    query.includes("labs") ||
    query.includes("quantum") ||
    query.includes("كوانتم") ||
    query.includes("linku") ||
    query.includes("menabonka") ||
    query.includes("scalendars") ||
    query.includes("masar") ||
    query.includes("haq") ||
    query.includes("fintech") ||
    query.includes("leadership") ||
    query.includes("خبرة") ||
    query.includes("تدريب") ||
    query.includes("وظيفة")
  ) {
    return `💼 Work Experience & Leadership:

1. 🚀 Co-Founder & CTO @ Fernas · Venture Studio (Present):
   • Fernas is a Venture Studio building 6 active startup products and 2 deep-tech research works under FernasLabs.
   • Thamer serves as Co-Founder & CTO, leading technical architecture, systems engineering, and product delivery across the entire studio ecosystem.
   • Studio Projects (6): LinkU, MenaBonka, KFUPM Masar, Scalendars, Haq (FinTech), and an exploratory prototype.
   • FernasLabs Research (2): Post-Quantum Computing (البوست كوانتم كمبيوتر) research, and an active deep-tech exploratory prototype.

2. 🏢 Technology Job Shadowing Intern @ HungerStation (Aug 2026):
   • Built an internal web app that helps employees locate rooms and roles; presented the backend project to 300+ attendees including senior leadership.

3. 👥 Development & Growth Committee Leader @ KFUPM Computer Club (Aug 2026 — Present):
   • Lead technical initiatives and software projects, coordinating members’ strengths, roles, and professional growth.

4. 💻 Founder & Leader — Programming Club @ Saud Al-Faisal Secondary School (Sep 2024 — Jun 2025):
   • Delivered hands-on coding workshops to 36 students; guided the team to a 2nd-place finish in an Academic Teams Competition.

5. 💧 Co-Founder & Accountant @ Community Water Initiative (Sep 2021 — Jun 2024):
   • Co-founded a water distribution initiative delivering 2,500+ bottles weekly; managed finances, logistics, and volunteers.

6. 🇬🇧 Student Ambassador — Bayswater (Internship) (Sep — Dec 2023):
   • Represented the institute as an official ambassador during a UK study program in Liverpool, supporting events and guiding students.

7. 🌐 Founder, Developer & Community Manager — Self-Initiated Project (Sep 2021 — Jun 2023):
   • Built and managed SQL-backed platforms with custom scripts powering core functionality; grew and led an online community of 2,600+ members.`;
  }

  // Skills / Tech stack
  if (
    query.includes("skill") ||
    query.includes("language") ||
    query.includes("stack") ||
    query.includes("c++") ||
    query.includes("sql") ||
    query.includes("مهار") ||
    query.includes("تقني")
  ) {
    return `🛠 Technical Skills & Toolbox:

• Languages: Python, C, C++, JavaScript, SQL.
• Technologies: Flask, HTML/CSS, Git.
• Areas: Artificial Intelligence, Full-Stack Development.`;
  }

  // Contact / Socials
  if (
    query.includes("contact") ||
    query.includes("email") ||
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
• 📍 Location: Dhahran & Riyadh, Saudi Arabia`;
  }

  // General Intro fallback
  return `Hello! I am Thamer Almaqhawi's AI Assistant. Thamer is the Co-Founder & CTO @ Fernas and a Computer Science student at King Fahd University of Petroleum & Minerals (KFUPM), passionate about software engineering, system architecture, and AI.

You can ask me about:
• 🚀 Fernas (Co-Founder & CTO) and Software Projects
• 💼 Experience at HungerStation & Leadership
• 🎓 Academic journey @ KFUPM & Standardized Scores (1510 SAT with perfect 800 Math)
• 📬 How to reach, hire, or connect with him

What would you like to know?`;
}
