const form = document.getElementById("form");
const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const mensaje = document.getElementById("mensaje");

function validarNombre() {
  const error = nombre.nextElementSibling;

  if (nombre.value.trim().length < 3) {
    nombre.className = "errorInput";
    error.textContent = "Mínimo 3 caracteres";
    return false;
  }

  nombre.className = "correcto";
  error.textContent = "";
  return true;
}

function validarEmail() {
  const error = email.nextElementSibling;
  const regex = /\S+@\S+\.\S+/;

  if (!regex.test(email.value)) {
    email.className = "errorInput";
    error.textContent = "Email inválido";
    return false;
  }

  email.className = "correcto";
  error.textContent = "";
  return true;
}

nombre.addEventListener("input", validarNombre);
email.addEventListener("input", validarEmail);

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (validarNombre() && validarEmail()) {
    mensaje.textContent = "Formulario enviado correctamente ";
  } else {
    mensaje.textContent = "Hay errores, revisá los campos ";
  }
});
