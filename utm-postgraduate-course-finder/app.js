'use strict';

(function () {
  const FALLBACK_PROGRAMMES = [
    {
      "id": "msc-bia",
      "code": "MECB",
      "title": "MSc Business Intelligence & Analytics",
      "faculty": "FC",
      "facultyLabel": "FC / FAI",
      "facultyFull": "Faculty of Computing & Faculty of Artificial Intelligence",
      "studyLevel": "Master's",
      "studyMode": "Coursework",
      "creditSummary": "40 Credits (Taught Modules + Master's Project)",
      "deliveryFormats": ["Mainstream", "Weekend", "ODL"],
      "duration": "1.5 – 2 Years",
      "intakes": "Feb 2027 (Mainstream & ODL), Sept 2027 (ODL)",
      "tuitionMYR": 15320,
      "tuitionODL_MYR": 19600,
      "feeNote": "MYR 15,320 (Mainstream / Weekend) or MYR 19,600 (100% ODL) for Malaysian citizens.",
      "entryRuleType": "general_coursework",
      "entrySummary": "Bachelor's CGPA ≥ 2.50, or CGPA < 2.50 with ≥ 5 years related working experience.",
      "apelA": "Eligible (APEL.A T-7, age ≥ 30)",
      "apelC": true,
      "mqrCode": "MQA/FA14021",
      "campus": "UTM Johor Bahru / UTM Kuala Lumpur / 100% Online (ODL)",
      "overview": "Designed for software engineers and analysts who want to master enterprise data warehousing, predictive analytics, and AI-driven business decision systems without pausing full-time employment.",
      "coreModules": [
        "Business Intelligence & Enterprise Analytics",
        "Big Data Management & Architecture",
        "Applied Machine Learning & Predictive Modelling",
        "Data Visualization & Executive Storytelling",
        "Master's Project (6 Credits)"
      ],
      "electives": [
        "Natural Language Processing & Text Analytics",
        "Cloud Data Engineering",
        "Supply Chain & Operations Analytics"
      ],
      "supervisorNote": "Project supervision assigned during Semester 2 for the 6-credit Master's Project.",
      "nonBusinessPrerequisite": ""
    },
    {
      "id": "master-se",
      "code": "MECS",
      "title": "Master of Software Engineering",
      "faculty": "FC",
      "facultyLabel": "FC",
      "facultyFull": "Faculty of Computing",
      "studyLevel": "Master's",
      "studyMode": "Coursework",
      "creditSummary": "40 Credits (Core Engineering + Electives + Project)",
      "deliveryFormats": ["Mainstream", "Weekend"],
      "duration": "1.5 – 2 Years",
      "intakes": "Feb 2027 (Mainstream & Weekend)",
      "tuitionMYR": 15320,
      "tuitionODL_MYR": null,
      "feeNote": "MYR 15,320 total Malaysian tuition across taught coursework and project.",
      "entryRuleType": "general_coursework",
      "entrySummary": "Bachelor's in Computing/STEM with CGPA ≥ 2.50, or CGPA < 2.50 with ≥ 5 years software industry experience.",
      "apelA": "Eligible (APEL.A T-7, age ≥ 30)",
      "apelC": true,
      "mqrCode": "MQA/FA09842",
      "campus": "UTM Johor Bahru & UTM Kuala Lumpur (Weekend)",
      "overview": "Equips practising software developers and technical leads with advanced software architecture, formal verification, DevSecOps automation, and agile quality engineering skills.",
      "coreModules": [
        "Advanced Software Architecture & Design",
        "Software Quality Assurance & Automated Testing",
        "Requirements Engineering & Formal Modelling",
        "DevOps & Cloud-Native Systems",
        "Software Engineering Master's Project"
      ],
      "electives": [
        "Secure Software Development Lifecycle",
        "Distributed Microservices Engineering",
        "Human-Computer Interaction & UX Systems"
      ],
      "supervisorNote": "Industry-aligned project supervised by Faculty of Computing academic staff.",
      "nonBusinessPrerequisite": ""
    },
    {
      "id": "msc-ai",
      "code": "MAIA",
      "title": "MSc Artificial Intelligence",
      "faculty": "FAI",
      "facultyLabel": "FAI",
      "facultyFull": "Faculty of Artificial Intelligence",
      "studyLevel": "Master's",
      "studyMode": "Coursework",
      "creditSummary": "40 Credits (AI Core + Applied Labs + Capstone)",
      "deliveryFormats": ["Mainstream", "ODL"],
      "duration": "1.5 – 2 Years",
      "intakes": "Feb 2027 (Mainstream & ODL), Sept 2027 (ODL)",
      "tuitionMYR": 16500,
      "tuitionODL_MYR": 19800,
      "feeNote": "MYR 16,500 (Mainstream) or MYR 19,800 (ODL) for Malaysian students.",
      "entryRuleType": "general_coursework",
      "entrySummary": "Bachelor's CGPA ≥ 2.50, or CGPA < 2.50 with ≥ 5 years relevant AI/IT experience.",
      "apelA": "Eligible (APEL.A T-7, age ≥ 30)",
      "apelC": true,
      "mqrCode": "MQA/PA16204",
      "campus": "UTM Kuala Lumpur & 100% Online (ODL)",
      "overview": "Focused on deep learning architectures, computer vision, generative AI deployment, and responsible AI governance under Malaysia's dedicated Faculty of Artificial Intelligence.",
      "coreModules": [
        "Deep Learning & Neural Architectures",
        "Natural Language Understanding & LLMs",
        "Computer Vision & Autonomous Perception",
        "AI Ethics, Safety & Governance",
        "Applied AI Capstone Project"
      ],
      "electives": [
        "Reinforcement Learning & Robotics",
        "Edge AI & Embedded Inference",
        "AI Systems Deployment (MLOps)"
      ],
      "supervisorNote": "Capstone project mentored by FAI research lab leads.",
      "nonBusinessPrerequisite": ""
    },
    {
      "id": "msc-cs-mixed",
      "code": "MECR",
      "title": "MSc Computer Science (Mixed Mode)",
      "faculty": "FC",
      "facultyLabel": "FC",
      "facultyFull": "Faculty of Computing",
      "studyLevel": "Master's",
      "studyMode": "Mixed Mode",
      "creditSummary": "21 Credits Coursework + 21 Credits Research Dissertation",
      "deliveryFormats": ["Mainstream"],
      "duration": "1.5 – 2.5 Years",
      "intakes": "Feb 2027 & Sept 2027",
      "tuitionMYR": 14820,
      "tuitionODL_MYR": null,
      "feeNote": "MYR 14,820 tuition; excludes MYR 1,500 Viva-Voce & MYR 250 Convocation fees.",
      "entryRuleType": "mixed_research",
      "entrySummary": "Bachelor's CGPA ≥ 2.75 (or CGPA 2.50–2.74 subject to internal faculty assessment).",
      "apelA": "Eligible (APEL.A T-7, age ≥ 30)",
      "apelC": false,
      "mqrCode": "MQA/FA08311",
      "campus": "UTM Johor Bahru",
      "overview": "Bridges advanced computing coursework with a substantial 21-credit research dissertation, ideal for engineers eyeing R&D leadership or future PhD progression.",
      "coreModules": [
        "Research Methodology in Computing",
        "Advanced Algorithms & Computational Theory",
        "Distributed Systems & Cloud Computing",
        "Research Dissertation (21 Credits)"
      ],
      "electives": [
        "Cybersecurity & Cryptography",
        "High-Performance Scientific Computing"
      ],
      "supervisorNote": "Requires a preliminary research proposal and supervisor matching prior to registration.",
      "nonBusinessPrerequisite": ""
    },
    {
      "id": "msc-sustainable-infra",
      "code": "MKAS",
      "title": "MSc Sustainable Infrastructure",
      "faculty": "Engineering",
      "facultyLabel": "Engineering (Civil)",
      "facultyFull": "Faculty of Civil Engineering",
      "studyLevel": "Master's",
      "studyMode": "Coursework",
      "creditSummary": "42 Credits (Core Civil Modules + Design Project)",
      "deliveryFormats": ["Mainstream", "Weekend"],
      "duration": "1.5 – 2.5 Years",
      "intakes": "Feb 2027 (Mainstream & Weekend)",
      "tuitionMYR": 20470,
      "tuitionODL_MYR": null,
      "feeNote": "MYR 20,470 total Malaysian tuition for Coursework mode.",
      "entryRuleType": "general_coursework",
      "entrySummary": "B.Eng. Civil or related degree with CGPA ≥ 2.50, or CGPA < 2.50 with ≥ 5 years site/project engineering experience.",
      "apelA": "Eligible (APEL.A T-7, age ≥ 30)",
      "apelC": true,
      "mqrCode": "MQA/FA11290",
      "campus": "UTM Johor Bahru & UTM Kuala Lumpur (Weekend)",
      "overview": "Prepares site and project engineers to deliver climate-resilient transport, green building infrastructure, and sustainable urban drainage systems across Malaysia.",
      "coreModules": [
        "Sustainable Infrastructure Planning & Life-Cycle Costing",
        "Green Construction Materials & Carbon Accounting",
        "Urban Hydrology & Flood Resilience Engineering",
        "Smart Transport & Geosynthetic Systems",
        "Integrated Infrastructure Project"
      ],
      "electives": [
        "BIM & Digital Twin Asset Management",
        "Environmental Impact & ESG Compliance"
      ],
      "supervisorNote": "Capstone design project guided by Faculty of Civil Engineering practitioners.",
      "nonBusinessPrerequisite": ""
    },
    {
      "id": "msc-systems-eng",
      "code": "MJSE",
      "title": "MSc Systems Engineering",
      "faculty": "MJIIT",
      "facultyLabel": "MJIIT",
      "facultyFull": "Malaysia-Japan International Institute of Technology (MJIIT)",
      "studyLevel": "Master's",
      "studyMode": "Mixed Mode",
      "creditSummary": "21 Credits Coursework + 21 Credits Research Dissertation",
      "deliveryFormats": ["Mainstream", "Weekend"],
      "duration": "1.5 – 2.5 Years",
      "intakes": "Feb 2027 & Sept 2027",
      "tuitionMYR": 17170,
      "tuitionODL_MYR": null,
      "feeNote": "MYR 17,170 Malaysian tuition; excludes MYR 1,500 Viva-Voce & MYR 250 Convocation fees.",
      "entryRuleType": "mixed_research",
      "entrySummary": "Bachelor's CGPA ≥ 2.75, or CGPA 2.50–2.74 via internal assessment (or ≥ 5 yrs site/project experience review).",
      "apelA": "Eligible (APEL.A T-7, age ≥ 30)",
      "apelC": false,
      "mqrCode": "MQA/FA12745",
      "campus": "UTM Kuala Lumpur (MJIIT)",
      "overview": "Combines Japanese monozukuri systems thinking with rigorous engineering research across complex industrial, infrastructure, and automation systems.",
      "coreModules": [
        "Systems Architecture & Model-Based Engineering",
        "Engineering Optimization & Reliability",
        "Research Methodology & Seminar",
        "Systems Engineering Dissertation (21 Credits)"
      ],
      "electives": [
        "Smart Manufacturing & Cyber-Physical Systems",
        "Energy Systems & Sustainability Analysis"
      ],
      "supervisorNote": "Lab access and joint Malaysia-Japan faculty co-supervision available upon proposal approval.",
      "nonBusinessPrerequisite": ""
    },
    {
      "id": "msc-eng-biz-mgmt",
      "code": "MKEB",
      "title": "MSc Engineering Business Management",
      "faculty": "Engineering",
      "facultyLabel": "Engineering / MJIIT",
      "facultyFull": "Faculty of Mechanical Engineering & MJIIT",
      "studyLevel": "Master's",
      "studyMode": "Coursework",
      "creditSummary": "42 Credits (Interdisciplinary Engineering + Management)",
      "deliveryFormats": ["Mainstream", "Weekend"],
      "duration": "1.5 – 3 Years",
      "intakes": "Feb 2027 (Mainstream & Weekend)",
      "tuitionMYR": 22620,
      "tuitionODL_MYR": null,
      "feeNote": "MYR 22,620 Malaysian tuition for interdisciplinary engineering leadership.",
      "entryRuleType": "general_coursework",
      "entrySummary": "Bachelor's CGPA ≥ 2.50, or CGPA < 2.50 with ≥ 5 years engineering or operations experience.",
      "apelA": "Eligible (APEL.A T-7, age ≥ 30)",
      "apelC": true,
      "mqrCode": "MQA/FA09115",
      "campus": "UTM Kuala Lumpur & UTM Johor Bahru (Weekend)",
      "overview": "Tailored for engineers moving into project director, plant operations, and technical management roles—bridging supply chain, financial governance, and engineering systems.",
      "coreModules": [
        "Engineering Project & Risk Management",
        "Operations Strategy & Lean Manufacturing",
        "Financial Management for Technical Leaders",
        "Technology Commercialisation & Innovation",
        "Industrial Management Capstone"
      ],
      "electives": [
        "Quality & Six Sigma Systems",
        "Global Procurement & Logistics"
      ],
      "supervisorNote": "Work-based capstone projects can be anchored to your current engineering employer.",
      "nonBusinessPrerequisite": ""
    },
    {
      "id": "mphil-civil",
      "code": "PKAR",
      "title": "MPhil Civil & Environmental Engineering",
      "faculty": "Engineering",
      "facultyLabel": "Engineering (Civil)",
      "facultyFull": "Faculty of Civil Engineering",
      "studyLevel": "Master's",
      "studyMode": "Research",
      "creditSummary": "Full Thesis Research + Mandatory Audit Seminar",
      "deliveryFormats": ["Mainstream"],
      "duration": "2 – 3 Years",
      "intakes": "Open Year-Round (Mainstream Intake: Feb 2027)",
      "tuitionMYR": 11600,
      "tuitionODL_MYR": null,
      "feeNote": "MYR 11,600 Malaysian tuition; excludes MYR 1,500 Viva-Voce & MYR 250 Convocation fees.",
      "entryRuleType": "mixed_research",
      "entrySummary": "Bachelor's CGPA ≥ 2.75, or CGPA 2.50–2.74 considered after internal assessment & proposal review.",
      "apelA": "Not applicable (Research pathway)",
      "apelC": false,
      "mqrCode": "MQA/FA04512",
      "campus": "UTM Johor Bahru",
      "overview": "Full-research Master's degree focused on geotechnical innovation, structural health monitoring, water quality treatment, and sustainable infrastructure research.",
      "coreModules": [
        "Research Methodology & Academic Writing (Audit)",
        "Directed Laboratory & Field Investigation",
        "Full MPhil Research Thesis & Viva-Voce"
      ],
      "electives": [
        "Structural & Earthquake Engineering Research Cluster",
        "Hydraulics & Coastal Sustainability Cluster"
      ],
      "supervisorNote": "Requires approved research proposal and confirmed Faculty of Civil Engineering supervisor before UTM SMARt submission.",
      "nonBusinessPrerequisite": ""
    },
    {
      "id": "engd-engineering",
      "code": "DEDG",
      "title": "Doctor of Engineering (EngD)",
      "faculty": "MJIIT",
      "facultyLabel": "Engineering / FAI / MJIIT",
      "facultyFull": "Faculty of Engineering, FAI & MJIIT",
      "studyLevel": "Doctoral",
      "studyMode": "Research",
      "creditSummary": "Applied Doctoral Research + Industry Innovation Thesis",
      "deliveryFormats": ["Mainstream", "Weekend"],
      "duration": "3 – 5 Years",
      "intakes": "Feb 2027 & Sept 2027",
      "tuitionMYR": 32320,
      "tuitionODL_MYR": null,
      "feeNote": "MYR 32,320 Malaysian tuition; excludes MYR 2,500 Doctoral Viva-Voce & MYR 250 Convocation fees.",
      "entryRuleType": "doctoral",
      "entrySummary": "Master's degree in Engineering/Computing + ≥ 3 years industry experience; or APEL.A T-8 (age ≥ 30).",
      "apelA": "Eligible (APEL.A T-8, age ≥ 30)",
      "apelC": false,
      "mqrCode": "MQA/FA13308",
      "campus": "UTM Johor Bahru & UTM Kuala Lumpur",
      "overview": "Practice-oriented engineering doctorate designed for senior technical leaders solving complex industrial R&D problems in partnership with their host organizations.",
      "coreModules": [
        "Advanced Engineering Research Design",
        "Technology Transfer & Industrial Innovation",
        "Applied Doctoral Thesis & Defence (Viva-Voce)"
      ],
      "electives": [
        "Autonomous Systems & AI Integration",
        "Resilient Civil & Energy Infrastructure"
      ],
      "supervisorNote": "Dual supervision (UTM Academic Supervisor + Industry Mentor) required alongside doctoral proposal.",
      "nonBusinessPrerequisite": ""
    },
    {
      "id": "ahibs-mba",
      "code": "MBSA",
      "title": "Master of Business Administration (MBA)",
      "faculty": "AHIBS",
      "facultyLabel": "AHIBS",
      "facultyFull": "Azman Hashim International Business School (AHIBS)",
      "studyLevel": "Master's",
      "studyMode": "Coursework",
      "creditSummary": "45 Credits (Core Business + Elective Track + Action Research)",
      "deliveryFormats": ["Mainstream", "Weekend", "ODL"],
      "duration": "1.5 – 4 Years (Weekend Package 2: 2–4 yrs; ODL: 1.5–3 yrs)",
      "intakes": "Feb 2027 (Mainstream & ODL), Sept 2027 (ODL)",
      "tuitionMYR": 22270,
      "tuitionODL_MYR": 22270,
      "feeNote": "MYR 22,270 Malaysian tuition (Mainstream, Weekend Package, and ODL). Eligible for up to 30% APEL.C credit transfer.",
      "entryRuleType": "mba_tiered",
      "entrySummary": "Tiered MBA rules: CGPA ≥ 3.50 (0 yrs exp); 3.00–3.49 (2 yrs exp); 2.00–2.99 (5 yrs exp); or APEL.A T-7 (age ≥ 30).",
      "apelA": "Eligible (APEL.A T-7, age ≥ 30)",
      "apelC": true,
      "mqrCode": "MQA/FA07891",
      "campus": "UTM Kuala Lumpur, UTM Johor Bahru (Weekend) & 100% ODL",
      "overview": "AACSB-aligned flagship MBA built for working Malaysian managers and regional leaders, offering flexible Weekend Packages and 100% ODL schedules with specialised elective tracks.",
      "coreModules": [
        "Strategic Management & Corporate Governance",
        "Financial Accounting & Managerial Economics",
        "Marketing Strategy & Digital Transformation",
        "Leading People & Organizational Change",
        "MBA Action Research / Consulting Project"
      ],
      "electives": [
        "Elective Block A: Business Analytics & AI Decisioning",
        "Elective Block B: Strategic Management & Global Trade",
        "Elective Block C: Technopreneurship & Innovation",
        "Elective Block D: Healthcare Management"
      ],
      "supervisorNote": "Action Research Project supervised in final year; non-business degree holders must complete prerequisite MBSA1303.",
      "nonBusinessPrerequisite": "MBSA1303"
    },
    {
      "id": "ahibs-dba",
      "code": "DBSA",
      "title": "Doctor of Business Administration (DBA)",
      "faculty": "AHIBS",
      "facultyLabel": "AHIBS",
      "facultyFull": "Azman Hashim International Business School (AHIBS)",
      "studyLevel": "Doctoral",
      "studyMode": "Mixed Mode",
      "creditSummary": "Taught Doctoral Seminars + Executive Research Dissertation",
      "deliveryFormats": ["Mainstream", "Weekend"],
      "duration": "3 – 5 Years",
      "intakes": "Feb 2027 & Sept 2027",
      "tuitionMYR": 49270,
      "tuitionODL_MYR": null,
      "feeNote": "MYR 49,270 Malaysian tuition; excludes MYR 2,500 Doctoral Viva-Voce & MYR 250 Convocation fees.",
      "entryRuleType": "doctoral",
      "entrySummary": "Master's / MBA with CGPA ≥ 3.00 and senior management experience; or APEL.A T-8 (age ≥ 30).",
      "apelA": "Eligible (APEL.A T-8, age ≥ 30)",
      "apelC": false,
      "mqrCode": "MQA/FA10462",
      "campus": "UTM Kuala Lumpur (Weekend Executive)",
      "overview": "Designed for C-suite executives, operations directors, and senior consultants seeking doctoral-level applied business research without leaving executive leadership.",
      "coreModules": [
        "Advanced Quantitative & Qualitative Business Research",
        "Contemporary Strategic Leadership Seminar",
        "Applied Business Theory & Policy",
        "Executive DBA Dissertation & Viva-Voce"
      ],
      "electives": [
        "Digital Business Ecosystems",
        "Sustainable Corporate Strategy"
      ],
      "supervisorNote": "Requires executive research proposal and AHIBS doctoral panel interview.",
      "nonBusinessPrerequisite": ""
    }
  ];

  const state = {
    programmes: [],
    compareIds: [],
    activePersona: null,
    modalProgrammeId: null,
    modalTab: 'curriculum',
    lastFocusedEl: null,
    filters: {
      query: '',
      faculties: [],
      level: 'all',
      mode: 'all',
      deliveries: [],
      apelOnly: false,
      sort: 'default',
    },
    eligibility: {
      programmeId: 'msc-bia',
      qual: 'bachelor',
      delivery: 'ODL',
      cgpa: 2.72,
      exp: 3,
      age: 27,
      bg: 'computing',
    },
    checkedDocs: {},
  };

  const PERSONAS = {
    nurul: {
      id: 'nurul',
      name: 'Nurul Aisyah (27)',
      summary:
        'Software Engineer in Selangor · B.Sc. Computer Science (CGPA 2.72, 3 yrs exp) · Seeking Weekend or 100% ODL IT Master’s.',
      filters: {
        query: '',
        faculties: ['FC', 'FAI'],
        level: "Master's",
        mode: 'all',
        deliveries: ['Weekend', 'ODL'],
        apelOnly: false,
      },
      eligibility: {
        programmeId: 'msc-bia',
        qual: 'bachelor',
        delivery: 'ODL',
        cgpa: 2.72,
        exp: 3,
        age: 27,
        bg: 'computing',
      },
    },
    ahmad: {
      id: 'ahmad',
      name: 'Ahmad Farhan (29)',
      summary:
        'Civil / Project Engineer in Johor Bahru · B.Eng. Civil (CGPA 2.45, 5 yrs exp) · Checking CGPA < 2.50 offset, Mixed Mode & viva fees.',
      filters: {
        query: '',
        faculties: ['Engineering', 'MJIIT'],
        level: 'all',
        mode: 'all',
        deliveries: [],
        apelOnly: false,
      },
      eligibility: {
        programmeId: 'msc-systems-eng',
        qual: 'bachelor',
        delivery: 'Mainstream',
        cgpa: 2.45,
        exp: 5,
        age: 29,
        bg: 'engineering',
      },
    },
    priya: {
      id: 'priya',
      name: 'Priya Nair (34)',
      summary:
        'Operations Manager in Kuala Lumpur · Bachelor’s (CGPA 2.88, 6+ yrs exp) · Exploring AHIBS MBA (Weekend/ODL), MBSA1303, APEL.A & APEL.C.',
      filters: {
        query: '',
        faculties: ['AHIBS'],
        level: 'all',
        mode: 'all',
        deliveries: ['Weekend', 'ODL'],
        apelOnly: false,
      },
      eligibility: {
        programmeId: 'ahibs-mba',
        qual: 'bachelor',
        delivery: 'Weekend',
        cgpa: 2.88,
        exp: 6,
        age: 34,
        bg: 'other',
      },
    },
  };

  // DOM helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function formatMYR(amount) {
    return 'MYR ' + Number(amount).toLocaleString('en-MY');
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getProgrammeById(id) {
    return state.programmes.find((p) => p.id === id) || null;
  }

  function showToast(message) {
    const container = $('#toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3200);
  }

  // Stage 1: Intake Countdown & Navigation
  function initIntakeCountdown() {
    const el = $('#intake-countdown');
    if (!el) return;
    const deadline = new Date('2027-01-31T23:59:59+08:00');
    const now = new Date();
    const diffMs = deadline.getTime() - now.getTime();
    const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    if (days > 1) {
      el.textContent = `${days} days remaining until 31 Jan 2027 close`;
    } else if (days === 1) {
      el.textContent = '1 day remaining until 31 Jan 2027 close';
    } else if (days === 0) {
      el.textContent = 'Closes today (31 Jan 2027)';
    } else {
      el.textContent = 'Feb 2027 Mainstream closed · Sept 2027 ODL open';
    }
  }

  function initMobileNav() {
    const toggle = $('#mobile-nav-toggle');
    const nav = $('#primary-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.addEventListener('click', (e) => {
      if (e.target.matches('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Stage 1: Personas & Study Mode Quick Guide
  function applyPersona(personaKey) {
    const persona = PERSONAS[personaKey];
    if (!persona) return;

    state.activePersona = personaKey;
    state.filters = {
      ...state.filters,
      ...persona.filters,
      faculties: [...persona.filters.faculties],
      deliveries: [...persona.filters.deliveries],
    };
    state.eligibility = { ...persona.eligibility };

    syncFilterControlsFromState();
    syncEligibilityControlsFromState();
    renderAll();

    const banner = $('#active-persona-banner');
    const clearBtn = $('#btn-clear-persona');
    if (banner) {
      banner.hidden = false;
      banner.innerHTML = `<strong>Active Persona — ${escapeHTML(persona.name)}:</strong> ${escapeHTML(persona.summary)}`;
    }
    if (clearBtn) clearBtn.hidden = false;

    $$('.persona-card-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.persona === personaKey);
    });

    showToast(`Applied ${persona.name} profile across filters, eligibility, and checklist.`);
  }

  function clearPersona() {
    state.activePersona = null;
    const banner = $('#active-persona-banner');
    const clearBtn = $('#btn-clear-persona');
    if (banner) banner.hidden = true;
    if (clearBtn) clearBtn.hidden = true;
    $$('.persona-card-btn').forEach((btn) => btn.classList.remove('active'));
    resetFilters(false);
    showToast('Persona cleared and all programme filters reset.');
  }

  function initPersonaAndStudyGuide() {
    $$('.persona-card-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyPersona(btn.dataset.persona));
    });

    const clearBtn = $('#btn-clear-persona');
    if (clearBtn) {
      clearBtn.addEventListener('click', clearPersona);
    }

    $$('.study-mode-card').forEach((card) => {
      card.addEventListener('click', () => {
        const mode = card.dataset.filterMode;
        state.filters.mode = state.filters.mode === mode ? 'all' : mode;
        syncFilterControlsFromState();
        renderSearchAndResults();
        const searchSec = $('#stage-search');
        if (searchSec) {
          searchSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // Stage 2: Search & Filtering
  function programmeMatchesFaculty(prog, selectedFaculties) {
    if (!selectedFaculties.length) return true;
    return selectedFaculties.some((fac) => {
      if (prog.faculty === fac) return true;
      if (fac === 'FAI' && prog.facultyLabel.includes('FAI')) return true;
      if (fac === 'MJIIT' && prog.facultyLabel.includes('MJIIT')) return true;
      if (fac === 'Engineering' && prog.facultyLabel.includes('Engineering')) return true;
      return false;
    });
  }

  function getFilteredProgrammes() {
    const f = state.filters;
    const q = f.query.trim().toLowerCase();

    const filtered = state.programmes.filter((p) => {
      if (q) {
        const haystack = [
          p.title,
          p.code,
          p.facultyLabel,
          p.facultyFull,
          p.studyMode,
          p.studyLevel,
          p.overview,
          p.nonBusinessPrerequisite,
          ...p.coreModules,
          ...p.electives,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (!programmeMatchesFaculty(p, f.faculties)) return false;
      if (f.level !== 'all' && p.studyLevel !== f.level) return false;
      if (f.mode !== 'all' && p.studyMode !== f.mode) return false;

      if (f.deliveries.length) {
        const hasDelivery = f.deliveries.some((d) => p.deliveryFormats.includes(d));
        if (!hasDelivery) return false;
      }

      if (f.apelOnly && !p.apelA.toLowerCase().includes('eligible')) return false;

      return true;
    });

    if (f.sort === 'fee-asc') {
      filtered.sort((a, b) => a.tuitionMYR - b.tuitionMYR);
    } else if (f.sort === 'fee-desc') {
      filtered.sort((a, b) => b.tuitionMYR - a.tuitionMYR);
    } else if (f.sort === 'title-asc') {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    return filtered;
  }

  function syncFilterControlsFromState() {
    const f = state.filters;
    const searchInput = $('#search-input');
    if (searchInput) searchInput.value = f.query;

    $$('#filter-faculty input[type="checkbox"]').forEach((cb) => {
      cb.checked = f.faculties.includes(cb.value);
    });

    $$('#filter-delivery input[type="checkbox"]').forEach((cb) => {
      cb.checked = f.deliveries.includes(cb.value);
    });

    $$('#filter-level .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.level === f.level);
    });

    $$('#filter-mode .seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === f.mode);
    });

    $$('.study-mode-card').forEach((card) => {
      card.classList.toggle('active', card.dataset.filterMode === f.mode);
    });

    const apelCb = $('#filter-apel');
    if (apelCb) apelCb.checked = f.apelOnly;

    const sortSel = $('#sort-select');
    if (sortSel) sortSel.value = f.sort;
  }

  function resetFilters(announce = true) {
    state.filters = {
      query: '',
      faculties: [],
      level: 'all',
      mode: 'all',
      deliveries: [],
      apelOnly: false,
      sort: 'default',
    };
    syncFilterControlsFromState();
    renderSearchAndResults();
    if (announce) showToast('All search filters cleared.');
  }

  function renderActiveChips() {
    const container = $('#active-chips');
    if (!container) return;
    const f = state.filters;
    const chips = [];

    if (f.query.trim()) {
      chips.push({ type: 'query', value: f.query.trim(), label: `Search: "${f.query.trim()}"` });
    }
    f.faculties.forEach((fac) => {
      chips.push({ type: 'faculty', value: fac, label: `Faculty: ${fac}` });
    });
    if (f.level !== 'all') {
      chips.push({ type: 'level', value: f.level, label: `Level: ${f.level}` });
    }
    if (f.mode !== 'all') {
      chips.push({ type: 'mode', value: f.mode, label: `Mode: ${f.mode}` });
    }
    f.deliveries.forEach((del) => {
      chips.push({ type: 'delivery', value: del, label: `Delivery: ${del}` });
    });
    if (f.apelOnly) {
      chips.push({ type: 'apel', value: 'true', label: 'APEL.A Eligible Only' });
    }

    container.innerHTML = chips
      .map(
        (c) => `
      <button type="button" class="filter-chip" data-chip-type="${escapeHTML(c.type)}" data-chip-value="${escapeHTML(c.value)}" aria-label="Remove ${escapeHTML(c.label)} filter">
        <span>${escapeHTML(c.label)}</span>
        <span aria-hidden="true">&times;</span>
      </button>
    `
      )
      .join('');
  }

  function renderSearchAndResults() {
    const filtered = getFilteredProgrammes();
    const countEl = $('#results-count');
    const gridEl = $('#programme-grid');

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${state.programmes.length} programmes`;
    }

    renderActiveChips();

    if (!gridEl) return;

    if (!filtered.length) {
      gridEl.innerHTML = `
        <div class="empty-results-card">
          <h3 class="empty-title">No matching programmes found</h3>
          <p class="empty-text">
            Try clearing a delivery format or faculty filter to inspect interdisciplinary options across UTM.
          </p>
          <button type="button" class="btn btn-primary btn-sm" id="btn-empty-reset">
            Reset All Filters
          </button>
        </div>
      `;
      const emptyReset = $('#btn-empty-reset');
      if (emptyReset) emptyReset.addEventListener('click', () => resetFilters(true));
      return;
    }

    gridEl.innerHTML = filtered
      .map((p) => {
        const isCompared = state.compareIds.includes(p.id);
        const feeText =
          p.tuitionODL_MYR && p.tuitionODL_MYR !== p.tuitionMYR
            ? `${formatMYR(p.tuitionMYR)} · ${formatMYR(p.tuitionODL_MYR)} (ODL)`
            : formatMYR(p.tuitionMYR);

        return `
        <article class="programme-card ${isCompared ? 'in-compare' : ''}" data-programme-id="${escapeHTML(p.id)}">
          <div>
            <p class="card-kicker">${escapeHTML(p.facultyLabel)} · ${escapeHTML(p.studyLevel)} · ${escapeHTML(p.code)}</p>
            <h3 class="card-title">${escapeHTML(p.title)}</h3>
            <p class="card-meta-line">
              <strong>${escapeHTML(p.studyMode)}</strong>
              <span aria-hidden="true">·</span>
              <span>${escapeHTML(p.creditSummary)}</span>
            </p>

            <div class="card-facts">
              <div>
                <span class="fact-label">Delivery Formats</span>
                <span class="fact-value">${escapeHTML(p.deliveryFormats.join(' · '))}</span>
              </div>
              <div>
                <span class="fact-label">Duration</span>
                <span class="fact-value tabular-nums">${escapeHTML(p.duration)}</span>
              </div>
              <div>
                <span class="fact-label">Malaysian Tuition</span>
                <span class="fact-value fee-value tabular-nums">${escapeHTML(feeText)}</span>
              </div>
              <div>
                <span class="fact-label">MQR Reference</span>
                <span class="fact-value tabular-nums">${escapeHTML(p.mqrCode)}</span>
              </div>
            </div>

            <p class="card-rule-note">${escapeHTML(p.entrySummary)}</p>
          </div>

          <div class="card-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-action="details" data-id="${escapeHTML(p.id)}">
              View Details
            </button>
            <button
              type="button"
              class="btn btn-secondary btn-sm ${isCompared ? 'btn-compare-active' : ''}"
              data-action="compare"
              data-id="${escapeHTML(p.id)}"
            >
              ${isCompared ? '✓ In Compare' : '+ Compare'}
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-action="check" data-id="${escapeHTML(p.id)}">
              Check Eligibility
            </button>
          </div>
        </article>
      `;
      })
      .join('');
  }

  function initFilterListeners() {
    const searchInput = $('#search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.filters.query = e.target.value;
        renderSearchAndResults();
      });
    }

    const facultyBox = $('#filter-faculty');
    if (facultyBox) {
      facultyBox.addEventListener('change', () => {
        state.filters.faculties = $$('#filter-faculty input:checked').map((cb) => cb.value);
        renderSearchAndResults();
      });
    }

    const deliveryBox = $('#filter-delivery');
    if (deliveryBox) {
      deliveryBox.addEventListener('change', () => {
        state.filters.deliveries = $$('#filter-delivery input:checked').map((cb) => cb.value);
        renderSearchAndResults();
      });
    }

    $$('#filter-level .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filters.level = btn.dataset.level;
        syncFilterControlsFromState();
        renderSearchAndResults();
      });
    });

    $$('#filter-mode .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filters.mode = btn.dataset.mode;
        syncFilterControlsFromState();
        renderSearchAndResults();
      });
    });

    const apelCb = $('#filter-apel');
    if (apelCb) {
      apelCb.addEventListener('change', (e) => {
        state.filters.apelOnly = e.target.checked;
        renderSearchAndResults();
      });
    }

    const sortSel = $('#sort-select');
    if (sortSel) {
      sortSel.addEventListener('change', (e) => {
        state.filters.sort = e.target.value;
        renderSearchAndResults();
      });
    }

    const resetBtn = $('#btn-reset-filters');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => resetFilters(true));
    }

    const chipsEl = $('#active-chips');
    if (chipsEl) {
      chipsEl.addEventListener('click', (e) => {
        const chip = e.target.closest('.filter-chip');
        if (!chip) return;
        const { chipType, chipValue } = chip.dataset;
        if (chipType === 'query') state.filters.query = '';
        if (chipType === 'faculty') {
          state.filters.faculties = state.filters.faculties.filter((x) => x !== chipValue);
        }
        if (chipType === 'level') state.filters.level = 'all';
        if (chipType === 'mode') state.filters.mode = 'all';
        if (chipType === 'delivery') {
          state.filters.deliveries = state.filters.deliveries.filter((x) => x !== chipValue);
        }
        if (chipType === 'apel') state.filters.apelOnly = false;
        syncFilterControlsFromState();
        renderSearchAndResults();
      });
    }

    const gridEl = $('#programme-grid');
    if (gridEl) {
      gridEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const { action, id } = btn.dataset;
        if (action === 'details') openModal(id);
        if (action === 'compare') toggleCompare(id);
        if (action === 'check') jumpToEligibility(id);
      });
    }
  }

  // Stage 3: Comparison Shortlist & Matrix
  function toggleCompare(id) {
    const prog = getProgrammeById(id);
    if (!prog) return;
    const idx = state.compareIds.indexOf(id);

    if (idx !== -1) {
      state.compareIds.splice(idx, 1);
      showToast(`Removed ${prog.title} from comparison.`);
    } else {
      if (state.compareIds.length >= 3) {
        showToast('Comparison limit reached (max 3 programmes). Remove one first.');
        return;
      }
      state.compareIds.push(id);
      showToast(`Added ${prog.title} to comparison (${state.compareIds.length}/3).`);
    }

    renderSearchAndResults();
    renderComparison();
    if (state.modalProgrammeId === id) {
      updateModalCompareButton();
    }
  }

  function clearCompare() {
    if (!state.compareIds.length) return;
    state.compareIds = [];
    renderSearchAndResults();
    renderComparison();
    showToast('Comparison shortlist cleared.');
  }

  function renderComparison() {
    const tray = $('#compare-tray');
    const trayItems = $('#tray-items');
    const emptyState = $('#compare-empty');
    const tableWrap = $('#compare-table-wrapper');
    const tableEl = $('#compare-table');
    const clearTopBtn = $('#btn-clear-compare');

    const selected = state.compareIds.map(getProgrammeById).filter(Boolean);

    if (tray && trayItems) {
      if (!selected.length) {
        tray.hidden = true;
      } else {
        tray.hidden = false;
        trayItems.innerHTML = selected
          .map(
            (p) => `
          <div class="tray-chip">
            <span title="${escapeHTML(p.title)}">${escapeHTML(p.code)}: ${escapeHTML(p.title)}</span>
            <button type="button" data-tray-remove="${escapeHTML(p.id)}" aria-label="Remove ${escapeHTML(p.title)}">&times;</button>
          </div>
        `
          )
          .join('');
      }
    }

    if (clearTopBtn) clearTopBtn.hidden = selected.length === 0;

    if (!emptyState || !tableWrap || !tableEl) return;

    if (!selected.length) {
      emptyState.hidden = false;
      tableWrap.hidden = true;
      tableEl.innerHTML = '';
      return;
    }

    emptyState.hidden = true;
    tableWrap.hidden = false;

    const headerCells = selected
      .map(
        (p) => `
      <th>
        <div class="compare-col-title">${escapeHTML(p.title)}</div>
        <div class="compare-col-sub">${escapeHTML(p.facultyLabel)} · ${escapeHTML(p.code)}</div>
        <div class="compare-col-actions">
          <button type="button" class="btn-col-action" data-compare-check="${escapeHTML(p.id)}">Check Eligibility</button>
          <button type="button" class="btn-col-action" data-compare-remove="${escapeHTML(p.id)}">Remove</button>
        </div>
      </th>
    `
      )
      .join('');

    const rows = [
      {
        label: 'Faculty / School',
        render: (p) => escapeHTML(p.facultyFull),
      },
      {
        label: 'Level & Study Mode',
        render: (p) => `<strong>${escapeHTML(p.studyLevel)}</strong> · ${escapeHTML(p.studyMode)}`,
      },
      {
        label: 'Credit Structure',
        render: (p) => `<span class="tabular-nums">${escapeHTML(p.creditSummary)}</span>`,
      },
      {
        label: 'Delivery Formats',
        render: (p) => escapeHTML(p.deliveryFormats.join(', ')),
      },
      {
        label: 'Duration & Intakes',
        render: (p) =>
          `<span class="tabular-nums">${escapeHTML(p.duration)}</span><br><small>${escapeHTML(p.intakes)}</small>`,
      },
      {
        label: 'Malaysian Tuition (MYR)',
        render: (p) => {
          const base = formatMYR(p.tuitionMYR);
          const odl =
            p.tuitionODL_MYR && p.tuitionODL_MYR !== p.tuitionMYR
              ? `<br><small class="tabular-nums">ODL: ${formatMYR(p.tuitionODL_MYR)}</small>`
              : '';
          return `<strong class="tabular-nums">${escapeHTML(base)}</strong>${odl}`;
        },
      },
      {
        label: 'Extra Mandatory Fees',
        render: (p) => {
          const viva =
            p.studyLevel === 'Doctoral'
              ? 'MYR 2,500 Viva-Voce'
              : p.studyMode === 'Coursework'
              ? 'No Viva-Voce'
              : 'MYR 1,500 Viva-Voce';
          return `<span class="tabular-nums">MYR 250 Convocation<br>${escapeHTML(viva)}</span>`;
        },
      },
      {
        label: 'Entry Requirement',
        render: (p) => escapeHTML(p.entrySummary),
      },
      {
        label: 'APEL.A / APEL.C',
        render: (p) =>
          `${escapeHTML(p.apelA)}${p.apelC ? ' · APEL.C up to 30% credit transfer' : ''}`,
      },
      {
        label: 'Electives / Supervision',
        render: (p) =>
          `${escapeHTML(p.electives.slice(0, 2).join('; '))}<br><small>${escapeHTML(p.supervisorNote)}</small>`,
      },
      {
        label: 'MQR Accreditation',
        render: (p) => `<span class="tabular-nums">${escapeHTML(p.mqrCode)}</span>`,
      },
    ];

    const bodyRows = rows
      .map(
        (r) => `
      <tr>
        <th scope="row">${escapeHTML(r.label)}</th>
        ${selected.map((p) => `<td>${r.render(p)}</td>`).join('')}
      </tr>
    `
      )
      .join('');

    tableEl.innerHTML = `
      <thead>
        <tr>
          <th class="row-label-col">Comparison Dimension</th>
          ${headerCells}
        </tr>
      </thead>
      <tbody>
        ${bodyRows}
      </tbody>
    `;
  }

  function initCompareListeners() {
    const clearTop = $('#btn-clear-compare');
    const clearTray = $('#btn-tray-clear');
    if (clearTop) clearTop.addEventListener('click', clearCompare);
    if (clearTray) clearTray.addEventListener('click', clearCompare);

    const trayItems = $('#tray-items');
    if (trayItems) {
      trayItems.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-tray-remove]');
        if (btn) toggleCompare(btn.dataset.trayRemove);
      });
    }

    const table = $('#compare-table');
    if (table) {
      table.addEventListener('click', (e) => {
        const removeBtn = e.target.closest('[data-compare-remove]');
        if (removeBtn) toggleCompare(removeBtn.dataset.compareRemove);
        const checkBtn = e.target.closest('[data-compare-check]');
        if (checkBtn) jumpToEligibility(checkBtn.dataset.compareCheck);
      });
    }
  }

  // Stage 3: Programme Detail Modal
  function openModal(id) {
    const prog = getProgrammeById(id);
    if (!prog) return;
    state.modalProgrammeId = id;
    state.modalTab = 'curriculum';
    state.lastFocusedEl = document.activeElement;

    const modal = $('#programme-modal');
    if (!modal) return;

    $('#modal-kicker').textContent = `${prog.facultyLabel} · ${prog.studyLevel} · ${prog.code}`;
    $('#modal-title').textContent = prog.title;

    updateModalTabButtons();
    renderModalBody();
    updateModalCompareButton();

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = $('#modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    const modal = $('#programme-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    state.modalProgrammeId = null;
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
      state.lastFocusedEl.focus();
    }
  }

  function updateModalTabButtons() {
    $$('.modal-tab').forEach((tab) => {
      const isActive = tab.dataset.modalTab === state.modalTab;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });
  }

  function updateModalCompareButton() {
    const btn = $('#modal-btn-compare');
    if (!btn || !state.modalProgrammeId) return;
    const inCompare = state.compareIds.includes(state.modalProgrammeId);
    btn.textContent = inCompare ? '✓ In Compare Shortlist' : '+ Compare';
    btn.classList.toggle('btn-compare-active', inCompare);
  }

  function renderModalBody() {
    const body = $('#modal-body');
    const prog = getProgrammeById(state.modalProgrammeId);
    if (!body || !prog) return;

    if (state.modalTab === 'curriculum') {
      body.innerHTML = `
        <div class="modal-section">
          <h4>Programme Overview</h4>
          <p>${escapeHTML(prog.overview)}</p>
        </div>
        <div class="modal-section">
          <h4>Core Modules &amp; Credit Structure (${escapeHTML(prog.creditSummary)})</h4>
          <ul class="modal-list">
            ${prog.coreModules.map((m) => `<li>${escapeHTML(m)}</li>`).join('')}
          </ul>
        </div>
        <div class="modal-section">
          <h4>Elective Blocks / Research Clusters</h4>
          <ul class="modal-list">
            ${prog.electives.map((el) => `<li>${escapeHTML(el)}</li>`).join('')}
          </ul>
        </div>
        <div class="modal-section">
          <h4>Supervision &amp; Delivery Schedule</h4>
          <p><strong>Campus / Mode:</strong> ${escapeHTML(prog.campus)} (${escapeHTML(prog.deliveryFormats.join(' · '))})</p>
          <p>${escapeHTML(prog.supervisorNote)}</p>
        </div>
      `;
    } else if (state.modalTab === 'entry') {
      body.innerHTML = `
        <div class="modal-section">
          <h4>Entry Requirement Rule</h4>
          <p>${escapeHTML(prog.entrySummary)}</p>
        </div>
        <div class="modal-section">
          <h4>APEL.A &amp; APEL.C Pathways</h4>
          <ul class="modal-list">
            <li><strong>APEL.A:</strong> ${escapeHTML(prog.apelA)}</li>
            <li><strong>APEL.C Credit Transfer:</strong> ${
              prog.apelC
                ? 'Eligible for up to 30% credit transfer of total graduating credits based on prior work or certified learning.'
                : 'Not applicable to full-research thesis credits.'
            }</li>
          </ul>
        </div>
        ${
          prog.nonBusinessPrerequisite
            ? `<div class="modal-section">
                <h4>Non-Business Applicant Prerequisite</h4>
                <p>Applicants without a prior Business/Management degree must complete prerequisite module <strong>${escapeHTML(prog.nonBusinessPrerequisite)}</strong> alongside core MBA coursework.</p>
              </div>`
            : ''
        }
      `;
    } else {
      const vivaFee =
        prog.studyLevel === 'Doctoral'
          ? 2500
          : prog.studyMode === 'Coursework'
          ? 0
          : 1500;
      body.innerHTML = `
        <div class="modal-section">
          <h4>Malaysian Tuition &amp; Mandatory Fees</h4>
          <p>${escapeHTML(prog.feeNote)}</p>
          <ul class="modal-list">
            <li class="tabular-nums">Base Tuition: ${escapeHTML(formatMYR(prog.tuitionMYR))}${
              prog.tuitionODL_MYR && prog.tuitionODL_MYR !== prog.tuitionMYR
                ? ` (${escapeHTML(formatMYR(prog.tuitionODL_MYR))} for ODL)`
                : ''
            }</li>
            <li class="tabular-nums">Convocation Fee (One-Time): MYR 250</li>
            <li class="tabular-nums">Viva-Voce / Thesis Exam Fee: ${
              vivaFee > 0 ? escapeHTML(formatMYR(vivaFee)) : 'MYR 0 (Coursework)'
            }</li>
          </ul>
        </div>
        <div class="modal-section">
          <h4>MQR Accreditation</h4>
          <p>MQA Reference Code: <strong class="tabular-nums">${escapeHTML(prog.mqrCode)}</strong> · Intakes: ${escapeHTML(prog.intakes)}</p>
        </div>
      `;
    }
  }

  function initModalListeners() {
    const modal = $('#programme-modal');
    if (!modal) return;

    $('#modal-close').addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });

    $$('.modal-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.modalTab = tab.dataset.modalTab;
        updateModalTabButtons();
        renderModalBody();
      });
    });

    $('#modal-btn-compare').addEventListener('click', () => {
      if (state.modalProgrammeId) toggleCompare(state.modalProgrammeId);
    });

    $('#modal-btn-check').addEventListener('click', () => {
      const id = state.modalProgrammeId;
      closeModal();
      if (id) jumpToEligibility(id);
    });
  }

  // Stage 4: Eligibility & Fees Checker
  function jumpToEligibility(programmeId) {
    state.eligibility.programmeId = programmeId;
    const prog = getProgrammeById(programmeId);
    if (prog && !prog.deliveryFormats.includes(state.eligibility.delivery)) {
      state.eligibility.delivery = prog.deliveryFormats[0];
    }
    syncEligibilityControlsFromState();
    renderEligibilityAndFees();
    renderChecklistAndMQR();
    const sec = $('#stage-eligibility');
    if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function populateProgrammeSelectors() {
    const optionsHTML = state.programmes
      .map(
        (p) =>
          `<option value="${escapeHTML(p.id)}">${escapeHTML(p.title)} (${escapeHTML(p.facultyLabel)} · ${escapeHTML(p.studyMode)})</option>`
      )
      .join('');

    const eligSel = $('#elig-programme');
    const applySel = $('#apply-programme-select');
    if (eligSel) eligSel.innerHTML = optionsHTML;
    if (applySel) applySel.innerHTML = optionsHTML;
  }

  function syncEligibilityControlsFromState() {
    const e = state.eligibility;
    if ($('#elig-programme')) $('#elig-programme').value = e.programmeId;
    if ($('#elig-qual')) $('#elig-qual').value = e.qual;
    if ($('#elig-delivery')) $('#elig-delivery').value = e.delivery;
    if ($('#elig-cgpa')) $('#elig-cgpa').value = Number(e.cgpa).toFixed(2);
    if ($('#elig-cgpa-range')) $('#elig-cgpa-range').value = Number(e.cgpa).toFixed(2);
    if ($('#cgpa-readout')) $('#cgpa-readout').textContent = Number(e.cgpa).toFixed(2);
    if ($('#elig-exp')) $('#elig-exp').value = e.exp;
    if ($('#elig-age')) $('#elig-age').value = e.age;
    if ($('#elig-bg')) $('#elig-bg').value = e.bg;
    if ($('#apply-programme-select')) $('#apply-programme-select').value = e.programmeId;
  }

  function evaluateEligibility(prog, input) {
    const notes = [];
    const cgpa = Number(input.cgpa) || 0;
    const exp = Number(input.exp) || 0;
    const age = Number(input.age) || 0;
    const rule = prog.entryRuleType;

    let statusClass = 'status-ok';
    let badgeText = 'ELIGIBLE';
    let headline = 'You meet the standard entry criteria';
    let reason = '';

    // APEL.A alternative check for STPM/Diploma or shortfall
    const apelEligible = age >= 30 && prog.apelA.toLowerCase().includes('eligible');

    if (input.qual === 'stpm_diploma') {
      if (apelEligible) {
        statusClass = 'status-warn';
        badgeText = 'APEL.A PATHWAY ELIGIBLE';
        headline = `Eligible via APEL.A (${prog.studyLevel === 'Doctoral' ? 'Level T-8' : 'Level T-7'})`;
        reason = `At age ${age} (≥ 30) with STPM/Diploma and ${exp} years of work experience, you may apply through MQA APEL.A (${prog.studyLevel === 'Doctoral' ? 'T-8' : 'T-7'}) certification.`;
      } else {
        statusClass = 'status-err';
        badgeText = 'NOT YET ELIGIBLE';
        headline = 'Requires Bachelor’s degree or APEL.A (Age 30+)';
        reason = `STPM/Diploma holders must be aged 30 or above with relevant work experience to enter via APEL.A (${prog.apelA}).`;
      }
    } else if (rule === 'general_coursework') {
      if (cgpa >= 2.5) {
        statusClass = 'status-ok';
        badgeText = 'ELIGIBLE · DIRECT ENTRY';
        headline = 'Qualifies for General Coursework Admission';
        reason = `Your CGPA of ${cgpa.toFixed(2)} meets the ≥ 2.50 general Coursework threshold.`;
      } else if (exp >= 5) {
        statusClass = 'status-ok';
        badgeText = 'ELIGIBLE · WORK EXPERIENCE OFFSET';
        headline = 'Qualifies via 5-Year Working Experience Rule';
        reason = `Although CGPA (${cgpa.toFixed(2)}) is below 2.50, your ${exp} years of related working experience satisfy UTM's ≥ 5-year industry offset rule.`;
      } else if (apelEligible && exp >= 3) {
        statusClass = 'status-warn';
        badgeText = 'APEL.A PATHWAY AVAILABLE';
        headline = 'Consider APEL.A (T-7) Entry Route';
        reason = `CGPA ${cgpa.toFixed(2)} with ${exp} yrs experience is below the 5-year offset, but at age ${age} (≥ 30) you can qualify via MQA APEL.A T-7 assessment.`;
      } else {
        statusClass = 'status-err';
        badgeText = 'NOT YET ELIGIBLE';
        headline = `Needs ${Math.max(0, 5 - exp)} more year(s) of experience or APEL.A`;
        reason = `Coursework entry below CGPA 2.50 requires at least 5 years of related working experience (you entered ${exp} yrs).`;
      }
    } else if (rule === 'mixed_research') {
      if (cgpa >= 2.75) {
        statusClass = 'status-ok';
        badgeText = 'ELIGIBLE · DIRECT ENTRY';
        headline = 'Qualifies for Mixed Mode / Research Admission';
        reason = `Your CGPA of ${cgpa.toFixed(2)} meets the ≥ 2.75 Mixed Mode & Research standard. Prepare a research proposal and supervisor alignment.`;
      } else if (cgpa >= 2.5) {
        statusClass = 'status-warn';
        badgeText = 'CONDITIONAL · INTERNAL ASSESSMENT';
        headline = 'Considered After Internal Faculty Assessment';
        reason = `CGPA ${cgpa.toFixed(2)} falls in the 2.50–2.74 band; admission is subject to internal faculty assessment, research proposal review, and supervisor availability.`;
      } else if (exp >= 5) {
        statusClass = 'status-warn';
        badgeText = 'SPECIAL REVIEW · PROPOSAL REQUIRED';
        headline = 'Mixed Mode/Research prefers CGPA ≥ 2.50; Coursework offset available';
        reason = `Your CGPA (${cgpa.toFixed(2)}) is below 2.50. While your ${exp} yrs of site/project experience directly qualifies you for Coursework Master's (e.g., MSc Sustainable Infrastructure or MSc Engineering Business Management), Mixed Mode/Research requires faculty assessment & strong research proposal approval.`;
      } else {
        statusClass = 'status-err';
        badgeText = 'NOT YET ELIGIBLE';
        headline = 'Below Mixed Mode / Research CGPA Threshold';
        reason = `Mixed Mode and Research programmes normally require CGPA ≥ 2.75 (or 2.50–2.74 with internal assessment).`;
      }
    } else if (rule === 'mba_tiered') {
      if (cgpa >= 3.5) {
        statusClass = 'status-ok';
        badgeText = 'ELIGIBLE · MBA TIER 1';
        headline = 'Qualifies for Direct MBA Entry (No Experience Required)';
        reason = `CGPA ${cgpa.toFixed(2)} (≥ 3.50) satisfies AHIBS MBA Tier 1 direct entry.`;
      } else if (cgpa >= 3.0) {
        if (exp >= 2) {
          statusClass = 'status-ok';
          badgeText = 'ELIGIBLE · MBA TIER 2';
          headline = 'Qualifies via MBA Tier 2 (CGPA 3.00–3.49 + ≥ 2 yrs exp)';
          reason = `Your CGPA (${cgpa.toFixed(2)}) and ${exp} years of work experience meet AHIBS MBA Tier 2 entry.`;
        } else {
          statusClass = 'status-err';
          badgeText = 'EXPERIENCE SHORTFALL · MBA TIER 2';
          headline = 'Requires at least 2 years of work experience';
          reason = `For CGPA 3.00–3.49, AHIBS MBA requires ≥ 2 years of working experience (currently ${exp} yrs).`;
        }
      } else if (cgpa >= 2.0) {
        if (exp >= 5) {
          statusClass = 'status-ok';
          badgeText = 'ELIGIBLE · MBA TIER 3';
          headline = 'Qualifies via MBA Tier 3 (CGPA 2.00–2.99 + ≥ 5 yrs exp)';
          reason = `Your CGPA (${cgpa.toFixed(2)}) paired with ${exp} years of management/industry experience meets AHIBS MBA Tier 3 admission.`;
        } else if (apelEligible) {
          statusClass = 'status-warn';
          badgeText = 'APEL.A T-7 PATHWAY AVAILABLE';
          headline = 'Consider APEL.A (T-7) for AHIBS MBA';
          reason = `Tier 3 requires 5 years of experience for CGPA 2.00–2.99, or you may apply via APEL.A T-7 (age ${age} ≥ 30).`;
        } else {
          statusClass = 'status-err';
          badgeText = 'EXPERIENCE SHORTFALL · MBA TIER 3';
          headline = `Requires ≥ 5 years experience for CGPA 2.00–2.99`;
          reason = `With CGPA ${cgpa.toFixed(2)}, AHIBS MBA requires 5 years of work experience (currently ${exp} yrs).`;
        }
      } else if (apelEligible) {
        statusClass = 'status-warn';
        badgeText = 'APEL.A T-7 PATHWAY AVAILABLE';
        headline = 'Eligible to Apply via MQA APEL.A (T-7)';
        reason = `At age ${age} (≥ 30), MQA APEL.A T-7 provides an alternative admission route.`;
      } else {
        statusClass = 'status-err';
        badgeText = 'NOT YET ELIGIBLE';
        headline = 'Below Minimum MBA CGPA Tier (2.00)';
        reason = 'Standard MBA admission requires CGPA ≥ 2.00 with 5 years experience, or APEL.A T-7 at age 30+.';
      }
    } else if (rule === 'doctoral') {
      if (input.qual === 'master' && cgpa >= 3.0) {
        statusClass = 'status-ok';
        badgeText = 'ELIGIBLE · DOCTORAL ENTRY';
        headline = 'Qualifies for Doctoral Admission';
        reason = `Master's qualification with CGPA ${cgpa.toFixed(2)} and ${exp} yrs experience meets doctoral entry requirements (subject to proposal & panel interview).`;
      } else if (apelEligible) {
        statusClass = 'status-warn';
        badgeText = 'APEL.A T-8 PATHWAY AVAILABLE';
        headline = 'Doctoral Entry Available via APEL.A (T-8)';
        reason = `At age ${age} (≥ 30) with ${exp} yrs senior experience, candidates may apply via MQA APEL.A Level T-8.`;
      } else {
        statusClass = 'status-warn';
        badgeText = 'MASTER’S DEGREE TYPICALLY REQUIRED';
        headline = 'Verify Master’s / Fast-Track Qualification';
        reason = 'EngD and DBA normally require a recognized Master’s degree (or first-class Bachelor’s fast-track / APEL.A T-8 at age 30+).';
      }
    }

    // Domain-specific advisory notes
    if (prog.nonBusinessPrerequisite && input.bg !== 'business') {
      notes.push(
        `<strong>Non-Business MBA Prerequisite (${escapeHTML(prog.nonBusinessPrerequisite)}):</strong> Because your prior field is non-business, you are required to complete prerequisite course <strong>${escapeHTML(prog.nonBusinessPrerequisite)}</strong>.`
      );
    }

    if (prog.apelC) {
      notes.push(
        '<strong>APEL.C Credit Transfer:</strong> Up to <strong>30% of total graduating credits</strong> may be exempted via APEL.C prior experiential learning assessment.'
      );
    }

    if (age >= 30 && prog.apelA.toLowerCase().includes('eligible') && input.qual !== 'stpm_diploma') {
      notes.push(
        `<strong>APEL.A Option Active (Age ${age}):</strong> You also meet the minimum age (30+) to use ${escapeHTML(prog.apelA)} if needed.`
      );
    }

    if (!prog.deliveryFormats.includes(input.delivery)) {
      notes.push(
        `<strong>Delivery Format Note:</strong> ${escapeHTML(prog.title)} runs via <strong>${escapeHTML(prog.deliveryFormats.join(' / '))}</strong> (selected "${escapeHTML(input.delivery)}" is not offered for this programme).`
      );
    }

    return { statusClass, badgeText, headline, reason, notes };
  }

  function renderEligibilityAndFees() {
    const prog = getProgrammeById(state.eligibility.programmeId);
    if (!prog) return;

    const resultEl = $('#eligibility-result');
    const feeEl = $('#fee-breakdown');
    const res = evaluateEligibility(prog, state.eligibility);

    if (resultEl) {
      resultEl.innerHTML = `
        <span class="status-banner ${res.statusClass}">${escapeHTML(res.badgeText)}</span>
        <h3 class="result-headline">${escapeHTML(res.headline)}</h3>
        <p class="result-reason">${escapeHTML(res.reason)}</p>
        ${
          res.notes.length
            ? `<ul class="rule-notes-list">${res.notes.map((n) => `<li>${n}</li>`).join('')}</ul>`
            : ''
        }
      `;
    }

    if (feeEl) {
      const isODLSelected =
        state.eligibility.delivery === 'ODL' && prog.deliveryFormats.includes('ODL');
      const baseTuition =
        isODLSelected && prog.tuitionODL_MYR ? prog.tuitionODL_MYR : prog.tuitionMYR;
      const convoFee = 250;
      const vivaFee =
        prog.studyLevel === 'Doctoral'
          ? 2500
          : prog.studyMode === 'Coursework'
          ? 0
          : 1500;
      const totalMYR = baseTuition + convoFee + vivaFee;

      const tuitionLabel =
        isODLSelected && prog.tuitionODL_MYR && prog.tuitionODL_MYR !== prog.tuitionMYR
          ? 'Malaysian Tuition (100% ODL Rate)'
          : 'Malaysian Tuition (Base Programme)';

      feeEl.innerHTML = `
        <h3 class="card-section-heading">Transparent Malaysian MYR Fee Breakdown</h3>
        <table class="fee-table">
          <tbody>
            <tr>
              <th scope="row">${escapeHTML(tuitionLabel)}</th>
              <td class="tabular-nums">${escapeHTML(formatMYR(baseTuition))}</td>
            </tr>
            <tr>
              <th scope="row">Convocation Fee (One-time Mandatory)</th>
              <td class="tabular-nums">${escapeHTML(formatMYR(convoFee))}</td>
            </tr>
            <tr>
              <th scope="row">Viva-Voce / Thesis Exam (${escapeHTML(prog.studyLevel === 'Doctoral' ? 'Doctoral' : prog.studyMode)})</th>
              <td class="tabular-nums">${vivaFee > 0 ? escapeHTML(formatMYR(vivaFee)) : 'MYR 0 (Coursework)'}</td>
            </tr>
            <tr class="fee-total-row">
              <th scope="row">Estimated Total Mandatory Cost</th>
              <td class="tabular-nums">${escapeHTML(formatMYR(totalMYR))}</td>
            </tr>
          </tbody>
        </table>
        <p class="fee-footnote">
          Published tuition excludes optional campus hostel accommodation. ${
            prog.apelC
              ? 'Up to 30% credit exemption under APEL.C may reduce total taught-credit fees.'
              : ''
          }
        </p>
      `;
    }
  }

  function initEligibilityListeners() {
    const form = $('#eligibility-form');
    if (!form) return;

    $('#elig-programme').addEventListener('change', (e) => {
      state.eligibility.programmeId = e.target.value;
      const prog = getProgrammeById(e.target.value);
      if (prog && !prog.deliveryFormats.includes(state.eligibility.delivery)) {
        state.eligibility.delivery = prog.deliveryFormats[0];
        $('#elig-delivery').value = state.eligibility.delivery;
      }
      if ($('#apply-programme-select')) {
        $('#apply-programme-select').value = state.eligibility.programmeId;
      }
      renderEligibilityAndFees();
      renderChecklistAndMQR();
    });

    $('#elig-qual').addEventListener('change', (e) => {
      state.eligibility.qual = e.target.value;
      renderEligibilityAndFees();
      renderChecklistAndMQR();
    });

    $('#elig-delivery').addEventListener('change', (e) => {
      state.eligibility.delivery = e.target.value;
      renderEligibilityAndFees();
    });

    const syncCgpa = (val) => {
      const clamped = Math.min(4, Math.max(0, Number(val) || 0));
      state.eligibility.cgpa = clamped;
      $('#elig-cgpa-range').value = clamped.toFixed(2);
      $('#cgpa-readout').textContent = clamped.toFixed(2);
      renderEligibilityAndFees();
      renderChecklistAndMQR();
    };

    $('#elig-cgpa-range').addEventListener('input', (e) => {
      $('#elig-cgpa').value = Number(e.target.value).toFixed(2);
      syncCgpa(e.target.value);
    });

    $('#elig-cgpa').addEventListener('input', (e) => {
      syncCgpa(e.target.value);
    });

    $('#elig-exp').addEventListener('input', (e) => {
      state.eligibility.exp = Math.max(0, Number(e.target.value) || 0);
      renderEligibilityAndFees();
      renderChecklistAndMQR();
    });

    $('#elig-age').addEventListener('input', (e) => {
      state.eligibility.age = Math.max(18, Number(e.target.value) || 18);
      renderEligibilityAndFees();
      renderChecklistAndMQR();
    });

    $('#elig-bg').addEventListener('change', (e) => {
      state.eligibility.bg = e.target.value;
      renderEligibilityAndFees();
      renderChecklistAndMQR();
    });
  }

  // Stage 5: Adaptive Pre-Application Checklist & MQR
  function buildChecklistItems(prog, elig) {
    const items = [
      {
        key: 'mykad',
        title: 'Malaysian Identity Card (MyKad)',
        desc: 'Clear front-and-back PDF scan for Malaysian citizen fee verification.',
      },
      {
        key: 'transcripts',
        title:
          prog.studyLevel === 'Doctoral'
            ? "Bachelor's & Master's Degree Scrolls and Official Transcripts"
            : "Bachelor's Degree Scroll & Complete Academic Transcripts",
        desc: 'Certified academic records displaying final CGPA and senate conferment.',
      },
      {
        key: 'cv',
        title: 'Updated Curriculum Vitae (CV)',
        desc: 'Chronological employment summary, project scope, and technical responsibilities.',
      },
      {
        key: 'photo',
        title: 'Passport-Sized Photograph (Digital)',
        desc: 'Recent formal photo meeting UTM SMARt upload dimensions.',
      },
    ];

    if (prog.studyMode === 'Mixed Mode' || prog.studyMode === 'Research') {
      items.push({
        key: 'research_proposal',
        title: 'Preliminary Research Proposal (3–5 Pages)',
        desc: 'Required for Mixed Mode (21+21 cr) and Research programmes: include problem statement, objectives, and methodology.',
      });
      items.push({
        key: 'supervisor_match',
        title: 'Potential Faculty Supervisor Alignment',
        desc: 'Identify 1–2 UTM supervisors whose research cluster matches your proposal.',
      });
    }

    if (prog.nonBusinessPrerequisite && elig.bg !== 'business') {
      items.push({
        key: 'mbsa1303_note',
        title: `Acknowledge Non-Business Prerequisite (${prog.nonBusinessPrerequisite})`,
        desc: 'Non-business Bachelor’s applicants must complete MBSA1303 alongside core MBA coursework.',
      });
    }

    if (elig.cgpa < 2.5 || (prog.entryRuleType === 'mba_tiered' && elig.cgpa < 3.5)) {
      items.push({
        key: 'employer_letter',
        title: 'Employer Work Experience Verification Letter',
        desc: `Confirms ${elig.exp} year(s) of relevant industry/management experience for CGPA offset or MBA tier verification.`,
      });
    }

    if (elig.qual === 'stpm_diploma' || (elig.age >= 30 && prog.apelA.toLowerCase().includes('eligible'))) {
      items.push({
        key: 'apel_portfolio',
        title: 'MQA APEL.A / APEL.C Supporting Portfolio (If Claiming APEL)',
        desc: 'Optional unless applying via APEL.A (age 30+) or requesting up to 30% APEL.C credit exemption.',
        optional: elig.qual !== 'stpm_diploma',
      });
    }

    return items;
  }

  function renderChecklistAndMQR() {
    const prog = getProgrammeById(state.eligibility.programmeId);
    if (!prog) return;

    const items = buildChecklistItems(prog, state.eligibility);
    const listEl = $('#checklist-items');
    const contextNote = $('#checklist-context-note');
    const validationBox = $('#checklist-validation');

    if (validationBox) validationBox.hidden = true;

    if (contextNote) {
      const adaptTags = [];
      if (prog.studyMode === 'Mixed Mode' || prog.studyMode === 'Research') {
        adaptTags.push('Research Proposal & Supervisor added');
      }
      if (prog.nonBusinessPrerequisite && state.eligibility.bg !== 'business') {
        adaptTags.push(`${prog.nonBusinessPrerequisite} MBA prerequisite added`);
      }
      if (state.eligibility.cgpa < 2.5) {
        adaptTags.push('Employer Verification added for CGPA < 2.50 offset');
      }
      contextNote.textContent = adaptTags.length
        ? `Checklist adapted for ${prog.title}: ${adaptTags.join(' · ')}.`
        : `Standard Malaysian Coursework checklist active for ${prog.title}.`;
    }

    if (listEl) {
      listEl.innerHTML = items
        .map((item) => {
          const isChecked = Boolean(state.checkedDocs[item.key]);
          return `
          <li>
            <label class="checklist-item ${isChecked ? 'checked' : ''}" data-doc-key="${escapeHTML(item.key)}">
              <input type="checkbox" value="${escapeHTML(item.key)}" ${isChecked ? 'checked' : ''} />
              <span>
                <span class="checklist-item-title">${escapeHTML(item.title)}${item.optional ? ' (Optional)' : ''}</span>
                <span class="checklist-item-desc">${escapeHTML(item.desc)}</span>
              </span>
            </label>
          </li>
        `;
        })
        .join('');
    }

    updateChecklistProgress(items);

    const mqrEl = $('#mqr-details');
    if (mqrEl) {
      mqrEl.innerHTML = `
        <div><dt>Programme</dt><dd>${escapeHTML(prog.code)}</dd></div>
        <div><dt>MQR Code</dt><dd>${escapeHTML(prog.mqrCode)}</dd></div>
        <div><dt>Study Mode</dt><dd>${escapeHTML(prog.studyMode)}</dd></div>
        <div><dt>Next Intake</dt><dd>${escapeHTML(prog.intakes)}</dd></div>
      `;
    }
  }

  function updateChecklistProgress(items) {
    const required = items.filter((i) => !i.optional);
    const done = required.filter((i) => state.checkedDocs[i.key]).length;
    const pct = required.length ? Math.round((done / required.length) * 100) : 100;

    const textEl = $('#checklist-progress');
    const fillEl = $('#checklist-progress-fill');
    if (textEl) textEl.textContent = `${done} / ${required.length} Mandatory Ready`;
    if (fillEl) fillEl.style.width = `${pct}%`;
  }

  function initChecklistListeners() {
    const applySel = $('#apply-programme-select');
    if (applySel) {
      applySel.addEventListener('change', (e) => {
        state.eligibility.programmeId = e.target.value;
        syncEligibilityControlsFromState();
        renderEligibilityAndFees();
        renderChecklistAndMQR();
      });
    }

    const listEl = $('#checklist-items');
    if (listEl) {
      listEl.addEventListener('change', (e) => {
        if (!e.target.matches('input[type="checkbox"]')) return;
        const key = e.target.value;
        state.checkedDocs[key] = e.target.checked;
        const row = e.target.closest('.checklist-item');
        if (row) {
          row.classList.toggle('checked', e.target.checked);
          if (e.target.checked) row.classList.remove('missing-highlight');
        }
        const prog = getProgrammeById(state.eligibility.programmeId);
        if (prog) {
          updateChecklistProgress(buildChecklistItems(prog, state.eligibility));
        }
      });
    }

    const validateBtn = $('#btn-validate-apply');
    if (validateBtn) {
      validateBtn.addEventListener('click', () => {
        const prog = getProgrammeById(state.eligibility.programmeId);
        if (!prog) return;
        const items = buildChecklistItems(prog, state.eligibility);
        const missing = items.filter((i) => !i.optional && !state.checkedDocs[i.key]);
        const feedback = $('#checklist-validation');
        if (!feedback) return;

        $$('.checklist-item').forEach((row) => row.classList.remove('missing-highlight'));

        if (missing.length) {
          missing.forEach((m) => {
            const row = document.querySelector(`.checklist-item[data-doc-key="${m.key}"]`);
            if (row) row.classList.add('missing-highlight');
          });
          feedback.hidden = false;
          feedback.className = 'validation-feedback valid-err';
          feedback.innerHTML = `
            <strong>Incomplete Checklist (${missing.length} mandatory item${missing.length > 1 ? 's' : ''} missing):</strong>
            Please confirm: ${missing.map((m) => escapeHTML(m.title)).join('; ')}.
          `;
          showToast(`Please complete ${missing.length} remaining document(s) before launching UTM SMARt.`);
        } else {
          feedback.hidden = false;
          feedback.className = 'validation-feedback valid-ok';
          feedback.innerHTML = `
            <strong>Readiness Verified for ${escapeHTML(prog.title)} (${escapeHTML(prog.mqrCode)}):</strong>
            All mandatory Malaysian documents are confirmed.
            <div style="margin-top: 10px;">
              <a href="https://smart.utm.my/" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                Launch UTM SMARt Portal Now
              </a>
            </div>
          `;
          showToast('Checklist verified! You are ready to apply via UTM SMARt.');
        }
      });
    }
  }

  function renderAll() {
    renderSearchAndResults();
    renderComparison();
    renderEligibilityAndFees();
    renderChecklistAndMQR();
  }

  function initLogoFallback() {
    const img = $('#utm-header-logo');
    const fallback = $('#utm-logo-fallback');
    if (!img || !fallback) return;

    const showFallback = () => {
      img.hidden = true;
      fallback.hidden = false;
    };

    img.addEventListener('error', showFallback);
    if (img.complete && img.naturalWidth === 0) {
      showFallback();
    }
  }

  async function init() {
    initLogoFallback();
    initIntakeCountdown();
    initMobileNav();
    initPersonaAndStudyGuide();
    initFilterListeners();
    initCompareListeners();
    initModalListeners();
    initEligibilityListeners();
    initChecklistListeners();

    try {
      const response = await fetch('programmes.json');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      state.programmes = Array.isArray(data) ? data : FALLBACK_PROGRAMMES;
    } catch (err) {
      state.programmes = FALLBACK_PROGRAMMES;
    }

    populateProgrammeSelectors();
    syncFilterControlsFromState();
    syncEligibilityControlsFromState();
    renderAll();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
