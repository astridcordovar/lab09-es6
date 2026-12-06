import estudiantes, { curso } from "./datos.js";
import reporte, { promedio, estado } from "./calculos.js";

const nuevo = {
  ...estudiantes[0],
  nombre: "Ana María"
};

const todos = [...estudiantes, nuevo];

console.log(`Curso: ${curso}`);

const lista = document.querySelector("#reportes");

todos.forEach((estudiante) => {
  const resultado = reporte(estudiante);

  console.log(resultado);

  const item = document.createElement("li");
  item.textContent = resultado;

  lista.appendChild(item);
});

const cantidad = todos.length;

const aprobados = todos.filter(({ notas }) => {
  const prom = promedio(...notas);
  return estado(prom) === "Aprobado";
}).length;

document.querySelector("#resumen").textContent =
  `Total de estudiantes: ${cantidad} | Aprobados: ${aprobados}`;
