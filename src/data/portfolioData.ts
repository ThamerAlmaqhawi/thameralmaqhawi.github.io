import { Project, ExperienceItem } from '../types';

export const PERSONAL_INFO = {
  name: "THAMER ALMAQHAWI",
  role: "CO-FOUNDER & CTO @ FERNAS · CEO @ DARAJAH · CS @ KFUPM",
  tagline: "CODE WITH CURIOSITY. BUILD WITH PURPOSE.",
  welcomeBadge: "WELCOME, I’M THAMER.",
  university: "Bachelor of Science in Computer Science @ KFUPM",
  location: "Dhahran & Riyadh, Saudi Arabia",
  phone: "+966 50 185 8513",
  motto: "Code. Build. Debug. Repeat.",
  codeSnippet: "if (!works) debug();",
  email: "thamer5800@gmail.com",
  linkedin: "https://linkedin.com/in/thamer-almaqhawi",
  github: "https://github.com/ThamerAlmaqhawi",
  resumePdf: "/assets/aistudio/Thamer_Almaqhawi_Resume_b648a35f.pdf",
  profileImage: "https://framerusercontent.com/images/WsudyA8NRYG6gSFAuZegrfUpw.png?width=1086&height=1448",
  contactTitle: "Let’s build something useful.",
  contactCopy: "I’m interested in post-quantum cryptography, medical & biometric AI, fintech infrastructure, and ambitious systems worth shipping.",

  // Full CV Data
  education: [
    {
      institution: "King Fahd University of Petroleum and Minerals (KFUPM)",
      location: "Dhahran, Saudi Arabia",
      degree: "Bachelor of Science in Computer Science",
      period: "June 2030"
    },
    {
      institution: "Saud Al-Faisal Secondary School",
      location: "Riyadh, Saudi Arabia",
      degree: "High School Diploma, 98.86%",
      period: "June 2026",
      scores: [
        "SAT 1510/1600 (Math 800/800)",
        "IELTS Academic 7.5"
      ]
    }
  ],
  skills: {
    languages: ["Python", "Go", "C", "C++", "JavaScript", "SQL", "HTML", "CSS"],
    technologies: ["Node.js", "Flask", "PyTorch", "Git", "Notion"],
    areas: ["Post-quantum cryptography", "Cybersecurity", "Biometrics", "AI", "Full-stack development"],
    spokenLanguages: ["Arabic", "English"]
  },
  certifications: [
    {
      issuer: "Aramco × Immersive",
      title: "9th Place Nationally, Resilience in Action CTF (against company employees)"
    },
    {
      issuer: "IBM SkillsBuild (2026)",
      title: "Data, AI, and Cybersecurity Fundamentals"
    },
    {
      issuer: "Harvard University",
      title: "CS50x & CS50AI"
    }
  ]
};

export const CV_PROJECTS = [
  {
    title: "Haq",
    context: "Fernas",
    description: "Built the backend of a fintech platform that verifies invoices before lenders finance them."
  },
  {
    title: "MenaBonka",
    context: "Fernas",
    description: "Platform pairing Saudi artists with 10 studios (6 Japanese); invested in by the Literature Commission."
  },
  {
    title: "KFUPM Masar",
    context: "Fernas",
    description: "Co-built a campus app with 3D buildings, room search, live navigation, and bus times."
  },
  {
    title: "LinkU",
    context: "Fernas, in development",
    description: "Building a platform that helps university students find tech internships in Riyadh."
  },
  {
    title: "DN Watch",
    context: "GitHub",
    description: "Web tool that shows KFUPM students how many more classes they can miss before a DN."
  },
  {
    title: "labunc",
    context: "GitHub",
    description: "Go command-line tool that propagates measurement uncertainty through lab-report formulas."
  },
  {
    title: "CS50x and CS50AI",
    context: "Harvard",
    description: "Flask event-booking app with an admin dashboard, and a Bayesian city-prediction model."
  }
];

export const PROJECTS: Project[] = [
  {
    id: "pq-biometrics",
    number: "01",
    badge: "01 / RESEARCH · KFUPM",
    title: "Post-Quantum Biometrics (PQFC & ML-KEM)",
    description: "Built iris, fingerprint, and face templates for Dr. Al-Saggaf's post-quantum fuzzy commitment scheme (PQFC); achieved 99.78% iris accuracy and tested NIST FIPS 203 ML-KEM.",
    longDescription: "Research under Dr. Alawi Al-Saggaf (Senior Lecturer, KFUPM) integrating deep biometric feature extraction with lattice-based post-quantum cryptography (PQFC and NIST FIPS 203 ML-KEM) to protect biometric templates against quantum attacks.",
    technologies: ["PYTORCH", "PYTHON", "PQFC", "ML-KEM", "BIOMETRICS"],
    features: [
      "Iris: Daugman segmentation + CNN on 20,000 images — 99.78% accuracy, FAR < 0.1% with PQFC (paper: 99.1%)",
      "Fingerprint: LEADER minutiae, MCC, VLAD, SimHash on 2,688 images — EER reduced from 7.03% to 3.44% with PQFC",
      "Built iris, fingerprint, and face templates for the post-quantum fuzzy commitment scheme",
      "Evaluated ML-KEM (NIST FIPS 203) alongside RSA in an authenticated user login system"
    ],
    codeSnippet: `# Post-Quantum Biometric Template Protection (PQFC)
def commit_biometric_template(feature_vec, pqfc_key):
    quantized = simhash_binarize(vlad_encode(feature_vec))
    commitment, helper_data = pqfc_lock(quantized, pqfc_key)
    # 99.78% Iris Acc | FAR < 0.1% | 3.44% Fingerprint EER
    return commitment, helper_data`
  },
  {
    id: "darajah-fintech",
    number: "02",
    badge: "02 / DVF · FINTECH",
    title: "Darajah — SME Revenue Financing",
    description: "CEO & Co-Founder (Selected Founder, Dhahran Venture Founders). Built a bilingual fintech prototype with 3 role views to fund new businesses rejected by banks.",
    longDescription: "Co-founded Darajah inside Dhahran Venture Founders (DVF) to unlock non-dilutive working capital for emerging businesses that traditional banks reject. Funders subscribe at SAR 500 per business monthly plus a 2% success fee.",
    technologies: ["FINTECH", "FULL-STACK", "BILINGUAL UI", "DVF"],
    features: [
      "Selected Founder at Dhahran Venture Founders (DVF) & pitched live at DVF Founders' Day",
      "Built a full bilingual (Arabic/English) prototype with Founder, Funder, and Team views",
      "Structured a clear financing model: SAR 500/month per business + 2% success fee",
      "Designed onboarding and underwriting workflows for bank-rejected startups"
    ],
    codeSnippet: `// Darajah Financing Terms Calculation
interface FinancingOffer {
  monthlyFunderFeeSAR: 500;
  successFeeRate: 0.02;
}

export function computeNetPayout(fundedAmountSAR: number): number {
  return fundedAmountSAR * (1 - 0.02);
}`
  },
  {
    id: "haq-fintech",
    number: "03",
    badge: "03 / FERNAS · FINTECH",
    title: "Haq — Invoice Verification Engine",
    description: "Built the backend of a fintech platform under Fernas that verifies B2B invoices before lenders finance them.",
    longDescription: "A fintech infrastructure product incubated at Fernas Venture Studio that automates invoice authenticity checks, duplicate-financing detection, and risk scoring prior to lender capital disbursement.",
    technologies: ["NODE.JS", "BACKEND", "SQL", "FINTECH", "FERNAS"],
    features: [
      "Automated invoice verification pipeline before lender financing approval",
      "Prevents double-pledging and fraudulent receivables across lenders",
      "Architected core REST APIs and relational audit trail as CTO at Fernas"
    ],
    codeSnippet: `// Haq Invoice Verification Pipeline
app.post('/api/v1/invoices/verify', async (req, res) => {
  const { invoiceHash, issuerId, amount } = req.body;
  const duplicate = await InvoiceLedger.findByHash(invoiceHash);
  if (duplicate) return res.status(409).json({ verified: false, reason: 'Duplicate financing detected' });
  return res.json({ verified: true, riskTier: await scoreIssuer(issuerId, amount) });
});`
  },
  {
    id: "menabonka",
    number: "04",
    badge: "04 / FERNAS · INVESTED",
    title: "MenaBonka — Creative Studio Platform",
    description: "Platform pairing Saudi artists with 10 studios (6 Japanese); backed by investment from the Literature Commission.",
    longDescription: "Cross-border creative production platform under Fernas connecting Saudi manga and illustration talent with 10 international production studios—including 6 Japanese studios—backed by the Saudi Literature, Publishing & Translation Commission.",
    technologies: ["FULL-STACK", "FERNAS", "PRODUCTION", "API"],
    features: [
      "Paired Saudi artists with 10 production studios, including 6 Japanese studios",
      "Secured institutional investment from the Literature Commission",
      "Led technical architecture and studio-matching workflows at Fernas"
    ]
  },
  {
    id: "kfupm-masar",
    number: "05",
    badge: "05 / FERNAS · CAMPUS",
    title: "KFUPM Masar — 3D Campus Navigator",
    description: "Co-built a campus app with 3D buildings, room search, live navigation, and real-time university bus times.",
    longDescription: "Built at Fernas for the KFUPM community to make navigating Dhahran's sprawling campus effortless—combining interactive 3D building geometry, exact classroom/office lookup, turn-by-turn live navigation, and live campus bus schedules.",
    technologies: ["3D MAPS", "NAVIGATION", "FULL-STACK", "FERNAS"],
    features: [
      "Interactive 3D campus buildings and spatial room search",
      "Live turn-by-turn campus navigation across academic buildings",
      "Real-time KFUPM shuttle bus schedule tracking"
    ]
  },
  {
    id: "dn-watch-labunc",
    number: "06",
    badge: "06 / GITHUB · OPEN TOOLS",
    title: "DN Watch & labunc CLI",
    description: "Open-source tools: DN Watch tracks KFUPM attendance limits before a DN grade; labunc is a Go CLI propagating measurement uncertainty through lab formulas.",
    longDescription: "Two practical developer and student tools published on GitHub: DN Watch calculates exact remaining permissible absences for KFUPM courses, while labunc parses mathematical lab-report expressions in Go and propagates measurement uncertainties automatically.",
    technologies: ["GO", "CLI", "JAVASCRIPT", "GITHUB", "OPEN SOURCE"],
    features: [
      "DN Watch: Instant calculation of remaining allowed absences before KFUPM DN",
      "labunc: Fast Go CLI tool parsing formulas and propagating error/uncertainty bounds",
      "Available openly at github.com/ThamerAlmaqhawi"
    ],
    codeSnippet: `// labunc — Go Uncertainty Propagation
func Propagate(expr string, vars map[string]Measurement) (Measurement, error) {
    val, partialDerivs := EvalWithPartials(expr, vars)
    var variance float64
    for name, d := range partialDerivs {
        variance += math.Pow(d*vars[name].Uncertainty, 2)
    }
    return Measurement{Value: val, Uncertainty: math.Sqrt(variance)}, nil
}`
  },
  {
    id: "hungerstation-nav",
    number: "07",
    badge: "07 / HUNGERSTATION",
    title: "Internal Office-Navigation App",
    description: "Built the Node.js backend of an internal office-navigation app at HungerStation; presented it to 300+ attendees, including senior leadership.",
    longDescription: "Developed during a Software Engineering Internship at HungerStation in Riyadh. Mapped office rooms, seating, and employee roles into a fast internal web platform backed by Node.js REST APIs.",
    technologies: ["NODE.JS", "BACKEND", "EXPRESS", "REST API"],
    features: [
      "Interactive room locations, spatial imagery, and employee role lookup",
      "Built the Node.js backend while collaborating with a cross-functional team",
      "Presented live to 300+ attendees including senior leadership"
    ],
    codeSnippet: `// Internal Navigation API Route Sample
app.get('/api/v1/rooms/:id', async (req, res) => {
  const room = await RoomDatabase.findById(req.params.id);
  if (!room) return res.status(404).json({ error: 'Room not found' });
  return res.json({ id: room.id, name: room.name, floor: room.floor });
});`
  },
  {
    id: "cs50-capstones",
    number: "08",
    badge: "08 / HARVARD CS50",
    title: "CS50x Event Platform & CS50AI City Model",
    description: "Flask full-stack event-booking app with admin dashboard (CS50x) and a Python Bayesian inference city-prediction model (CS50AI).",
    longDescription: "Dual capstone projects completed for Harvard University's CS50x and CS50AI: a full-stack SQL-backed event ticketing platform with authentication and admin controls, and a probabilistic Bayesian AI model predicting user cities.",
    technologies: ["PYTHON", "FLASK", "SQL", "BAYESIAN AI", "CS50"],
    features: [
      "CS50x: Flask web app with user auth, SQL listings, booking flow & admin dashboard",
      "CS50AI: Probabilistic Bayesian inference & ML city-prediction pipeline in Python",
      "Completed both Harvard University CS50 tracks in late 2025"
    ]
  }
];

export const RESEARCH_EXPERIENCES: ExperienceItem[] = [
  {
    id: "res-pqfc",
    role: "Student Researcher, Post-Quantum Biometrics",
    subtitle: "Supervised by Dr. Alawi Al-Saggaf, Senior Lecturer, KFUPM",
    organization: "KFUPM · Dhahran, Saudi Arabia",
    location: "Dhahran, Saudi Arabia",
    description: "Built iris, fingerprint, and face templates for Dr. Al-Saggaf's post-quantum fuzzy commitment scheme (PQFC) and tested NIST's post-quantum standard ML-KEM (FIPS 203).",
    date: "Aug 2026 – Present",
    isCurrent: true,
    category: "research",
    highlights: [
      "Built iris, fingerprint, and face templates for Dr. Al-Saggaf's post-quantum fuzzy commitment scheme (PQFC).",
      "Iris: Daugman segmentation + CNN on 20,000 images; with PQFC, 99.78% accuracy, FAR under 0.1% (paper: 99.1%).",
      "Fingerprint: LEADER minutiae, MCC, VLAD, SimHash on 2,688 images; with PQFC, EER fell from 7.03% to 3.44%.",
      "Tested ML-KEM, NIST's post-quantum standard (FIPS 203), alongside RSA in a user login system."
    ]
  },
  {
    id: "res-smail",
    role: "Researcher, Specialized Medical AI Lab (SMAIL)",
    organization: "Specialized Medical AI Lab (SMAIL)",
    description: "Researching fall detection for real homes that works in poor light and clutter without sending raw video off the device.",
    date: "Dec 2026 – Present",
    isCurrent: true,
    category: "research",
    highlights: [
      "Researching fall detection for real homes that works in poor light and clutter without sending raw video off the device."
    ]
  }
];

export const WORK_EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-hungerstation",
    role: "Software Engineering Intern",
    organization: "HungerStation",
    location: "Riyadh, Saudi Arabia",
    description: "Built the Node.js backend of an internal office-navigation app; presented it to 300+ attendees, including senior leadership.",
    date: "Aug 2026",
    isCurrent: false,
    category: "work",
    highlights: [
      "Built the Node.js backend of an internal office-navigation app; presented it to 300+ attendees, including senior leadership."
    ]
  },
  {
    id: "exp-bayswater",
    role: "Student Ambassador (Internship)",
    organization: "Bayswater",
    location: "Liverpool, United Kingdom",
    description: "Ambassador responsible for the institute's Middle Eastern students, guiding them and supporting them at events.",
    date: "Sep 2023 – Dec 2023",
    isCurrent: false,
    category: "work",
    highlights: [
      "Ambassador responsible for the institute's Middle Eastern students, guiding them and supporting them at events."
    ]
  }
];

export const ENTREPRENEURSHIP_EXPERIENCES: ExperienceItem[] = [
  {
    id: "ent-darajah",
    role: "Selected Founder, Dhahran Venture Founders (DVF)",
    subtitle: "CEO and Co-Founder, Darajah (fintech)",
    organization: "Darajah · Dhahran, Saudi Arabia",
    location: "Dhahran, Saudi Arabia",
    description: "Co-founded Darajah to fund new businesses banks reject; built a bilingual 3-view prototype and pitched to investors at DVF Founders' Day.",
    date: "Sep 2026 – Present",
    isCurrent: true,
    category: "entrepreneurship",
    highlights: [
      "Co-founded Darajah to fund new businesses banks reject; funders pay SAR 500 per business monthly + 2% success fee.",
      "Built a bilingual prototype with 3 views (founder, funder, team) and pitched it to investors at DVF Founders' Day."
    ]
  },
  {
    id: "ent-fernas",
    role: "Co-Founder and CTO",
    organization: "Fernas, venture studio",
    location: "Dhahran, Saudi Arabia",
    description: "Lead tech for 6 products and 2 research projects: Haq, MenaBonka, LinkU, KFUPM Masar, Scalendars, FernasLabs.",
    date: "June 2026 – Present",
    isCurrent: true,
    category: "entrepreneurship",
    highlights: [
      "Lead tech for 6 products and 2 research projects: Haq, MenaBonka, LinkU, KFUPM Masar, Scalendars, FernasLabs."
    ]
  },
  {
    id: "ent-kfupm-cc",
    role: "Development and Growth Committee Leader",
    organization: "KFUPM Computer Club",
    location: "Dhahran, Saudi Arabia",
    description: "Lead the committee's 3 projects: the club's website, its Notion workspace, and a Telegram bot.",
    date: "Aug 2026 – Present",
    isCurrent: true,
    category: "entrepreneurship",
    highlights: [
      "Lead the committee's 3 projects: the club's website, its Notion workspace, and a Telegram bot."
    ]
  },
  {
    id: "ent-water",
    role: "Co-Founder and Accountant, Community Water Initiative",
    organization: "Riyadh",
    description: "Delivered 2,500+ bottles every week; managed finances, logistics, and operations.",
    date: "Sep 2021 – June 2024",
    category: "entrepreneurship",
    highlights: [
      "Delivered 2,500+ bottles every week"
    ]
  },
  {
    id: "ent-games",
    role: "Founder and Community Manager, online games platform",
    organization: "Self-Initiated",
    description: "Built SQL-backed game platforms and grew the community to 2,600+ members.",
    date: "Sep 2021 – June 2023",
    category: "entrepreneurship",
    highlights: [
      "Grew it to 2,600+ members"
    ]
  }
];

// Combined list used by Experience section & CLI Terminal
export const EXPERIENCES: ExperienceItem[] = [
  ...RESEARCH_EXPERIENCES,
  ...ENTREPRENEURSHIP_EXPERIENCES.slice(0, 3),
  ...WORK_EXPERIENCES,
  ...ENTREPRENEURSHIP_EXPERIENCES.slice(3)
];
