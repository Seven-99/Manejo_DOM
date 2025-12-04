const form = document.getElementById("form");
const tbody = document.getElementById("tbody");

let datos = [];
let orden = 1; // 1 asc, -1 desc

form.addEventListener("submit", e => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const edad = Number(document.getElementById("edad").value);

  if (!nombre || !edad) return;

  datos.push({ nombre, edad });
  render();
});

document.querySelectorAll("th").forEach(th => {
  th.addEventListener("click", () => {
    const col = th.dataset.col;
    orden *= -1;
    datos.sort((a, b) => a[col] > b[col] ? orden : -orden);
    render();
  });
});

function render() {
  tbody.innerHTML = "";
  datos.forEach(d => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${d.nombre}</td><td>${d.edad}</td>`;
    tbody.appendChild(tr);
  });
}