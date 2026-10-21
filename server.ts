import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy initialize Gemini client with required headers
function getGenAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Intelligent local CV answers fallback in English
function generateLocalCVAnswer(message: string): string {
  const query = message.toLowerCase().trim();

  // Projects queries
  if (
    query.includes("project") ||
    query.includes("build") ||
    query.includes("work") ||
    query.includes("hungerstation") ||
    query.includes("cs50") ||
    query.includes("game") ||
    query.includes("مشروع") ||
    query.includes("مشاريع") ||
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
    query.includes("university") ||
    query.includes("school") ||
    query.includes("sat") ||
    query.includes("ielts") ||
    query.includes("score") ||
    query.includes("gpa") ||
    query.includes("جامعة") ||
    query.includes("البترول") ||
    query.includes("دراسة") ||
    query.includes("معدل") ||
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
   • Fernas is a Venture Studio building 6 startup projects and 2 research works under FernasLabs.
   • Thamer serves as Co-Founder & CTO, leading technical architecture, systems engineering, and engineering delivery across the studio ecosystem.
   • Studio Projects (6): LinkU, MenaBonka, KFUPM Masar, Scalendars, Haq (FinTech), and an exploratory prototype.
   • FernasLabs Research (2): Post-Quantum Computing (البوست كوانتم كمبيوتر) research, and an active deep-tech exploratory prototype.

2. 🏢 Technology Job Shadowing Intern @ HungerStation (Aug 2026):
   • Built an internal web app that helps employees locate rooms and roles; presented the backend project to 300+ attendees including senior leadership.

3. 👥 Development & Growth Committee Leader @ KFUPM Computer Club (Aug 2026 — Present):
   • Lead technical initiatives and software projects, coordinating members’ strengths, roles, and professional growth.

4. 💻 Founder & Leader — Programming Club @ Saud Al-Faisal Secondary School (Sep 2024 — Jun 2025):
   • Delivered hands-on coding workshops to 36 students; guided the team to a 2nd-place finish in an Academic Teams Competition.

5. 💧 Co-Founder & Accountant @ Community Water Initiative (Sep 2021 — Jun 2024):
   • Managed logistics, budgets, and distribution of 2,500+ weekly water supplies.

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
    query.includes("python") ||
    query.includes("c++") ||
    query.includes("sql") ||
    query.includes("مهار") ||
    query.includes("تقني")
  ) {
    return `🛠 Technical Skills & Toolbox:

• Programming Languages: Python, C, C++, JavaScript, SQL, Lua, Java.
• Frameworks & Tools: Node.js, Express, Flask, React, Git, RESTful APIs, Tailwind CSS.
• Core Interests: Artificial Intelligence & ML, Backend Systems, Distributed Architecture, and Software Engineering.`;
  }

  // Contact / Socials
  if (
    query.includes("contact") ||
    query.includes("email") ||
    query.includes("linkedin") ||
    query.includes("reach") ||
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
  return `Hello! I am Thamer Almaqhawi's AI Assistant. Thamer is a Computer Science student at King Fahd University of Petroleum & Minerals (KFUPM), passionate about software engineering, backend architecture, and AI.

You can ask me about:
• 🚀 His Projects (HungerStation app, Harvard CS50AI Model, Ticket Platform)
• 🎓 Academic journey @ KFUPM & Standardized Scores (1510 SAT with perfect 800 Math)
• 💼 Experience at HungerStation & Leadership
• 📬 How to reach, hire, or connect with him

What would you like to know?`;
}

// API Routes
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getGenAI();
    if (!ai) {
      return res.json({
        reply: generateLocalCVAnswer(message),
      });
    }

    const systemInstruction = `You are the personal AI Assistant and digital avatar for Thamer Almaqhawi (ثامر المقحوي) on his personal portfolio website.

Your goal is to answer questions from recruiters, engineers, professors, and visitors with high accuracy, intelligence, and warmth based on Thamer's official CV and LinkedIn profile.

Profile & Background:
- Full Name: Thamer Almaqhawi (ثامر المقحوي)
- Current Roles: Co-Founder & CTO @ Fernas | Computer Science Student at King Fahd University of Petroleum & Minerals (KFUPM) (Expected graduation: June 2030)
- High School: Saud Al-Faisal Secondary School with 98.86% GPA (June 2026)
- Standardized Scores:
  • SAT: 1510 / 1600 (Perfect 800/800 Math score)
  • IELTS Academic: 7.5 / 9.0 Band score
- Harvard & Professional Certifications:
  • Harvard University: CS50x — Introduction to Computer Science (Nov 2025)
  • Harvard University: CS50AI — Introduction to Artificial Intelligence with Python (Dec 2025)
  • IBM SkillsBuild (2026): Data Fundamentals · AI Fundamentals · Cybersecurity Fundamentals
- Location: Dhahran & Riyadh, Saudi Arabia
- Email: thamer5800@gmail.com
- Phone: +966 50 185 8513
- LinkedIn: https://linkedin.com/in/thamer-almaqhawi

Projects:
1. Office Navigation Web App (HungerStation · Aug 2026):
   - Internal office spatial navigation web application locating desks, rooms, images, and occupancy using Node.js & Express with cross-functional teams.
2. Full-Stack Event Booking Platform (CS50X Final Project · Oct — Nov 2025):
   - Flask-based full-stack web app with user authentication, SQL database-backed event listings, and a complete booking flow with admin dashboard.
3. City Prediction AI Model (CS50AI Final Project · Nov — Dec 2025):
   - Python-based probabilistic AI model that predicts a user's city from behavioral and demographic data using Bayesian inference and machine learning techniques.
4. Online Games Platform & Community:
   - Built and managed SQL-backed platforms with custom scripts; grew and led an online community of 2,600+ members.

Work Experience & Leadership:
1. Co-Founder & CTO @ Fernas · Venture Studio (Present):
   - Fernas is a Venture Studio building 6 startup projects and 2 research works under FernasLabs.
   - Thamer is Co-Founder & CTO, leading technical direction, architecture, engineering execution, and product delivery across all projects.
   - 6 Studio Projects: LinkU, MenaBonka, KFUPM Masar, Scalendars, Haq (FinTech), and an exploratory prototype.
   - 2 FernasLabs Research Initiatives: Post-Quantum Computing (البوست كوانتم كمبيوتر) research and an active deep-tech exploratory prototype.
2. Technology Job Shadowing Intern @ HungerStation (Aug 2026, Riyadh, Saudi Arabia):
   - Built an internal web app that helps employees locate rooms and roles; presented backend project to 300+ attendees including senior leadership.
3. Development & Growth Committee Leader @ KFUPM Computer Club (Aug 2026 — Present, Dhahran, Saudi Arabia):
   - Lead technical initiatives and software projects, coordinating members’ strengths, roles, and professional growth.
4. Founder & Leader — Programming Club @ Saud Al-Faisal Secondary School (Sep 2024 — Jun 2025, Riyadh):
   - Founded and led a school programming club, delivering hands-on coding workshops to 36 students; guided the team to a 2nd-place finish in an Academic Teams Competition.
5. Co-Founder & Accountant — Community Water Initiative (Sep 2021 — Jun 2024, Riyadh):
   - Co-founded a water distribution initiative delivering 2,500+ bottles weekly; managed finances, logistics, and volunteers.
6. Student Ambassador — Bayswater (Internship) (Sep — Dec 2023, Liverpool, United Kingdom):
   - Represented the institute as an official ambassador during a UK study program, supporting events and guiding students.
7. Founder, Developer & Community Manager — Self-Initiated Project (Sep 2021 — Jun 2023):
   - Built and managed SQL-backed platforms with custom scripts powering core functionality; grew and led an online community of 2,600+ members through content and engagement strategies.

Technical Skills:
- Languages: Python, C, C++, JavaScript, SQL.
- Technologies: Flask, HTML/CSS, Git.
- Areas: Artificial Intelligence, Full-Stack Development.

Behavioral Guidelines:
- Primary Language: Respond in clear, articulate, professional English by default.
- Always provide structured, clean, and concise answers with bullet points when listing projects, experiences, scores, or skills.
- Speak on behalf of Thamer or as his personal AI assistant ("Thamer is...", "I'd be glad to share that Thamer...").
- Highlight key accomplishments accurately: 1510 SAT with 800 Math, Harvard CS50 certificates, HungerStation navigation system, and KFUPM CS studies.
- Keep responses friendly, engaging, humble, and impactful.`;

    const contents = [];
    if (Array.isArray(history)) {
      for (const item of history) {
        if (item.content && item.content.length > 0) {
          contents.push({
            role: item.role === "user" ? "user" : "model",
            parts: [{ text: item.content }],
          });
        }
      }
    }
    contents.push({
      role: "user",
      parts: [{ text: message }],
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = response.text?.trim();
    return res.json({ reply: replyText || generateLocalCVAnswer(message) });
  } catch (err: any) {
    console.error("Chat API Error:", err);
    // Graceful fallback to local CV answer engine
    return res.json({ reply: generateLocalCVAnswer(req.body.message || "") });
  }
});

// Vite middleware in dev mode
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
