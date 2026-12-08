# Patitas Motor

Ejercicios de estructuras de datos para representar y administrar historiales
clínicos veterinarios mediante nodos y una lista enlazada.

## Requisitos

- Node.js

## Ejecutar

Desde la carpeta del proyecto:

```bash
node pruebas/nodos.js
node pruebas/lista.js
node src/reporte.js
node pruebas/cola.js
node pruebas/editor.js
node src/simulacion.js
node pruebas/catalogo.js
```

`nodos.js` recorre manualmente las tres atenciones de Lola y calcula su costo
total. `lista.js` comprueba inserciones al inicio y al final, búsqueda,
inserción posterior, eliminación, recorrido, cabeza, cola y tamaño.
`RegistroClinico` organiza una lista por mascota y `reporte.js` muestra los
historiales, sus totales y la última vacunación registrada.
`Cola` implementa turnos FIFO con nodos y `Recepcion` prioriza las urgencias;
`Pila` y `Editor` permiten deshacer y rehacer cambios en historiales.
`simulacion.js` calcula el orden de atención y los tiempos de espera, registra
las atenciones al cierre de cada consulta y demuestra la corrección de un
registro equivocado mediante deshacer.
`catalogo.js` y `operacionesCatalogo.js` contienen el catálogo jerárquico y
operaciones recursivas de conteo, listado, profundidad, búsqueda, rutas,
paquetes con descuento y filtros por rango.
