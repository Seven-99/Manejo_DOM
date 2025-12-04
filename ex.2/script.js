const valor = document.getElementById("valor");
const btnSumar = document.getElementById("sumar");
const btnRestar = document.getElementById("restar");
const btnReset = document.getElementById("reset");

let contador = 0;

function actualizar() {
  valor.textContent = contador;
  btnRestar.disabled = contador === 0;
}

btnSumar.addEventListener("click", () => {
  contador++;
  actualizar();
});

btnRestar.addEventListener("click", () => {
  if (contador > 0) contador--;
  actualizar();
});

btnReset.addEventListener("click", () => {
  contador = 0;
  actualizar();
});

actualizar();