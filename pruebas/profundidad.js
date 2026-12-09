const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

const lista = new ListaEnlazada();
for (let i = 0; i < 100000; i += 1) lista.agregarAlFinal({ costo: i, motivo: `Atención ${i}` });

console.log(`Atenciones construidas: ${lista.obtenerTamanio()}`);
try {
  console.log(`Tamaño recursivo: ${lista.tamanioRecursivo()}`);
} catch (error) {
  if (error instanceof RangeError) {
    console.log(`La recursión agotó la pila de llamadas (${error.name}); tamaño iterativo almacenado: ${lista.obtenerTamanio()}.`);
  } else {
    throw error;
  }
}
