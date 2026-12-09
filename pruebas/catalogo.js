const assert = require('node:assert/strict');
const {
  catalogoOriginal,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
  agregarOftalmologia,
} = require('../src/dominio/operacionesCatalogo');

assert.equal(contarServicios(catalogoOriginal), 9);
assert.equal(profundidad(catalogoOriginal), 4); // Catálogo reconstruido: rama cirugías profunda.
assert.deepEqual(rutaDeServicio(catalogoOriginal, 'Gata'), [
  'Patitas', 'Cirugías', 'Esterilización', 'Gata',
]);
assert.equal(rutaDeServicio(catalogoOriginal, 'Peluquería'), null);
assert.equal(buscarServicio(catalogoOriginal, 'Cardiología').nombre, 'Cardiología');
assert.equal(buscarServicio(catalogoOriginal, 'Peluquería'), null);
assert.equal(serviciosEnRango(catalogoOriginal, 80000, 150000).length, 5);
assert.deepEqual(
  serviciosEnRango(catalogoOriginal, 80000, 150000).map((servicio) => servicio.nombre),
  ['Consulta a domicilio', 'Dermatología', 'Cardiología', 'Con anestesia', 'Triple felina'],
);
assert.equal(precioPaquete({ nombre: 'Vacío', servicios: [], categorias: [] }), 0);
assert.equal(buscarServicio({ nombre: 'Vacía', servicios: [], categorias: [] }, 'algo'), null);
assert.deepEqual(rutaDeServicio({ nombre: 'Vacía', servicios: [], categorias: [] }, 'algo'), null);

const lineas = [];
listarCatalogo(catalogoOriginal, 0, (linea) => lineas.push(linea));
assert(lineas.some((linea) => linea.includes('- Gata: $280.000 COP')));

agregarOftalmologia(catalogoOriginal);
assert.equal(contarServicios(catalogoOriginal), 10);
assert.equal(profundidad(catalogoOriginal), 4);
const actualizado = [];
listarCatalogo(catalogoOriginal, 0, (linea) => actualizado.push(linea));
assert(actualizado.some((linea) => linea.includes('Oftalmología: $130.000 COP')));

console.log('Pruebas de catálogo: conteo, profundidad, rutas, búsquedas, rango y actualización verificados.');
