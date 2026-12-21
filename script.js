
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

  // CHATBOT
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

  if (chatToggle) {
    chatToggle.addEventListener("click", () => {
      toggleChat(!chatWindow.classList.contains("open"));
    });
  }

  if (chatClose) {
    chatClose.addEventListener("click", () => toggleChat(false));
  }

  function addMessage(message, type) {
    if (!chatMessages) return null;

    const div = document.createElement("div");
    div.className = type === "user" ? "user-message" : "bot-message";
    div.textContent = message;

    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    return div;
  }

  // Basic portfolio answers until AI backend is connected
  function getPortfolioAnswer(question) {
    const q = question.toLowerCase();

    if (q.includes("about") || q.includes("rati")) {
      return "Rati Sharma is a BCA student at Chandigarh University, interested in software development, data science and AI.";
    }

    if (q.includes("project")) {
      return "Rati's featured projects include Satellite Data Fusion, GestureOS, EduVoice and web development projects.";
    }

    if (q.includes("skill")) {
      return "Rati works with Python, C, C++, SQL, JavaScript, HTML, CSS, React, Node.js, Tableau, Power BI and PyTorch.";
    }

    if (q.includes("education") || q.includes("college")) {
      return "Rati is pursuing a Bachelor of Computer Applications at Chandigarh University.";
    }

    if (q.includes("intern") || q.includes("experience")) {
      return "Rati's experience includes CodSoft, Deloitte Virtual Experience, Horizon TechX, Satyukt Analytics and Pahal NGO.";
    }

    if (q.includes("resume")) {
      return "You can find Rati's resume in the Resume section of this portfolio.";
    }

    return "Thanks for your question! I can currently answer questions about Rati's education, skills, projects, internships and resume.";
  }

  async function sendMessage(message) {
    if (!message.trim()) return;

    addMessage(message, "user");

    // Local portfolio assistant fallback
    const answer = getPortfolioAnswer(message);

    setTimeout(() => {
      addMessage(answer, "bot");
    }, 400);
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", event => {
      event.preventDefault();

      const message = chatInput.value.trim();
      if (!message) return;

      chatInput.value = "";
      sendMessage(message);
    });
  }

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
  } else {
    document.querySelectorAll(".reveal").forEach(element => {
      element.classList.add("visible");
    });
  }

});
