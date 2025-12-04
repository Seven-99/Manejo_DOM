const titulo = document.getElementById("titulo");
const btn = document.getElementById("btnCambiar");

btn.addEventListener("click", () => {
    titulo.textContent = "Mensaje Actualizado!";
    titulo.classList.toggle("Resaltado");
});