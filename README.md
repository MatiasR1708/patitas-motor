# Patitas v1.0

Motor de demostración para historiales clínicos veterinarios. Integra listas enlazadas, colas, pilas, catálogo jerárquico y una simulación de recepción con prioridad para urgencias.

## Ejecutar

Requiere Node.js. Desde la raíz del proyecto:

```bash
node demo.js
node pruebas/todo.js
```

Pruebas específicas y ejercicio de profundidad recursiva:

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/cola.js
node pruebas/editor.js
node pruebas/catalogo.js
node pruebas/profundidad.js
```

`profundidad.js` crea 100.000 atenciones para observar si Node agota la pila de llamadas; es independiente porque el límite de recursión depende del entorno.

## Organización

- `src/estructuras/`: `Nodo`, `ListaEnlazada`, `Cola` y `Pila`.
- `src/dominio/`: registro clínico, recepción, editor, catálogo, reportes y simulación.
- `demo.js`: catálogo, simulación, ejemplo de deshacer/rehacer, historiales y consulta de servicio.
- `pruebas/todo.js`: comprobaciones normales y de borde de las estructuras principales.

## Complejidades principales

| Estructura / operación | Complejidad | Uso |
| --- | --- | --- |
| Lista: agregar al inicio/final, tamaño almacenado | O(1) | Historial cronológico y cambios en extremos |
| Lista: buscar, insertar después, eliminar, recorrer | O(n) | Correcciones por condición y recorrido |
| Lista: tamaño/costo/búsqueda recursivos | O(n) tiempo, O(n) pila | Ejercicio recursivo; la versión iterativa evita agotar la pila |
| Cola: encolar/desencolar/ver frente | O(1) | Turnos FIFO |
| Pila: apilar/desapilar/ver tope | O(1) | Historial de acciones reversibles LIFO |
| Registro: localizar mascota por Map | O(1) esperado | Selección del historial |
| Catálogo: contar, listar, buscar, rutas, precio y rango | O(n) | Consultas sobre el árbol de servicios |

## Doce mini retos y decisiones

1. Nodo y enlaces manuales: introduce referencias entre atenciones.
2. Lista enlazada: cabeza y cola permiten insertar en extremos en O(1).
3. Correcciones: búsqueda, inserción y eliminación mantienen la cadena conectada.
4. Registro v0.1: un Map indexa historiales y cada mascota usa una lista.
5. Cola: nodos con frente/final aplican FIFO sin el coste de `shift()`.
6. Urgencias: dos colas separan prioridades y conservan orden de llegada.
7. Pila y editor: dos pilas permiten deshacer y rehacer cambios.
8. Motor v0.2: recepción, registro y edición se integran en la simulación.
9. Catálogo recursivo: un árbol representa categorías y su profundidad.
10. Búsqueda y paquetes: recursión encuentra servicios, rutas y suma precios.
11. Recorridos recursivos: comparan recursión con versiones iterativas del historial.
12. Demo v1.0: organiza módulos, pruebas globales y demostración integrada.

La bitácora del curso contiene diagramas, trazas manuales, mediciones comparativas y decisiones detalladas de complejidad.
