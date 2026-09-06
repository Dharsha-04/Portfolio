/* =========================================================
   CONFIG — edit these two values with your real details
   ========================================================= */
const CONFIG = {
  email: "dharshanadevi559@gmail.com",
  phone: "+91 90433 29133",
  // TODO: replace with your real LinkedIn profile URL
  linkedin: "https://www.linkedin.com/in/your-linkedin-username/",
  // TODO: replace with a hosted resume link, or put a file named
  // "resume.pdf" in this same folder and leave this as "resume.pdf"
  resume: "resume.pdf"
};

/* =========================================================
   DATA — Projects
   ========================================================= */
const PROJECTS = [
  {
    id: "yumstop",
    num: "01",
    tag: "YS",
    title: "YumStop",
    subtitle: "Food ordering application",
    stack: ["React.js", "React Router", "Context API"],
    bullets: [
      "Developed a food ordering web application using React.js.",
      "Implemented categorized menus for Burgers, Wraps, Desserts, Soup, and French Fries.",
      "Added food search and filtering functionality for easy item discovery.",
      "Designed reusable food/product cards displaying names, prices, and actions.",
      "Implemented an interactive cart/order placement workflow with order confirmation.",
      "Built a responsive and user-friendly UI for smooth food browsing and ordering."
    ]
  },
  {
    id: "pennypilot",
    num: "02",
    tag: "PP",
    title: "PennyPilot",
    subtitle: "Personal finance tracker",
    stack: ["Python", "MySQL", "REST API"],
    bullets: [
      "Built a full-stack personal finance application with a REST API and a structured MySQL database.",
      "Designed four linked tables to support transaction management, categories, and user profiles.",
      "Implemented monthly income and expense reporting from the linked transaction data."
    ]
  },
  {
    id: "edunexus",
    num: "03",
    tag: "EN",
    title: "EduNexus",
    subtitle: "LMS portal dashboard",
    stack: ["JavaScript", "CSS", "Bootstrap", "HTML"],
    bullets: [
      "Built a multi-role learning management dashboard with secure login.",
      "Implemented access-controlled admin, instructor and student views.",
      "Designed a responsive student progress-tracking interface with dynamic charts."
    ]
  },
  {
    id: "spam-detection",
    num: "04",
    tag: "SD",
    title: "Spam Email Detection",
    subtitle: "Email classification, Python project",
    stack: ["Python", "Jupyter Notebook"],
    bullets: [
      "Built a predictive machine learning model for spam classification.",
      "Performed text preprocessing and feature extraction on email data.",
      "Trained a classification model and evaluated performance using standard ML metrics.",
      "Used the trained model to predict whether a message is spam or not."
    ]
  },
  {
    id: "ai-chatbot",
    num: "05",
    tag: "AI",
    title: "AI Chatbot",
    subtitle: "Conversational AI project",
    stack: ["Python", "NLP"],
    bullets: [
      "Developed an AI chatbot using Python and NLP libraries such as NLTK to understand and process user queries.",
      "Implemented text preprocessing and intent-based response handling to provide relevant answers.",
      "Built and tested a working conversational chatbot capable of handling common user queries interactively."
    ]
  },
  {
    id: "auto-report",
    num: "06",
    tag: "AR",
    title: "Automated Report Generation",
    subtitle: "Python automation",
    stack: ["Python", "FPDF / ReportLab"],
    bullets: [
      "Developed a Python-based automated report generation system to read, analyze, and process data from input files.",
      "Implemented data analysis and structured formatting using FPDF/ReportLab to generate professional PDF reports.",
      "Automated the report creation workflow, producing clear and formatted reports from processed data."
    ]
  },
  {
    id: "weather",
    num: "07",
    tag: "OWM",
    title: "OpenWeatherMap",
    subtitle: "Weather data application",
    stack: ["Python", "API integration"],
    bullets: [
      "Developed a Python-based data visualization application retrieving real-time data from the OpenWeatherMap API.",
      "Implemented API integration, JSON data handling, and data processing to extract relevant information.",
      "Created interactive visualizations using Matplotlib/Seaborn and presented analyzed data through a user-friendly dashboard."
    ]
  },
  {
    id: "fire-detection",
    num: "08",
    tag: "FD",
    title: "Fire Detection and Alarm",
    subtitle: "Industrial automation",
    stack: ["PLC", "HMI", "Sensors"],
    bullets: [
      "Developed a PLC-based Fire Detection and Alarm System integrating sensors for real-time detection of fire and abnormal conditions.",
      "Configured PLC control logic and HMI to monitor sensor inputs and provide real-time system status and alarm indications.",
      "Implemented an automated alarm mechanism to enable early fire detection, monitoring, and rapid response."
    ]
  },
  {
    id: "smart-escalator",
    num: "09",
    tag: "SE",
    title: "Smart Escalator",
    subtitle: "PLC & HMI automation",
    stack: ["PLC", "HMI", "Sensors"],
    bullets: [
      "Developed a PLC-based Smart Escalator system integrating sensors for automated operation and real-time monitoring.",
      "Configured PLC control logic and HMI to manage escalator operation, status monitoring, and safety conditions.",
      "Implemented sensor-based automation and safety controls to improve operational efficiency and passenger safety."
    ]
  },
  {
    id: "safety-patrol",
    num: "10",
    tag: "RTSP",
    title: "Real-Time Safety Patrol",
    subtitle: "Safety monitoring system, college project",
    stack: ["Arduino", "Sensors", "Alarms"],
    bullets: [
      "Developed a Real-Time Safety Monitoring Patrol System using automated surveillance, real-time video monitoring, and sound detection.",
      "Implemented automated obstacle navigation and threat detection to monitor designated areas and identify potential safety risks.",
      "Designed an automated alert mechanism for immediate notifications, improving monitoring efficiency, security, and response time."
    ]
  },
  {
    id: "landmine-detection",
    num: "11",
    tag: "LMD",
    title: "Landmine Detection",
    subtitle: "College project",
    stack: ["Arduino", "Sensors", "Alarms"],
    bullets: [
      "Designed and developed a remote-controlled robotic landmine detection vehicle through research, mechanical design, construction, and testing.",
      "Integrated DC motors, motor controllers, batteries, remote-control systems, and a front-mounted video camera for remote operation.",
      "Optimized the vehicle's size, weight, materials, tires, and power system to support reliable mobility and field testing."
    ]
  }
];

/* =========================================================
   DATA — Workshops
   ========================================================= */
const WORKSHOPS = [
  {
    id: "ai-tools",
    num: "01",
    tag: "AI",
    title: "AI Tools & ChatGPT",
    subtitle: "Professional AI workflows",
    tags: ["Presentations", "Data analysis", "Code generation", "Debugging"],
    desc: "Learned advanced ways to generate professional presentations, analyze complex datasets, and perform high-speed code generation and debugging with modern AI tools."
  },
  {
    id: "css-workshop",
    num: "02",
    tag: "CSS",
    title: "Mastering CSS: Design for All Screens",
    subtitle: "Responsive web design",
    tags: ["Responsive design", "Layouts", "Mobile-first"],
    desc: "Focused on building websites that work beautifully from small mobile phones to large desktop screens, with layouts, images and text that adjust naturally to any display size."
  },
  {
    id: "ai-ml",
    num: "03",
    tag: "AI/ML",
    title: "AI & ML",
    subtitle: "Artificial intelligence & machine learning",
    tags: ["Artificial intelligence", "Machine learning", "Predictions"],
    desc: "Learned how computers use data to make decisions and predictions, how AI mimics human thinking, and how machine learning finds patterns for real-world problems."
  },
  {
    id: "antenna-pcb",
    num: "04",
    tag: "PCB",
    title: "Antenna Design Using PCB",
    subtitle: "Wireless communication",
    tags: ["Wireless communication", "Antenna design", "Circuit boards"],
    desc: "Learned to design antennas for wireless communication and create the PCB circuit boards that support them."
  },
  {
    id: "antenna-cst",
    num: "05",
    tag: "CST",
    title: "Antenna Design Using CST",
    subtitle: "Antenna simulation",
    tags: ["CST software", "3D modelling", "Antenna simulation"],
    desc: "Used CST professional software to create and simulate virtual 3D antenna models before physical production, evaluating how well they transmit and receive signals."
  }
];

/* =========================================================
   DATA — Certifications
   ========================================================= */
const CERTIFICATIONS = [
  {
    id: "data-analytics-sim",
    num: "01",
    tag: "DA",
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte · Forage",
    tags: ["Data analytics", "Business insights", "Visualization"],
    desc: "A virtual job simulation that introduced practical data-analysis workflows and communicating insights for business decisions."
  },
  {
    id: "aws-s3",
    num: "02",
    tag: "S3",
    title: "Introduction to Amazon S3",
    issuer: "AWS Training & Certification",
    tags: ["Tableau", "Data visualization", "Spreadsheet skills"],
    desc: "An introduction to Amazon S3 and the fundamentals of cloud object storage, including analyzing client data and creating a dashboard using Tableau."
  },
  {
    id: "mlops-genai",
    num: "03",
    tag: "GEN",
    title: "MLOps for Generative AI",
    issuer: "Google",
    tags: ["Generative AI", "MLOps", "Machine learning"],
    desc: "Training covering the operational concepts used to prepare and manage generative AI and machine-learning workflows."
  },
  {
    id: "industry-4",
    num: "04",
    tag: "4.0",
    title: "Introduction to Industry 4.0 & IoT",
    issuer: "NPTEL Swayam",
    tags: ["IoT", "Smart factories", "Automation"],
    desc: "Gained an in-depth understanding of the fourth industrial revolution, including how smart factories use the Internet of Things to connect machines, sensors, cloud computing and data-driven automation."
  },
  {
    id: "rotaract",
    num: "05",
    tag: "RC",
    title: "Rotaract Club Membership",
    issuer: "Sethu Institute of Technology",
    tags: ["Leadership", "Community service", "Professional development"],
    desc: "Membership certificate from the Rotaract Club of Sethu Institute of Technology."
  }
];

/* =========================================================
   DATA — Training
   ========================================================= */
const TRAININGS = [
  {
    id: "railway-signalling",
    num: "01",
    tag: "RAIL",
    title: "Railway Signalling and Track System",
    issuer: "Railway Infotech Solution",
    tags: ["Railway signalling", "Track systems", "Train safety"],
    desc: "Gained knowledge of railway signalling and track systems used to manage train operations, including how signalling supports safe and efficient train movement while preventing collisions.",
    learned: "Learned how signalling logic, block sections and track circuits work together to prevent collisions, and how track systems are designed to keep train movement safe and efficient."
  }
];

/* =========================================================
   Nav — everything lives on one scrolling page; nav just
   scrolls smoothly to the matching section.
   ========================================================= */
function showSection(name) {
  const target = document.getElementById("section-" + name);
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });

  document.querySelectorAll(".nav-links button[data-section]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.section === name);
  });

  document.getElementById("navLinks").classList.remove("open");
}

function goToProjects() {
  showTab("projects");
  showSection("credentials");
}

/* Highlight the nav link for whichever section is in view */
function initScrollSpy() {
  const sections = ["home", "skills", "credentials", "contact"]
    .map(name => document.getElementById("section-" + name))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const name = entry.target.id.replace("section-", "");
        document.querySelectorAll(".nav-links button[data-section]").forEach(btn => {
          btn.classList.toggle("active", btn.dataset.section === name);
        });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });

  sections.forEach(s => observer.observe(s));
}

function showTab(tabName) {
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("tab-" + tabName).classList.add("active");
  document.querySelectorAll(".tab-btn[data-tab='" + tabName + "']").forEach(b => b.classList.add("active"));
}

/* =========================================================
   Modal rendering
   ========================================================= */
function openModal(type, id) {
  let data, label, tagList, descHtml;

  if (type === "project") {
    data = PROJECTS.find(p => p.id === id);
    label = "PROJECT";
    tagList = data.stack;
    descHtml = "<ul>" + data.bullets.map(b => "<li>" + b + "</li>").join("") + "</ul>";
  } else if (type === "workshop") {
    data = WORKSHOPS.find(w => w.id === id);
    label = "WORKSHOP";
    tagList = data.tags;
    descHtml = "<p>" + data.desc + "</p>";
  } else if (type === "certification") {
    data = CERTIFICATIONS.find(c => c.id === id);
    label = "CERTIFICATION · " + data.issuer;
    tagList = data.tags;
    descHtml = "<p>" + data.desc + "</p>";
  } else if (type === "training") {
    data = TRAININGS.find(t => t.id === id);
    label = "TRAINING · " + data.issuer;
    tagList = data.tags;
    descHtml = "<p>" + data.desc + "</p>" +
      "<div class='modal-subhead'>What I learned</div><p>" + data.learned + "</p>";
  }

  document.getElementById("modalLabel").textContent = label;
  document.getElementById("modalTitle").textContent = data.title;
  document.getElementById("modalTags").innerHTML = tagList.map(t => "<span>" + t + "</span>").join("");
  document.getElementById("modalDesc").innerHTML = descHtml;

  document.getElementById("modalBackdrop").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.remove("open");
  document.body.style.overflow = "";
}

/* Jump from an internship pill straight to a project's case study */
function openProjectFromPill(id) {
  goToProjects();
  setTimeout(() => openModal("project", id), 50);
}

/* =========================================================
   Contact — copy email fallback
   ========================================================= */
function copyEmail() {
  const msg = document.getElementById("copiedMsg");
  navigator.clipboard.writeText(CONFIG.email).then(() => {
    msg.textContent = "Gmail ID copied!";
    msg.classList.add("show");
    setTimeout(() => msg.classList.remove("show"), 2200);
  }).catch(() => {
    msg.textContent = "Couldn't copy — email: " + CONFIG.email;
    msg.classList.add("show");
  });
}

/* =========================================================
   Init
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // wire up config-driven links
  document.querySelectorAll("[data-linkedin]").forEach(el => el.href = CONFIG.linkedin);
  document.querySelectorAll("[data-resume]").forEach(el => {
    el.href = CONFIG.resume;
    el.setAttribute("download", "Dharshana_Devi_S_Resume.pdf");
  });
  document.querySelectorAll("[data-mailto]").forEach(el => {
    el.href = "mailto:" + CONFIG.email + "?subject=Job%20Opportunity&body=Hi%20Dharshana%2C";
  });
  document.querySelectorAll("[data-email-text]").forEach(el => el.textContent = CONFIG.email);
  document.querySelectorAll("[data-phone-text]").forEach(el => el.textContent = CONFIG.phone);
  document.querySelectorAll("[data-tel]").forEach(el => el.href = "tel:" + CONFIG.phone.replace(/\s+/g, ""));

  // nav
  document.querySelectorAll(".nav-links button[data-section]").forEach(btn => {
    btn.addEventListener("click", () => showSection(btn.dataset.section));
  });
  document.getElementById("navToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
  });

  // credential tabs
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => showTab(btn.dataset.tab));
  });

  // home buttons
  document.getElementById("viewWorkBtn").addEventListener("click", goToProjects);

  // modal close
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "modalBackdrop") closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // contact copy fallback
  document.getElementById("copyEmailBtn").addEventListener("click", copyEmail);

  // back to top
  document.getElementById("backTopBtn").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // build dynamic lists
  renderProjects();
  renderWorkshops();
  renderCertifications();
  renderTrainings();

  initScrollSpy();
});

/* =========================================================
   Renderers
   ========================================================= */
function renderProjects() {
  const grid = document.getElementById("projectGrid");
  grid.innerHTML = PROJECTS.map(p => `
    <div class="project-card">
      <div class="index">${p.num}</div>
      <div class="stub">${p.tag}</div>
      <h3>${p.title}</h3>
      <div class="subtitle">${p.subtitle}</div>
      <button class="case-link" onclick="openModal('project','${p.id}')">View case study ↗</button>
    </div>
  `).join("");
}

function renderWorkshops() {
  const list = document.getElementById("workshopList");
  list.innerHTML = WORKSHOPS.map(w => `
    <div class="list-row">
      <div class="num">${w.num}</div>
      <div class="info">
        <h4>${w.title}</h4>
        <p>${w.subtitle}</p>
      </div>
      <button class="detail-link" onclick="openModal('workshop','${w.id}')">View details ↗</button>
    </div>
  `).join("");
}

function renderCertifications() {
  const list = document.getElementById("certList");
  list.innerHTML = CERTIFICATIONS.map(c => `
    <div class="list-row">
      <div class="num">${c.num}</div>
      <div class="info">
        <h4>${c.title}</h4>
        <p>${c.issuer}</p>
      </div>
      <button class="detail-link" onclick="openModal('certification','${c.id}')">View certificate ↗</button>
    </div>
  `).join("");
}

function renderTrainings() {
  const list = document.getElementById("trainingList");
  list.innerHTML = TRAININGS.map(t => `
    <div class="list-row">
      <div class="num">${t.num}</div>
      <div class="info">
        <h4>${t.title}</h4>
        <p>${t.issuer}</p>
      </div>
      <button class="detail-link" onclick="openModal('training','${t.id}')">View details ↗</button>
    </div>
  `).join("");
}