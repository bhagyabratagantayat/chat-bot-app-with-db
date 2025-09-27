const API_URL = "http://localhost:3000"; // Use the PORT from .env

async function fetchMessages() {
  const res = await fetch(`${API_URL}/messages`);
  const messages = await res.json();
  const chatBox = document.getElementById("chat-box");
  chatBox.innerHTML = "";

  messages.forEach(msg => {
    const div = document.createElement("div");
    div.classList.add("message");
    div.classList.add(msg.sender === "You" ? "sender" : "receiver");
    div.innerText = msg.message + " \n(" + msg.timestamp + ")";
    chatBox.appendChild(div);
  });

  chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
  const input = document.getElementById("messageInput");
  const message = input.value.trim();
  if (!message) return;

  await fetch(`${API_URL}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sender: "You", message })
  });

  input.value = "";
  fetchMessages();
}

// ✅ Send message when pressing "Enter"
document.getElementById("messageInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});

setInterval(fetchMessages, 2000);
fetchMessages();
