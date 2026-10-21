import { Project, ExperienceItem } from '../types';

export const PERSONAL_INFO = {
  name: "THAMER ALMAQHAWI",
  role: "CO-FOUNDER & CTO @ FERNAS · CS @ KFUPM",
  tagline: "CODE WITH CURIOSITY. BUILD WITH PURPOSE.",
  welcomeBadge: "WELCOME, I’M THAMER.",
  university: "Computer Science student at KFUPM.",
  location: "Riyadh & Dhahran, Saudi Arabia",
  phone: "+966 50 185 8513",
  motto: "Code. Build. Debug. Repeat.",
  codeSnippet: "if (!works) debug();",
  email: "thamer5800@gmail.com",
  linkedin: "https://linkedin.com/in/thamer-almaqhawi",
  profileImage: "https://framerusercontent.com/images/WsudyA8NRYG6gSFAuZegrfUpw.png?width=1086&height=1448",
  contactTitle: "Let’s build something useful.",
  contactCopy: "I’m interested in practical technology, thoughtful communities, and ambitious ideas worth shipping.",
  
  // Full CV Data
  education: [
    {
      institution: "King Fahd University of Petroleum & Minerals (KFUPM)",
      degree: "B.S. in Computer Science",
      period: "EXPECTED JUN 2030"
    },
    {
      institution: "Saud Al-Faisal Secondary School",
      degree: "High School Diploma · 98.86%",
      period: "JUN 2026",
      scores: [
        "SAT: 1510/1600 (800/800 Math)",
        "IELTS Academic: 7.5/9.0"
      ]
    }
  ],
  skills: {
    languages: ["Python", "C", "C++", "JavaScript", "SQL"],
    technologies: ["Flask", "HTML/CSS", "Git"],
    areas: ["Artificial Intelligence", "Full-Stack Development"]
  },
  certifications: [
    {
      issuer: "Harvard University",
      title: "CS50x — Introduction to Computer Science"
    },
    {
      issuer: "Harvard University",
      title: "CS50AI — Introduction to AI with Python"
    },
    {
      issuer: "IBM SkillsBuild (2026)",
      title: "Data Fundamentals · AI Fundamentals · Cybersecurity Fundamentals"
    }
  ]
};

export const CV_PROJECTS = [
  {
    title: "Office Navigation Web App",
    tagline: "HUNGERSTATION · AUG 2026",
    description: "Developed an internal web application that helps employees navigate office spaces by providing room locations, images, and room information. Primarily contributed to backend development using Node.js while collaborating with a cross-functional team."
  },
  {
    title: "Full-Stack Event Booking Platform",
    tagline: "CS50X FINAL PROJECT · OCT — NOV 2025",
    description: "Flask-based full-stack web app with user authentication, SQL database-backed event listings, and a complete booking flow with admin dashboard."
  },
  {
    title: "City Prediction AI Model",
    tagline: "CS50AI FINAL PROJECT · NOV — DEC 2025",
    description: "Python-based probabilistic AI model that predicts a user's city from behavioral and demographic data using Bayesian inference and machine learning techniques."
  }
];

export const PROJECTS: Project[] = [
  {
    id: "hungerstation-nav",
    number: "01",
    badge: "01 / INTERNAL PRODUCT",
    title: "Internal Employee Navigation Platform",
    description: "Developed an internal web application for navigating office spaces through room locations, images, and room information. Contributed to backend development using Node.js with a cross-functional team.",
    longDescription: "An enterprise interior navigation tool designed for HungerStation headquarters. It maps floor plans, room capacities, employee seating, and meeting room availability into an interactive, lightning-fast web dashboard.",
    technologies: ["NODE.JS", "BACKEND", "HUNGERSTATION", "EXPRESS", "REST API"],
    features: [
      "Interactive room location lookup with high-res spatial imagery",
      "Employee seating search and office department mapping",
      "RESTful backend API serving real-time room status",
      "Presented to 300+ employees and executive leadership"
    ],
    codeSnippet: `// Internal Navigation API Route Sample
app.get('/api/v1/rooms/:id', async (req, res) => {
  const room = await RoomDatabase.findById(req.params.id);
  if (!room) return res.status(404).json({ error: 'Room not found' });
  return res.json({ 
    id: room.id, 
    name: room.name, 
    floor: room.floor, 
    coordinates: room.coords, 
    occupants: room.currentOccupants 
  });
});`
  },
  {
    id: "cs50ai-city-pred",
    number: "02",
    badge: "CS50AI FINAL PROJECT · NOV — DEC 2025",
    title: "City Prediction AI Model",
    description: "Python-based probabilistic AI model that predicts a user's city from behavioral and demographic data using Bayesian inference and machine learning techniques.",
    longDescription: "A machine learning pipeline applying Bayesian Networks and probabilistic inference to classify user geographic distributions based on demographic and behavioral logs. Developed as the final project for Harvard's CS50AI.",
    technologies: ["PYTHON", "AI", "BAYESIAN INFERENCE", "MACHINE LEARNING", "CS50AI"],
    features: [
      "Bayesian probabilistic estimation for location inference",
      "Feature engineering from demographic & behavioral data",
      "High accuracy prediction benchmark across dataset",
      "Harvard CS50AI Capstone Project"
    ],
    codeSnippet: `import pomegranate as pg

# Bayesian Network definition for City Prediction
def build_city_prob_model(user_behavior):
    time_dist = pg.DiscreteDistribution({'morning': 0.3, 'evening': 0.7})
    city_node = pg.Node(time_dist, name="city_prediction")
    model = pg.BayesianNetwork("CS50AI City Predictor")
    model.add_state(city_node)
    model.bake()
    return model.predict_proba(user_behavior)`
  },
  {
    id: "event-booking",
    number: "03",
    badge: "CS50X FINAL PROJECT · OCT — NOV 2025",
    title: "Full-Stack Event Booking Platform",
    description: "Flask-based full-stack web app with user authentication, SQL database-backed event listings, and a complete booking flow with admin dashboard.",
    longDescription: "A high-performance full-stack web application with user authentication, relational SQL database-backed event listings, and an end-to-end booking flow including admin dashboard management. Developed as the final project for Harvard's CS50x.",
    technologies: ["FLASK", "PYTHON", "SQL", "HTML/CSS", "FULL-STACK"],
    features: [
      "User authentication and encrypted multi-role session management",
      "Dynamic event listings backed by relational SQL database",
      "Complete booking workflow and administrative dashboard",
      "Harvard CS50x Capstone Project"
    ],
    codeSnippet: `@app.route('/book', methods=['POST'])
@login_required
def book_event():
    event_id = request.form.get('event_id')
    user_id = session.get('user_id')
    
    # Check seat availability
    event = db.execute("SELECT * FROM events WHERE id = ?", event_id)
    if not event or event[0]['available_seats'] <= 0:
        return jsonify({"error": "Event sold out"}), 400
        
    db.execute("INSERT INTO bookings (user_id, event_id, booked_at) VALUES (?, ?, datetime('now'))", user_id, event_id)
    db.execute("UPDATE events SET available_seats = available_seats - 1 WHERE id = ?", event_id)
    return jsonify({"success": True, "message": "Booking confirmed"})`
  },
  {
    id: "games-community",
    number: "04",
    badge: "04 / COMMUNITY PLATFORM",
    title: "Online Games Platform & Community",
    description: "Built and managed SQL-backed platforms with custom scripts powering core functionality; grew and led an online community of 2,600+ members through content and engagement strategies.",
    longDescription: "An expansive multiplayer gaming architecture integrating custom player inventory systems, real-time sync with SQL databases, custom Lua server scripts, and active leadership of 2,600+ members.",
    technologies: ["SQL", "SCRIPTS", "LUA", "HTML", "CSS", "COMMUNITY"],
    features: [
      "Scaled and sustained an active gaming community of 2,600+ members",
      "Custom server-side Lua scripts powering core game functionality",
      "SQL database administration for user records and stats",
      "Web interface for community leaderboards and updates"
    ],
    codeSnippet: `-- Custom Lua Server Game Script
RegisterServerEvent("community:savePlayerData")
AddEventHandler("community:savePlayerData", function(playerId, data)
    local query = "UPDATE users SET score = @score, last_login = NOW() WHERE id = @id"
    exports.ghmattimysql:execute(query, {
        ['@score'] = data.score,
        ['@id'] = playerId
    }, function(affectedRows)
        print("Updated stats for player: " .. playerId)
    end)
end)`
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-fernas",
    role: "Co-Founder & CTO",
    organization: "Fernas · Venture Studio",
    description: "Co-founded a venture studio developing 6 startup products and 2 research works under FernasLabs; directing technical architecture, technology strategy, and engineering delivery.",
    date: "PRESENT",
    isCurrent: true,
    highlights: [
      "Venture Studio (6 Projects): LinkU, MenaBonka, KFUPM Masar, Scalendars, Haq (FinTech), and an exploratory prototype.",
      "FernasLabs (2 Research Works): Post-Quantum Computing research and an active prototype research project.",
      "Chief Technology Officer (CTO): Leading technical direction, systems architecture, and engineering execution across all ventures."
    ]
  },
  {
    id: "exp-1",
    role: "Technology Job Shadowing Intern",
    organization: "HungerStation · Riyadh, Saudi Arabia",
    description: "Built an internal web app that helps employees locate rooms and roles; presented the backend project to 300+ attendees including senior leadership.",
    date: "AUG 2026",
    isCurrent: false,
    highlights: [
      "Built an internal web app that helps employees locate rooms and roles",
      "Presented backend project to 300+ attendees including senior leadership"
    ]
  },
  {
    id: "exp-2",
    role: "Development & Growth Committee Leader",
    organization: "KFUPM Computer Club · Part-time · Dhahran, Saudi Arabia",
    description: "Lead technical initiatives and software projects, coordinating members’ strengths, roles, and professional growth.",
    date: "AUG 2026 — PRESENT",
    isCurrent: true,
    highlights: [
      "Lead technical initiatives and software projects",
      "Coordinating members’ strengths, roles, and professional growth"
    ]
  },
  {
    id: "exp-3",
    role: "Founder & Leader — Programming Club",
    organization: "Saud Al-Faisal Secondary School · Riyadh",
    description: "Founded and led a school programming club, delivering hands-on coding workshops to 36 students; guided the team to a 2nd-place finish in an Academic Teams Competition.",
    date: "SEP 2024 — JUN 2025",
    highlights: [
      "Delivering hands-on coding workshops to 36 students",
      "Guided the team to a 2nd-place finish in an Academic Teams Competition"
    ]
  },
  {
    id: "exp-4",
    role: "Co-Founder & Accountant — Community Water Initiative",
    organization: "Riyadh",
    description: "Co-founded a water distribution initiative delivering 2,500+ bottles weekly; managed finances, logistics, and volunteers.",
    date: "SEP 2021 — JUN 2024",
    highlights: [
      "Delivering 2,500+ bottles weekly to local communities",
      "Managed finances, logistics, and volunteers"
    ]
  },
  {
    id: "exp-5",
    role: "Student Ambassador — Bayswater (Internship)",
    organization: "Liverpool, United Kingdom",
    description: "Represented the institute as an official ambassador during a UK study program, supporting events and guiding students.",
    date: "SEP — DEC 2023",
    highlights: [
      "Represented the institute as an official ambassador during a UK study program",
      "Supporting events and guiding students"
    ]
  },
  {
    id: "exp-6",
    role: "Founder, Developer & Community Manager",
    organization: "Self-Initiated Project",
    description: "Built and managed SQL-backed platforms with custom scripts powering core functionality; grew and led an online community of 2,600+ members through content and engagement strategies.",
    date: "SEP 2021 — JUN 2023",
    highlights: [
      "Built and managed SQL-backed platforms with custom scripts powering core functionality",
      "Grew and led an online community of 2,600+ members through content and engagement strategies"
    ]
  }
];
