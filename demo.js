const RegistroClinico = require('./src/dominio/RegistroClinico');
const Editor = require('./src/dominio/Editor');
const { catalogoOriginal, listarCatalogo, buscarServicio, rutaDeServicio, precioPaquete } = require('./src/dominio/operacionesCatalogo');
const { ejecutarSimulacion } = require('./src/dominio/simulacion');

console.log('\n1. CATÁLOGO JERÁRQUICO');
listarCatalogo(catalogoOriginal);

console.log('\n2. SIMULACIÓN DE URGENCIAS');
const resultados = ejecutarSimulacion({ imprimir: true });

console.log('\n3. CORRECCIÓN CON DESHACER Y REHACER');
const registroDemo = new RegistroClinico();
const editorDemo = new Editor(registroDemo);
const equivocada = { motivo: 'Control asignado por error', costo: 0 };
const correcta = { motivo: 'Control correcto', costo: 0 };
editorDemo.agregar('Toby', equivocada);
console.log('Después del registro equivocado:', registroDemo.obtenerHistorial('Toby').obtenerTamanio());
editorDemo.deshacer();
console.log('Después de deshacer:', registroDemo.obtenerHistorial('Toby').obtenerTamanio());
editorDemo.agregar('Toby', correcta);
editorDemo.rehacer();
console.log('Rehacer después de una acción nueva:', editorDemo.rehacer() === null ? 'sin efecto (pila de rehacer vacía)' : 'se reaplicó una acción');
editorDemo.deshacer();
editorDemo.rehacer();
console.log('Después de rehacer la acción correcta:', registroDemo.obtenerHistorial('Toby').obtenerTamanio());

console.log('\n4. HISTORIALES FINALES');
for (const [mascota, atenciones] of resultados.historiales) {
  console.log(`${mascota}:`);
  atenciones.forEach((atencion) => console.log(`  ${atencion.hora} — ${atencion.motivo}`));
}

console.log('\n5. BÚSQUEDA Y PRECIO DE PAQUETE');
const servicio = buscarServicio(catalogoOriginal, 'Gata');
const ruta = rutaDeServicio(catalogoOriginal, 'Gata');
const categoriaCirugias = catalogoOriginal.categorias.find((categoria) => categoria.nombre === 'Cirugías');
console.log(`Servicio: ${servicio?.nombre ?? 'no encontrado'} ($${servicio?.precio.toLocaleString('es-CO') ?? 0} COP)`);
console.log(`Ruta: ${ruta?.join(' › ') ?? 'sin ruta'}`);
const totalCirugias = categoriaCirugias.categorias[0].categorias
  .reduce((total, subcategoria) => total + subcategoria.servicios.reduce((suma, item) => suma + item.precio, 0), 0);
console.log(`Paquete Cirugías antes del descuento: $${totalCirugias.toLocaleString('es-CO')} COP`);
console.log(`Paquete Cirugías con 10 % de descuento: $${precioPaquete(categoriaCirugias).toLocaleString('es-CO')} COP`);

