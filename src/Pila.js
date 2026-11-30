const Nodo = require('./Nodo');

// Se usan nodos para conservar una operación LIFO O(1) sin mover elementos.
class Pila {
  constructor() {
    this.tope = null;
    this.cantidad = 0;
  }

  apilar(dato) {
    const nodo = new Nodo(dato);
    nodo.siguiente = this.tope;
    this.tope = nodo;
    this.cantidad += 1;
  }

  desapilar() {
    if (this.estaVacia()) return null;
    const dato = this.tope.dato;
    this.tope = this.tope.siguiente;
    this.cantidad -= 1;
    return dato;
  }

  verTope() {
    return this.estaVacia() ? null : this.tope.dato;
  }

  estaVacia() {
    return this.cantidad === 0;
  }

  tamanio() {
    return this.cantidad;
  }
}

module.exports = Pila;
