
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // 1. MOBILE NAVIGATION
  // =====================================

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


  // =====================================
  // 2. CHATBOT ELEMENTS
  // =====================================

  const chatToggle = document.getElementById("chatToggle");
  const chatClose = document.getElementById("chatClose");
  const chatWindow = document.getElementById("chatWindow");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatMessages = document.getElementById("chatMessages");


  // OPEN AND CLOSE CHATBOT

  function toggleChat(open) {
    if (!chatWindow) return;

    chatWindow.classList.toggle("open", open);
    chatWindow.setAttribute("aria-hidden", String(!open));

    if (chatToggle) {
      chatToggle.setAttribute("aria-expanded", String(open));
    }
  }

  if (chatToggle) {
    chatToggle.addEventListener("click", () => {
      toggleChat(!chatWindow.classList.contains("open"));
    });
  }

  if (chatClose) {
    chatClose.addEventListener("click", () => {
      toggleChat(false);
    });
  }


  // =====================================
  // 3. DISPLAY CHAT MESSAGES
  // =====================================

  function addMessage(message, type) {
    if (!chatMessages) return;

    const div = document.createElement("div");

    div.className =
      type === "user" ? "user-message" : "bot-message";

    div.textContent = message;

    chatMessages.appendChild(div);

    chatMessages.scrollTop = chatMessages.scrollHeight;
  }


  // =====================================
  // 4. PORTFOLIO CHATBOT ANSWERS
  // =====================================

  function getAnswer(question) {

    const q = question.toLowerCase().trim();

    // GREETINGS

    if (/^(hi|hello|hey|hii|good morning|good evening)\b/.test(q)) {
      return "Hello! 👋 Welcome to Rati's portfolio. I'm her virtual portfolio assistant. Feel free to ask me about her education, skills, projects, internships or professional experience.";
    }


    // ABOUT RATI

    if (
      q.includes("who is") ||
      q.includes("about rati") ||
      q.includes("introduce") ||
      q === "about"
    ) {
      return "Rati Sharma is a Bachelor of Computer Applications student at Chandigarh University. She is passionate about technology, software development, data science and artificial intelligence. She enjoys exploring new technologies and developing practical projects.";
    }


    // EDUCATION

    if (
      q.includes("education") ||
      q.includes("college") ||
      q.includes("university") ||
      q.includes("qualification") ||
      q.includes("degree") ||
      q.includes("semester")
    ) {
      return "Rati is pursuing a Bachelor of Computer Applications (BCA) at Chandigarh University. She is currently in her 5th semester. Her academic interests include programming, data analytics, software engineering and artificial intelligence.";
    }


    // CGPA

    if (q.includes("cgpa") || q.includes("grade") || q.includes("academic score")) {
      return "For the latest academic performance details, please refer to Rati's resume or connect with her directly.";
    }


    // PROJECTS OVERVIEW

    if (
      q.includes("projects") ||
      q.includes("project list") ||
      q.includes("built") ||
      q.includes("developed") ||
      q.includes("portfolio work")
    ) {
      return "Rati has worked on several technology projects:\n\n1. Satellite Data Fusion – Deep generative SAR-to-optical image translation using PyTorch.\n\n2. GestureOS – AI-powered hand gesture recognition and air-writing using Python and MediaPipe.\n\n3. EduVoice – Voice-enabled assistant concept for academic activities.\n\n4. Web Development – Portfolio, landing page and interactive calculator.\n\nYou can explore these projects in the Projects section.";
    }


    // SATELLITE DATA FUSION

    if (
      q.includes("satellite") ||
      q.includes("sar") ||
      q.includes("optical image")
    ) {
      return "Satellite Data Fusion is a deep learning project focused on SAR-to-optical image translation. It uses PyTorch to transform single-channel SAR imagery into synthetic three-channel RGB optical imagery. Technologies include Python, PyTorch and Pillow.";
    }


    // GESTURE OS

    if (
      q.includes("gesture") ||
      q.includes("air writing") ||
      q.includes("hand recognition") ||
      q.includes("touchless") ||
      q.includes("mediapipe")
    ) {
      return "GestureOS is an AI-powered air-writing and hand gesture recognition project. It explores touchless computer interaction using Python, MediaPipe and computer vision techniques.";
    }


    // EDUVOICE

    if (
      q.includes("eduvoice") ||
      q.includes("voice assistant") ||
      q.includes("academic assistant")
    ) {
      return "EduVoice is a voice-enabled personal assistant concept for academic activities. It aims to simplify access to student information through voice interaction. Its technologies include React, Node.js and Express.";
    }


    // WEB DEVELOPMENT PROJECTS

    if (
      q.includes("website") ||
      q.includes("web development") ||
      q.includes("landing page") ||
      q.includes("calculator project")
    ) {
      return "Rati has developed web projects including a personal portfolio, a landing page and an interactive calculator using HTML, CSS and JavaScript. These projects helped her practise responsive design and frontend development.";
    }


    // SKILLS OVERVIEW

    if (
      q.includes("skills") ||
      q.includes("technical skills") ||
      q.includes("tech stack") ||
      q.includes("technologies") ||
      q.includes("expertise")
    ) {
      return "Rati's technical skill set includes:\n\nProgramming: C, C++, Python, SQL and JavaScript.\n\nWeb Development: HTML, CSS, React, Node.js and Express.\n\nData Analytics: Excel, Tableau and Power BI.\n\nAI & Machine Learning: PyTorch, MediaPipe and computer vision concepts.\n\nDatabases: MongoDB and MySQL.\n\nTools: GitHub, VS Code, Figma and Jupyter Notebook.";
    }


    // PROGRAMMING LANGUAGES

    if (
      q.includes("programming language") ||
      q.includes("coding language") ||
      q.includes("languages")
    ) {
      return "Rati has experience with C, C++, Python, SQL and JavaScript. She also works with HTML and CSS for web development.";
    }


    // PYTHON

    if (q.includes("python")) {
      return "Rati uses Python for programming, data analysis and AI-related projects. She has applied it in projects such as Satellite Data Fusion and GestureOS.";
    }


    // INTERNSHIP OVERVIEW

    if (
      q.includes("internship") ||
      q.includes("internships") ||
      q.includes("work experience") ||
      q.includes("professional experience")
    ) {
      return "Rati's internship and virtual experience includes:\n\n• CodSoft – Web Development Intern.\n• Deloitte – Data Analyst Virtual Experience.\n• Horizon TechX – AI & Data Science Intern.\n• Satyukt Analytics – Remote Sensing Intern.\n• Pahal NGO – Four-week Social Internship.\n\nThese experiences helped her explore technical and professional environments.";
    }


    // CODSOFT

    if (q.includes("codsoft")) {
      return "Rati completed a Web Development Internship at CodSoft from December 2025 to January 2026. She developed a personal portfolio, landing page and calculator using HTML, CSS and JavaScript.";
    }


    // DELOITTE

    if (q.includes("deloitte")) {
      return "Rati completed the Deloitte Data Analyst Virtual Experience in November 2025. The experience involved working with employee data and using Excel and Tableau for data analysis and visualization.";
    }


    // PAHAL NGO

    if (
      q.includes("pahal") ||
      q.includes("ngo") ||
      q.includes("ewaste") ||
      q.includes("e-waste") ||
      q.includes("electronic waste") ||
      q.includes("social internship")
    ) {
      return "Rati participated in a four-week social internship with Pahal NGO. During the program, she donated 3 kg of electronic waste, participated in awareness sessions and helped educate people about responsible e-waste disposal and environmental sustainability.";
    }


    // SATYUKT ANALYTICS

    if (
      q.includes("satyukt") ||
      q.includes("remote sensing") ||
      q.includes("satellite analytics")
    ) {
      return "Rati worked as a Remote Sensing Intern at Satyukt Analytics. During this experience, she explored remote sensing concepts, satellite data applications and professional workplace practices.";
    }


    // HORIZON TECHX

    if (q.includes("horizon")) {
      return "Rati completed an AI and Data Science internship at Horizon TechX, gaining exposure to artificial intelligence and data science concepts.";
    }


    // RESUME

    if (
      q.includes("resume") ||
      q.includes("cv") ||
      q.includes("download resume")
    ) {
      return "You can explore and download Rati's professional resume from the Resume section of this website. It includes her education, technical skills, projects and internship experience.";
    }


    // CONTACT

    if (
      q.includes("contact") ||
      q.includes("email") ||
      q.includes("linkedin") ||
      q.includes("github")
    ) {
      return "You can connect with Rati through LinkedIn and GitHub. Visit the Contact section of this portfolio to find her professional links.";
    }


    // CAREER AND OPPORTUNITIES

    if (
      q.includes("career") ||
      q.includes("job") ||
      q.includes("opportunity") ||
      q.includes("internship opportunity") ||
      q.includes("hire")
    ) {
      return "Rati is interested in internships, professional collaborations and learning opportunities in software development, data analytics, data science and AI-related fields.";
    }


    // HOBBIES AND INTERESTS

    if (
      q.includes("hobby") ||
      q.includes("interest") ||
      q.includes("passionate") ||
      q.includes("free time")
    ) {
      return "Rati enjoys exploring emerging technologies, learning new programming concepts, developing practical projects and discovering applications of AI and data science.";
    }


    // WHY HIRE RATI

    if (
      q.includes("why hire") ||
      q.includes("strength") ||
      q.includes("why should") ||
      q.includes("hire you")
    ) {
      return "Rati brings curiosity, adaptability and a willingness to learn. Her academic background, project work and internship experiences demonstrate her interest in applying technology to practical problems.";
    }


    // THANK YOU

    if (q.includes("thank")) {
      return "You're most welcome! 😊 Thank you for visiting Rati's portfolio. Feel free to explore her projects and professional experience.";
    }


    // GOODBYE

    if (
      q.includes("bye") ||
      q.includes("goodbye") ||
      q.includes("see you")
    ) {
      return "Goodbye! 👋 Thanks for visiting Rati's portfolio. Have a wonderful day!";
    }


    // DEFAULT RESPONSE

    return "Thanks for your question! I may not have that information yet. I can help you learn about Rati's education, technical skills, projects, internships, professional experience and resume. Try asking me something specific!";
  }


  // =====================================
  // 5. SEND CHAT MESSAGE
  // =====================================

  function sendMessage(message) {

    if (!message || !message.trim()) return;

    addMessage(message, "user");

    const answer = getAnswer(message);

    window.setTimeout(() => {
      addMessage(answer, "bot");
    }, 350);
  }


  // CHAT FORM

  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", event => {

      event.preventDefault();

      const message = chatInput.value.trim();

      if (!message) return;

      chatInput.value = "";

      sendMessage(message);

    });
  }


  // QUICK QUESTIONS

  document.querySelectorAll(".quick-questions button").forEach(button => {

    button.addEventListener("click", () => {

      const question = button.dataset.question;

      if (question) {
        sendMessage(question);
      }

    });

  });


  // =====================================
  // 6. AUTOMATIC COPYRIGHT YEAR
  // =====================================

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  // =====================================
  // 7. SCROLL REVEAL ANIMATION
  // =====================================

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

  } else {

    document.querySelectorAll(".reveal").forEach(element => {
      element.classList.add("visible");
    });

  }

});


