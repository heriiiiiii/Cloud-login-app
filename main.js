// Credenciales hard-coded SOLO para práctica demo
const VALID_USER = "admin";
const VALID_PASS = "password123";

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const user = document.getElementById("user").value.trim();
  const pass = document.getElementById("pass").value;
  const errorMsg = document.getElementById("errorMsg");

  if (user === VALID_USER && pass === VALID_PASS) {
    // Marcar sesión válida en sessionStorage y redirigir
    sessionStorage.setItem("authenticated", "true");
    window.location.href = "dashboard.html";
  } else {
    errorMsg.textContent = "Usuario o contraseña incorrectos";
  }
});
