const overlay = document.getElementById("overlay");
const abrir = document.getElementById("abrir");
const cerrar = document.getElementById("cerrar");

abrir.addEventListener("click", () => {
  overlay.classList.remove("oculto");
});

cerrar.addEventListener("click", () => {
  overlay.classList.add("oculto");
});

overlay.addEventListener("click", (e) => {
  if (e.target === overlay) overlay.classList.add("oculto");
});