
document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
      });
    });
  }

  // CHATBOT ELEMENTS
  const chatToggle = document.getElementById("chatToggle");
  const chatClose = document.getElementById("chatClose");
  const chatWindow = document.getElementById("chatWindow");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatMessages = document.getElementById("chatMessages");

  function toggleChat(open) {
    if (!chatWindow) return;

    chatWindow.classList.toggle("open", open);
    chatWindow.setAttribute("aria-hidden", String(!open));

    if (chatToggle) {
      chatToggle.setAttribute("aria-expanded", String(open));
    }
  }

  chatToggle?.addEventListener("click", () => {
    toggleChat(!chatWindow.classList.contains("open"));
  });

  chatClose?.addEventListener("click", () => toggleChat(false));

  function addMessage(message, type) {
    if (!chatMessages) return;

    const div = document.createElement("div");
    div.className = type === "user" ? "user-message" : "bot-message";
    div.textContent = message;

    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // LOCAL CHATBOT - NO API OR SERVER REQUESTS
 
function getAnswer(question) {
  const q = question.toLowerCase().trim();

  // Greetings
  if (/^(hi|hello|hey|hii|good morning|good evening)\b/.test(q)) {
    return "Hello! 👋 Welcome to Rati's portfolio. I'm here to help you explore her background, skills, projects and experience.";
  }

  // About
  if (q.includes("about") || q.includes("who is") || q.includes("introduce")) {
    return "Rati Sharma is a BCA student at Chandigarh University. She is interested in software development, data science, artificial intelligence and building practical technology solutions.";
  }

  // Education
  if (q.includes("education") || q.includes("college") || q.includes("university") || q.includes("degree")) {
    return "Rati is pursuing a Bachelor of Computer Applications (BCA) at Chandigarh University. She is currently in her 5th semester.";
  }

  // Projects
  if (q.includes("project") || q.includes("built") || q.includes("developed")) {
    return "Rati has worked on several projects:\n\n1. Satellite Data Fusion – SAR-to-optical image translation using PyTorch.\n2. GestureOS – Hand gesture recognition and air-writing using Python and MediaPipe.\n3. EduVoice – A voice-enabled academic assistant concept.\n4. Web Development Projects – Portfolio, landing page and calculator.";
  }

  // Satellite project
  if (q.includes("satellite") || q.includes("sar") || q.includes("pytorch")) {
    return "Satellite Data Fusion is a deep learning project that translates single-channel SAR images into synthetic RGB optical images using PyTorch.";
  }

  // GestureOS
  if (q.includes("gesture") || q.includes("air writing") || q.includes("mediapipe")) {
    return "GestureOS is an AI-powered hand gesture and air-writing project. It uses Python and MediaPipe to explore touchless computer interaction.";
  }

  // EduVoice
  if (q.includes("eduvoice") || q.includes("voice assistant")) {
    return "EduVoice is a voice-enabled personal assistant concept for academic activities. It is designed to simplify access to student information using voice interaction.";
  }

  // Skills
  if (q.includes("skill") || q.includes("technology") || q.includes("programming language") || q.includes("tech stack")) {
    return "Rati's technical skills include:\n\n• Programming: Python, C, C++, SQL and JavaScript.\n• Web: HTML, CSS, React and Node.js.\n• Data: Excel, Tableau and Power BI.\n• AI: PyTorch, MediaPipe and computer vision concepts.\n• Databases: MongoDB and MySQL.";
  }

  // Python
  if (q.includes("python")) {
    return "Rati uses Python for programming, data science and AI-related projects, including Satellite Data Fusion and GestureOS.";
  }

  // Internship
  if (q.includes("internship") || q.includes("intern")) {
    return "Rati has internship and virtual experience with CodSoft (Web Development), Deloitte (Data Analyst Simulation), Horizon TechX (AI & Data Science), Satyukt Analytics (Remote Sensing) and Pahal NGO (Social Internship).";
  }

  // CodSoft
  if (q.includes("codsoft") || q.includes("web development")) {
    return "At CodSoft, Rati completed a Web Development Internship during December 2025–January 2026, working on a portfolio, landing page and calculator using HTML, CSS and JavaScript.";
  }

  // Deloitte
  if (q.includes("deloitte")) {
    return "Rati completed a Deloitte Data Analyst Virtual Experience, working on data analysis activities involving Excel and Tableau.";
  }

  // Pahal NGO
  if (q.includes("pahal") || q.includes("ngo") || q.includes("e-waste") || q.includes("ewaste")) {
    return "During her four-week social internship with Pahal NGO, Rati donated 3 kg of electronic waste and participated in awareness sessions promoting responsible e-waste disposal and environmental sustainability.";
  }

  // Satyukt
  if (q.includes("satyukt") || q.includes("remote sensing")) {
    return "Rati worked as a Remote Sensing Intern at Satyukt Analytics, gaining exposure to satellite data applications and the professional working environment.";
  }

  // Horizon
  if (q.includes("horizon")) {
    return "At Horizon TechX, Rati gained experience in AI and Data Science concepts during her internship.";
  }

  // Resume
  if (q.includes("resume") || q.includes("cv")) {
    return "You can view and download Rati's resume from the Resume section of this portfolio.";
  }

  // Contact
  if (q.includes("contact") || q.includes("email") || q.includes("linkedin")) {
    return "You can connect with Rati through her LinkedIn profile or use the Contact section of this portfolio.";
  }

  // Career
  if (q.includes("career") || q.includes("opportunity") || q.includes("job")) {
    return "Rati is interested in internships, learning opportunities and professional collaborations in technology, software development, data science and AI.";
  }

  // Thanks
  if (q.includes("thank")) {
    return "You're welcome! 😊 Feel free to explore more sections of Rati's portfolio.";
  }

  // Default
  return "That's an interesting question! I can currently answer questions about Rati's education, projects, technical skills, internships, achievements and resume. What would you like to know?";
}


  function sendMessage(message) {
    if (!message.trim()) return;

    addMessage(message, "user");

    const answer = getAnswer(message);

    // Display local answer; no fetch(), POST or JSON parsing.
    window.setTimeout(() => {
      addMessage(answer, "bot");
    }, 300);
  }

  chatForm?.addEventListener("submit", event => {
    event.preventDefault();

    const message = chatInput.value.trim();
    if (!message) return;

    chatInput.value = "";
    sendMessage(message);
  });

  document.querySelectorAll(".quick-questions button").forEach(button => {
    button.addEventListener("click", () => {
      const question = button.dataset.question;
      if (question) sendMessage(question);
    });
  });

  // AUTOMATIC YEAR
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // SCROLL REVEAL
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach(element => {
      observer.observe(element);
    });
  }

});

