const assert = require('node:assert/strict');
const Cola = require('../src/estructuras/Cola');

const cola = new Cola();
assert.equal(cola.desencolar(), null);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);

const turnos = [
  { mascota: 'Lola', tutor: 'Ana', horaLlegada: '8:00', motivo: 'Vacunación' },
  { mascota: 'Toby', tutor: 'Luis', horaLlegada: '8:05', motivo: 'Control' },
  { mascota: 'Mía', tutor: 'Eva', horaLlegada: '8:10', motivo: 'Consulta' },
  { mascota: 'Max', tutor: 'Paz', horaLlegada: '8:15', motivo: 'Piel' },
  { mascota: 'Kira', tutor: 'Sol', horaLlegada: '8:20', motivo: 'Herida' },
];

for (const turno of turnos) cola.encolar(turno);
assert.equal(cola.tamanio(), 5);
assert.equal(cola.verFrente(), turnos[0]);
assert.equal(cola.frente.dato, turnos[0]);
assert.equal(cola.final.dato, turnos[4]);

const atendidos = turnos.map(() => cola.desencolar());
assert.deepEqual(atendidos, turnos);
assert.equal(cola.estaVacia(), true);
assert.equal(cola.tamanio(), 0);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);
assert.equal(cola.desencolar(), null);

console.log('Pruebas de Cola: cinco turnos FIFO y cola vacía verificados.');
