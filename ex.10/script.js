const form = document.getElementById("form");
const cols = document.querySelectorAll(".col");

let tablero = JSON.parse(localStorage.getItem("kanban")) || {
  pendiente: [],
  progreso: [],
  hecho: []
};

function guardar() {
  localStorage.setItem("kanban", JSON.stringify(tablero));
}

function render() {
  cols.forEach(col => col.querySelectorAll(".tarjeta").forEach(t => t.remove()));

  for (let columna in tablero) {
    const div = document.querySelector(`[data-col="${columna}"]`);
    tablero[columna].forEach(texto => {
      const card = document.createElement("div");
      card.className = "tarjeta";
      card.textContent = texto;
      card.draggable = true;

      card.addEventListener("dragstart", e => {
        e.dataTransfer.setData("text/plain", texto);
      });

      div.appendChild(card);
    });
  }
}

cols.forEach(col => {
  col.addEventListener("dragover", e => e.preventDefault());
  col.addEventListener("drop", e => {
    const texto = e.dataTransfer.getData("text/plain");

    for (let c in tablero) {
      tablero[c] = tablero[c].filter(t => t !== texto);
    }

    tablero[col.dataset.col].push(texto);
    guardar();
    render();
  });
});

form.addEventListener("submit", e => {
  e.preventDefault();
  const texto = document.getElementById("tarea").value;
  if (!texto) return;
  tablero.pendiente.push(texto);
  guardar();
  render();
});

render();
