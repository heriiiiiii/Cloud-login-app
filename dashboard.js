// Redirección si llegas sin estar autenticado
if (sessionStorage.getItem("authenticated") !== "true") {
  window.location.href = "index.html";
}

// Cierre de sesión
document.getElementById("logoutBtn").addEventListener("click", () => {
  sessionStorage.removeItem("authenticated");
  window.location.href = "index.html";
});
