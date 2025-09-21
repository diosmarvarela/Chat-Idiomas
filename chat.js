document.addEventListener("DOMContentLoaded", () => {
  const username = localStorage.getItem("username");
  const chatBox = document.getElementById("chatBox");
  const chatForm = document.getElementById("chatForm");
  const messageInput = document.getElementById("messageInput");
  const exitBtn = document.getElementById("exitBtn");

  document.getElementById("welcome").textContent = "Bem-vindo, " + username + "!";

  chatForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const message = messageInput.value.trim();
    if (message === "") return;

    const userMsg = document.createElement("div");
    userMsg.classList.add("message", "user");
    userMsg.textContent = username + ": " + message;
    chatBox.appendChild(userMsg);

    messageInput.value = "";

    setTimeout(() => {
      const partnerMsg = document.createElement("div");
      partnerMsg.classList.add("message", "partner");
      partnerMsg.textContent = "Parceiro: " + "Resposta automática 😅";
      chatBox.appendChild(partnerMsg);

      chatBox.scrollTop = chatBox.scrollHeight;
    }, 1000);

    chatBox.scrollTop = chatBox.scrollHeight;
  });

  exitBtn.addEventListener("click", () => {
    localStorage.clear();
    window.location.href = "index.html";
  });
});