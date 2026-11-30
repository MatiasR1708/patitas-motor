const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/ListaEnlazada');

const comprobarEstado = (lista, valores, nombre) => {
  assert.deepEqual(lista.aArreglo(), valores, `${nombre}: orden de datos`);
  assert.equal(lista.obtenerTamanio(), valores.length, `${nombre}: tamaño`);
  assert.equal(lista.estaVacia(), valores.length === 0, `${nombre}: vacía`);

  if (valores.length === 0) {
    assert.equal(lista.cabeza, null, `${nombre}: cabeza vacía`);
    assert.equal(lista.cola, null, `${nombre}: cola vacía`);
  } else {
    assert.equal(lista.cabeza.dato, valores[0], `${nombre}: cabeza`);
    assert.equal(lista.cola.dato, valores[valores.length - 1], `${nombre}: cola`);
    assert.equal(lista.cola.siguiente, null, `${nombre}: cola terminal`);
  }
};

// Caso 1: agregar al final de una lista vacía.
const alFinalVacia = new ListaEnlazada();
comprobarEstado(alFinalVacia, [], 'final sobre lista vacía antes');
alFinalVacia.agregarAlFinal('A');
comprobarEstado(alFinalVacia, ['A'], 'final sobre lista vacía');
assert.equal(alFinalVacia.cabeza, alFinalVacia.cola);

// Caso 2: agregar al final de una lista con un nodo.
alFinalVacia.agregarAlFinal('B');
comprobarEstado(alFinalVacia, ['A', 'B'], 'final sobre un nodo');

// Caso 3: agregar al final de una lista con varios nodos.
alFinalVacia.agregarAlFinal('C');
comprobarEstado(alFinalVacia, ['A', 'B', 'C'], 'final sobre varios nodos');

// Caso 4: agregar al inicio de una lista vacía.
const alInicioVacia = new ListaEnlazada();
comprobarEstado(alInicioVacia, [], 'inicio sobre lista vacía antes');
alInicioVacia.agregarAlInicio('A');
comprobarEstado(alInicioVacia, ['A'], 'inicio sobre lista vacía');
assert.equal(alInicioVacia.cabeza, alInicioVacia.cola);

// Caso 5: agregar al inicio de una lista con un nodo.
alInicioVacia.agregarAlInicio('B');
comprobarEstado(alInicioVacia, ['B', 'A'], 'inicio sobre un nodo');

// Caso 6: agregar al inicio de una lista con varios nodos.
alInicioVacia.agregarAlInicio('C');
comprobarEstado(alInicioVacia, ['C', 'B', 'A'], 'inicio sobre varios nodos');

const visitados = [];
alInicioVacia.recorrer((dato) => visitados.push(dato));
assert.deepEqual(visitados, ['C', 'B', 'A'], 'recorrer ejecuta callback en orden');

console.log('Pruebas de ListaEnlazada: 6 casos verificados correctamente.');
