const data = [
  { pregunta: "¿Qué es el DOM?", respuesta: "Una interfaz para manipular el documento." },
  { pregunta: "¿Qué es un nodo?", respuesta: "Cada elemento del DOM es un nodo." },
  { pregunta: "¿Qué es un evento?", respuesta: "Una acción del usuario o del sistema." }
];

const contenedor = document.getElementById("acordeon");

data.forEach(item => {
  const div = document.createElement("div");
  div.className = "item";

  const h3 = document.createElement("div");
  h3.className = "pregunta";
  h3.textContent = item.pregunta;

  const p = document.createElement("div");
  p.className = "respuesta";
  p.textContent = item.respuesta;

  h3.addEventListener("click", () => {
    p.style.display = p.style.display === "block" ? "none" : "block";
  });

  div.appendChild(h3);
  div.appendChild(p);
  contenedor.appendChild(div);
});
