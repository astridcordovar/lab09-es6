export const promedio = (...notas) => {
  let suma = 0;

  for (const nota of notas) {
    suma += nota;
  }

  return suma / notas.length;
};

export const estado = (nota, minima = 13) => {
  return nota >= minima ? "Aprobado" : "Desaprobado";
};

const reporte = ({ nombre, notas }) => {
  const prom = promedio(...notas);

  return `${nombre}: ${prom.toFixed(1)} - ${estado(prom)}`;
};

export default reporte;