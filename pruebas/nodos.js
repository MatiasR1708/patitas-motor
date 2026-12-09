const Nodo = require('../src/estructuras/Nodo');

const atenciones = [
  {
    fecha: '02/02',
    motivo: 'Vacunación',
    veterinario: 'Dra. Ríos',
    costo: 85000,
  },
  {
    fecha: '15/03',
    motivo: 'Control de peso',
    veterinario: 'Dr. Gómez',
    costo: 40000,
  },
  {
    fecha: '20/05',
    motivo: 'Limpieza dental',
    veterinario: 'Dra. Ríos',
    costo: 150000,
  },
];

const primerNodo = new Nodo(atenciones[0]);
const segundoNodo = new Nodo(atenciones[1]);
const tercerNodo = new Nodo(atenciones[2]);

primerNodo.siguiente = segundoNodo;
segundoNodo.siguiente = tercerNodo;
const cabeza = primerNodo;

const formatoMoneda = (valor) =>
  `$${valor.toLocaleString('es-CO')}`;

console.log('Historial de Lola:');
let actual = cabeza;
while (actual !== null) {
  const { fecha, motivo, veterinario, costo } = actual.dato;
  console.log(
    `${fecha} — ${motivo} — ${veterinario} — ${formatoMoneda(costo)}`,
  );
  actual = actual.siguiente;
}

let total = 0;
actual = cabeza;
while (actual !== null) {
  total += actual.dato.costo;
  actual = actual.siguiente;
}

console.log(`Costo total: ${formatoMoneda(total)}`);
