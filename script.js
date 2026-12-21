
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
    const q = question.toLowerCase();

    if (q.includes("hello") || q.includes("hi")) {
      return "Hello! 👋 Welcome to Rati's portfolio. How can I help you?";
    }

    if (q.includes("about") || q.includes("rati")) {
      return "Rati Sharma is a BCA student at Chandigarh University, interested in software development, data science and artificial intelligence.";
    }

    if (q.includes("project")) {
      return "Rati has worked on Satellite Data Fusion, GestureOS, EduVoice and web development projects. You can explore them in the Projects section.";
    }

    if (q.includes("skill")) {
      return "Rati's technical skills include Python, C, C++, SQL, JavaScript, HTML, CSS, React, Node.js, Tableau, Power BI and PyTorch.";
    }

    if (q.includes("education") || q.includes("college")) {
      return "Rati is pursuing a Bachelor of Computer Applications (BCA) at Chandigarh University.";
    }

    if (q.includes("intern") || q.includes("experience")) {
      return "Rati's experience includes CodSoft, Deloitte Virtual Experience, Horizon TechX, Satyukt Analytics and Pahal NGO.";
    }

    if (q.includes("resume") || q.includes("cv")) {
      return "You can download Rati's resume from the Resume section of this portfolio.";
    }

    if (q.includes("contact") || q.includes("email")) {
      return "You can connect with Rati through LinkedIn or the Contact section of this portfolio.";
    }

    return "Thanks for your question! I can help you explore Rati's education, technical skills, projects, internships and resume. Try asking about one of these topics.";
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

