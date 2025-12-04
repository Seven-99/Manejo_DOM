const buscador = document.getElementById("buscador");
const nombres = document.querySelectorAll("#lista li");

buscador.addEventListener("input", () => {
    const texto =buscador.value.toLowerCase();

    nombres.forEach(li => {
        const nombre = li.textContent.toLowerCase();
        li.style.display = nombre.includes(texto)? "" : "none";
    });
});