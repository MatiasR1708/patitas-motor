const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

const comprobarEstado = (lista, valores, nombre) => {
  assert.deepEqual(lista.aArreglo(), valores, `${nombre}: orden de datos`);
  assert.equal(lista.obtenerTamanio(), valores.length, `${nombre}: tamaño`);
  assert.equal(lista.estaVacia(), valores.length === 0, `${nombre}: vacía`);

  if (valores.length === 0) {
    assert.equal(lista.cabeza, null, `${nombre}: cabeza vacía`);
    assert.equal(lista.cola, null, `${nombre}: cola vacía`);
  } else {
    assert.deepEqual(lista.cabeza.dato, valores[0], `${nombre}: cabeza`);
    assert.deepEqual(lista.cola.dato, valores[valores.length - 1], `${nombre}: cola`);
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

const historialCostos = new ListaEnlazada();
historialCostos.agregarAlFinal({ id: 'uno', costo: 10, motivo: 'Primera' });
historialCostos.agregarAlFinal({ id: 'dos', costo: 20, motivo: 'Segunda' });
historialCostos.agregarAlFinal({ id: 'tres', costo: 30, motivo: 'Tercera' });
assert.equal(historialCostos.tamanioRecursivo(), 3);
assert.equal(historialCostos.costoTotalRecursivo(), 60);
assert.equal(historialCostos.buscarRecursivo((dato) => dato.id === 'dos').costo, 20);
assert.equal(historialCostos.buscarRecursivo((dato) => dato.id === 'no'), null);
const ordenInverso = [];
historialCostos.imprimirAlReves((dato) => ordenInverso.push(dato.id));
assert.deepEqual(ordenInverso, ['tres', 'dos', 'uno']);

const listaSinDatos = new ListaEnlazada();
assert.equal(listaSinDatos.tamanioRecursivo(), 0);
assert.equal(listaSinDatos.costoTotalRecursivo(), 0);
assert.equal(listaSinDatos.buscarRecursivo(() => true), null);
const inversoVacio = [];
listaSinDatos.imprimirAlReves((dato) => inversoVacio.push(dato));
assert.deepEqual(inversoVacio, []);

console.log('Pruebas de ListaEnlazada: 6 casos verificados correctamente.');
console.log('Métodos recursivos de lista: casos normal y vacío verificados.');

// Búsqueda, inserción y eliminación: bordes de cabeza, cola y lista vacía.
const operaciones = new ListaEnlazada();
const dato = (id) => ({ id });
const porId = (id) => (elemento) => elemento.id === id;
const validar = (valores, etiqueta) => comprobarEstado(operaciones, valores, etiqueta);

assert.equal(operaciones.buscar(porId(1)), null);
assert.equal(operaciones.eliminar(porId(1)), null);
validar([], 'operar en lista vacía');

operaciones.agregarAlFinal(dato(1));
assert.deepEqual(operaciones.eliminar(porId(1)), dato(1));
validar([], 'eliminar único nodo');

for (const id of [1, 2, 3]) operaciones.agregarAlFinal(dato(id));
assert.deepEqual(operaciones.buscar(porId(2)), dato(2));
assert.equal(operaciones.insertarDespuesDe(porId(3), dato(4)), true);
validar([dato(1), dato(2), dato(3), dato(4)], 'insertar después de la cola');
assert.deepEqual(operaciones.eliminar(porId(1)), dato(1));
validar([dato(2), dato(3), dato(4)], 'eliminar cabeza');
assert.deepEqual(operaciones.eliminar(porId(4)), dato(4));
validar([dato(2), dato(3)], 'eliminar cola');
assert.equal(operaciones.cola.siguiente, null);
assert.equal(operaciones.eliminar(porId(99)), null);
validar([dato(2), dato(3)], 'eliminar inexistente');
assert.deepEqual(operaciones.eliminar(porId(2)), dato(2));
validar([dato(3)], 'eliminar intermedio/cabeza restante');

console.log('Pruebas de búsqueda, inserción y eliminación: casos borde verificados.');
