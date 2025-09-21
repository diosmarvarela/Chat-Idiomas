document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const language = document.getElementById("language").value;
  const level = document.getElementById("level").value;

  localStorage.setItem("username", username);
  localStorage.setItem("language", language);
  localStorage.setItem("level", level);

  window.location.href = "chat.html";
});