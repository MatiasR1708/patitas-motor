const Nodo = require('./Nodo');

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  agregarAlFinal(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      this.cola.siguiente = nuevoNodo;
      this.cola = nuevoNodo;
    }

    this.tamanio += 1;
  }

  agregarAlInicio(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      nuevoNodo.siguiente = this.cabeza;
      this.cabeza = nuevoNodo;
    }

    this.tamanio += 1;
  }

  recorrer(callback) {
    let actual = this.cabeza;

    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  tamanioRecursivo() {
    const contar = (nodo) => {
      if (nodo === null) return 0;
      return 1 + contar(nodo.siguiente);
    };
    return contar(this.cabeza);
  }

  costoTotalRecursivo() {
    const sumar = (nodo) => {
      if (nodo === null) return 0;
      return nodo.dato.costo + sumar(nodo.siguiente);
    };
    return sumar(this.cabeza);
  }

  buscarRecursivo(condicion) {
    const buscar = (nodo) => {
      if (nodo === null) return null;
      if (condicion(nodo.dato)) return nodo.dato;
      return buscar(nodo.siguiente);
    };
    return buscar(this.cabeza);
  }

  imprimirAlReves(callback = (dato) => console.log(dato.motivo)) {
    const imprimir = (nodo) => {
      if (nodo === null) return;
      imprimir(nodo.siguiente);
      callback(nodo.dato);
    };
    imprimir(this.cabeza);
  }

  aArreglo() {
    const datos = [];
    this.recorrer((dato) => datos.push(dato));
    return datos;
  }

  buscar(condicion) {
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) return actual.dato;
      actual = actual.siguiente;
    }

    return null;
  }

  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;

    while (actual !== null && !condicion(actual.dato)) {
      actual = actual.siguiente;
    }

    if (actual === null) return false;

    const nuevoNodo = new Nodo(dato);
    nuevoNodo.siguiente = actual.siguiente;
    actual.siguiente = nuevoNodo;

    if (this.cola === actual) this.cola = nuevoNodo;
    this.tamanio += 1;
    return true;
  }

  eliminar(condicion) {
    let anterior = null;
    let actual = this.cabeza;

    while (actual !== null && !condicion(actual.dato)) {
      anterior = actual;
      actual = actual.siguiente;
    }

    if (actual === null) return null;

    if (anterior === null) {
      this.cabeza = actual.siguiente;
    } else {
      anterior.siguiente = actual.siguiente;
    }

    if (this.cola === actual) this.cola = anterior;
    this.tamanio -= 1;

    if (this.tamanio === 0) {
      this.cabeza = null;
      this.cola = null;
    }

    return actual.dato;
  }

  estaVacia() {
    return this.tamanio === 0;
  }

  obtenerTamanio() {
    return this.tamanio;
  }
}

module.exports = ListaEnlazada;
