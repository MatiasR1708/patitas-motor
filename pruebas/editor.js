const assert = require('node:assert/strict');
const RegistroClinico = require('../src/dominio/RegistroClinico');
const Editor = require('../src/dominio/Editor');
const Pila = require('../src/estructuras/Pila');

const pila = new Pila();
assert.equal(pila.desapilar(), null);
pila.apilar('A');
pila.apilar('B');
assert.equal(pila.verTope(), 'B');
assert.equal(pila.tamanio(), 2);
assert.equal(pila.desapilar(), 'B');
assert.equal(pila.desapilar(), 'A');
assert.equal(pila.estaVacia(), true);

const registro = new RegistroClinico();
const editor = new Editor(registro);
const atencion = (id) => ({ id, motivo: `Atención ${id}`, costo: 0 });
const ids = () => (registro.obtenerHistorial('Lola')?.aArreglo() ?? []).map((a) => a.id);

editor.agregar('Lola', atencion('A'));
assert.deepEqual(ids(), ['A']);
editor.agregar('Lola', atencion('B'));
assert.deepEqual(ids(), ['A', 'B']);
editor.eliminar('Lola', (a) => a.id === 'A');
assert.deepEqual(ids(), ['B']);
editor.deshacer();
assert.deepEqual(ids(), ['A', 'B']);
editor.deshacer();
assert.deepEqual(ids(), ['A']);
editor.rehacer();
assert.deepEqual(ids(), ['A', 'B']);
editor.agregar('Lola', atencion('C'));
assert.deepEqual(ids(), ['A', 'B', 'C']);
assert.equal(editor.rehacer(), null);
assert.deepEqual(ids(), ['A', 'B', 'C']);
assert.equal(editor.deshacerPila.tamanio(), 3);
assert.equal(editor.rehacerPila.tamanio(), 0);

console.log('Pruebas de Pila y Editor: LIFO, deshacer/rehacer y nueva acción verificados.');
