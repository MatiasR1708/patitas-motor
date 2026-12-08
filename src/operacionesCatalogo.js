const catalogoOriginal = require('./catalogo');

const contarServicios = (categoria) => {
  // Caso base: categoría sin hijas. Reducción: contar cada hija.
  // Combinación: servicios locales más la suma de las ramas hijas.
  const locales = categoria.servicios.length;
  const deHijas = categoria.categorias.reduce(
    (total, hija) => total + contarServicios(hija),
    0,
  );
  return locales + deHijas;
};

const listarCatalogo = (categoria, nivel = 0, salida = console.log) => {
  // Caso base: no quedan categorías hijas. Reducción: visitar cada hija
  // con nivel + 1. Combinación: imprimir servicios locales indentados.
  const sangria = '  '.repeat(nivel);
  salida(`${sangria}${categoria.nombre}`);
  for (const servicio of categoria.servicios) {
    salida(`${sangria}  - ${servicio.nombre}: $${servicio.precio.toLocaleString('es-CO')} COP`);
  }
  for (const hija of categoria.categorias) {
    listarCatalogo(hija, nivel + 1, salida);
  }
};

const profundidad = (categoria) => {
  // Caso base: sin hijas, la categoría aporta un nivel. Reducción: medir
  // cada hija. Combinación: uno más que la rama hija de mayor profundidad.
  if (categoria.categorias.length === 0) return 1;
  return 1 + Math.max(...categoria.categorias.map(profundidad));
};

const buscarServicio = (categoria, nombre) => {
  // Caso base: categoría sin servicios/hijas. Reducción: examinar cada rama.
  // Combinación: devolver el primer resultado encontrado o null.
  const local = categoria.servicios.find((servicio) =>
    servicio.nombre.toLocaleLowerCase('es').includes(nombre.toLocaleLowerCase('es')),
  );
  if (local) return local;

  for (const hija of categoria.categorias) {
    const encontrado = buscarServicio(hija, nombre);
    if (encontrado !== null) return encontrado;
  }
  return null;
};

const rutaDeServicio = (categoria, nombre, camino = []) => {
  // Caso base: sin hija contiene el servicio, retornar null. Reducción:
  // buscar en cada hija. Combinación: anteponer el nombre de esta categoría.
  if (categoria.servicios.some((servicio) =>
    servicio.nombre.toLocaleLowerCase('es') === nombre.toLocaleLowerCase('es'),
  )) {
    return [...camino, categoria.nombre];
  }

  for (const hija of categoria.categorias) {
    const ruta = rutaDeServicio(hija, nombre, [...camino, categoria.nombre]);
    if (ruta !== null) return ruta;
  }
  return null;
};

const precioPaquete = (categoria) => {
  // Caso base: categoría sin servicios ni hijas vale 0. Reducción: calcular
  // subtotales sin descuento por cada rama. Combinación: sumar todo y aplicar
  // el 10 % una sola vez al total, nunca una vez por subcategoría.
  const precioTotal = (rama) =>
    rama.servicios.reduce((total, servicio) => total + servicio.precio, 0) +
    rama.categorias.reduce((total, hija) => total + precioTotal(hija), 0);
  return Math.round(precioTotal(categoria) * 0.9);
};

const serviciosEnRango = (categoria, minimo, maximo) => {
  // Caso base: rama vacía retorna []. Reducción: filtrar cada categoría hija.
  // Combinación: concatenar locales e hijos; los límites son inclusivos.
  const locales = categoria.servicios.filter(
    (servicio) => servicio.precio >= minimo && servicio.precio <= maximo,
  );
  return categoria.categorias.reduce(
    (resultado, hija) => resultado.concat(serviciosEnRango(hija, minimo, maximo)),
    locales,
  );
};

const agregarOftalmologia = (catalogo = catalogoOriginal) => {
  const especializada = catalogo.categorias.find((categoria) => categoria.nombre === 'Especializada');
  if (!especializada) throw new Error('No existe la categoría Especializada');
  especializada.categorias.push({
    nombre: 'Oftalmología',
    servicios: [{ nombre: 'Oftalmología', precio: 130000 }],
    categorias: [],
  });
};

module.exports = {
  catalogoOriginal,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
  agregarOftalmologia,
};
