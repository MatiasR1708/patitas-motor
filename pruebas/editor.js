const assert = require('node:assert/strict');
const RegistroClinico = require('../src/RegistroClinico');
const Editor = require('../src/Editor');
const Pila = require('../src/Pila');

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
assert.deepEqual(ids(), ['B', 'A']);
editor.deshacer();
assert.deepEqual(ids(), ['B']);
editor.rehacer();
assert.deepEqual(ids(), ['B', 'A']);
editor.agregar('Lola', atencion('C'));
assert.deepEqual(ids(), ['B', 'A', 'C']);
assert.equal(editor.rehacer(), null);
assert.deepEqual(ids(), ['B', 'A', 'C']);
assert.equal(editor.deshacerPila.tamanio(), 4);
assert.equal(editor.rehacerPila.tamanio(), 0);

console.log('Pruebas de Pila y Editor: LIFO, deshacer/rehacer y nueva acción verificados.');
