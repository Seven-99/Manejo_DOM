const form = document.getElementById("form");
const input = document.getElementById("tareaInput");
const lista = document.getElementById("lista");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    if(input.value.trim() == "") return;

    const li = document.createElement("li");
    li.textContent = input.value;

    const btn = document.createElement("button");
    btn.textContent = "Eliminar";

    btn.addEventListener("click", () => li.remove());

    li.appendChild(btn);
    lista.appendChild(li);

    input.value = "";

    
});