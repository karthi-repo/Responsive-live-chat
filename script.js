const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const messages = document.getElementById("messages");
const errorMsg = document.getElementById("errorMsg");
const clearBtn = document.getElementById("clearBtn");
const welcomeTime = document.getElementById("welcomeTime");

function getCurrentTime() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function getAutoReply(text) {
  const lower = text.toLowerCase();
  if (lower.includes("hello") || lower.includes("hi")) {
    return "Hi there! What can I assist you with?";
  }
  if (lower.includes("help") || lower.includes("issue")) {
    return "Please describe your issue and our support team will look into it.";
  }
  if (lower.includes("thank")) {
    return "You're welcome! Let us know if you need anything else.";
  }
  if (lower.includes("bye")) {
    return "Goodbye! Have a great day.";
  }
  return "Thank you for your message. We will assist you shortly.";
}

function appendMessage(sender, text, type) {
  const msgDiv = document.createElement("div");
  msgDiv.className = `msg ${type}`;

  const senderSpan = document.createElement("span");
  senderSpan.className = "sender";
  senderSpan.textContent = sender;

  const textP = document.createElement("p");
  textP.textContent = text;

  const timeSpan = document.createElement("span");
  timeSpan.className = "time";
  timeSpan.textContent = getCurrentTime();

  msgDiv.appendChild(senderSpan);
  msgDiv.appendChild(textP);
  msgDiv.appendChild(timeSpan);
  messages.appendChild(msgDiv);

  messages.scrollTop = messages.scrollHeight;
}

welcomeTime.textContent = getCurrentTime();

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) {
    errorMsg.textContent = "Please enter a message before sending.";
    input.focus();
    return;
  }

  errorMsg.textContent = "";
  appendMessage("You", text, "user");
  input.value = "";
  input.focus();

  setTimeout(function () {
    appendMessage("Support", getAutoReply(text), "support");
  }, 400);
});

clearBtn.addEventListener("click", function () {
  messages.innerHTML = "";
  errorMsg.textContent = "";
  appendMessage("Support", "Chat cleared. How can we help you?", "support");
  input.focus();
});
