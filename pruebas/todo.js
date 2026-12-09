const assert = require('node:assert/strict');
const Nodo = require('../src/estructuras/Nodo');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const Cola = require('../src/estructuras/Cola');
const Pila = require('../src/estructuras/Pila');
const RegistroClinico = require('../src/dominio/RegistroClinico');
const Recepcion = require('../src/dominio/Recepcion');
const Editor = require('../src/dominio/Editor');
const catalogo = require('../src/dominio/operacionesCatalogo');
const { ejecutarSimulacion } = require('../src/dominio/simulacion');

let correctas = 0;
let fallidas = 0;
const probar = (nombre, operacion) => {
  try {
    assert.equal(operacion(), true);
    console.log(`OK — ${nombre}`);
    correctas += 1;
  } catch (error) {
    console.log(`FALLA — ${nombre}: ${error.message}`);
    fallidas += 1;
  }
};

probar('Nodo inicializa el enlace vacío', () => new Nodo('x').siguiente === null);
probar('Lista agrega y cuenta', () => {
  const lista = new ListaEnlazada(); lista.agregarAlFinal({ costo: 2 });
  return lista.obtenerTamanio() === 1 && lista.tamanioRecursivo() === 1;
});
probar('Lista vacía busca como null', () => new ListaEnlazada().buscarRecursivo(() => true) === null);
probar('Cola conserva FIFO', () => {
  const cola = new Cola(); cola.encolar('a'); cola.encolar('b');
  return cola.desencolar() === 'a' && cola.desencolar() === 'b';
});
probar('Cola vacía desencola null', () => new Cola().desencolar() === null);
probar('Pila conserva LIFO', () => {
  const pila = new Pila(); pila.apilar('a'); pila.apilar('b');
  return pila.desapilar() === 'b' && pila.desapilar() === 'a';
});
probar('Pila vacía desapila null', () => new Pila().desapilar() === null);
probar('Registro crea historial al registrar', () => {
  const r = new RegistroClinico(); r.registrarAtencion('Lola', { costo: 5 });
  return r.obtenerHistorial('Lola').obtenerTamanio() === 1;
});
probar('Recepción prioriza urgencia', () => {
  const r = new Recepcion();
  r.registrarLlegada({ mascota: 'General', tipo: 'General' });
  r.registrarLlegada({ mascota: 'Urgente', tipo: 'Urgencia' });
  return r.llamarSiguiente().mascota === 'Urgente';
});
probar('Recepción vacía devuelve null', () => new Recepcion().llamarSiguiente() === null);
probar('Editor puede deshacer una adición', () => {
  const r = new RegistroClinico(); const e = new Editor(r);
  e.agregar('Lola', { motivo: 'x', costo: 0 }); e.deshacer();
  return r.obtenerHistorial('Lola').estaVacia();
});
probar('Editor rehace acción deshecha', () => {
  const r = new RegistroClinico(); const e = new Editor(r);
  e.agregar('Lola', { motivo: 'x', costo: 0 }); e.deshacer(); e.rehacer();
  return r.obtenerHistorial('Lola').obtenerTamanio() === 1;
});
probar('Catálogo cuenta diez servicios luego de agregar Oftalmología', () => {
  const copia = structuredClone(catalogo.catalogoOriginal);
  catalogo.agregarOftalmologia(copia);
  return catalogo.contarServicios(copia) === 10;
});
probar('Catálogo sin coincidencia devuelve null', () => catalogo.buscarServicio(catalogo.catalogoOriginal, 'no existe') === null);
probar('Simulación atiende las siete mascotas', () => ejecutarSimulacion({ imprimir: false }).resultados.length === 7);

console.log(`\nResultado: ${correctas} OK, ${fallidas} FALLA.`);
if (fallidas > 0) process.exitCode = 1;
