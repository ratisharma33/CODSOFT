const chatToggle = document.getElementById("chatToggle");
const chatClose = document.getElementById("chatClose");
const chatWindow = document.getElementById("chatWindow");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

const conversation = [];

chatToggle.addEventListener("click", () => {
  chatWindow.classList.toggle("open");
});

chatClose.addEventListener("click", () => {
  chatWindow.classList.remove("open");
});

function addMessage(message, type) {
  const div = document.createElement("div");
  div.className = type === "user" ? "user-message" : "bot-message";
  div.textContent = message;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return div;
}

async function sendMessage(message) {
  addMessage(message, "user");
  conversation.push({ role: "user", parts: [{ text: message }] });

  const loading = addMessage("Thinking...", "bot");

  try {
    const response = await fetch("YOUR_BACKEND_URL/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: conversation })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "The assistant is temporarily unavailable.");
    }

    const answer = data.reply || "Sorry, I couldn't generate a response.";
    loading.textContent = answer;

    conversation.push({
      role: "model",
      parts: [{ text: answer }]
    });

    if (conversation.length > 12) {
      conversation.splice(0, 2);
    }
  } catch (error) {
    loading.textContent = error.message;
  }
}

chatForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = chatInput.value.trim();
  if (!message) return;

  chatInput.value = "";
  await sendMessage(message);
});

document.querySelectorAll(".quick-questions button").forEach(button => {
  button.addEventListener("click", () => {
    sendMessage(button.dataset.question);
  });
});

// Keep existing portfolio features
document.getElementById("year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});
