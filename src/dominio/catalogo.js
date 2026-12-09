// Catálogo reconstruido a partir de los criterios originales del MiniReto.
// Cada servicio incluye nombre y precio en COP; las categorías contienen
// servicios locales y subcategorías para practicar recursión.
const catalogo = {
  nombre: 'Patitas',
  servicios: [],
  categorias: [
    {
      nombre: 'Consultas',
      servicios: [
        { nombre: 'Consulta a domicilio', precio: 100000 },
        { nombre: 'Consulta general', precio: 60000 },
        { nombre: 'Consulta de seguimiento', precio: 70000 },
      ],
      categorias: [],
    },
    {
      nombre: 'Especializada',
      servicios: [],
      categorias: [
        {
          nombre: 'Piel',
          servicios: [{ nombre: 'Dermatología', precio: 120000 }],
          categorias: [],
        },
        {
          nombre: 'Cardiología',
          servicios: [{ nombre: 'Cardiología', precio: 150000 }],
          categorias: [],
        },
      ],
    },
    {
      nombre: 'Cirugías',
      servicios: [],
      categorias: [
        {
          nombre: 'Esterilización',
          servicios: [],
          categorias: [
            {
              nombre: 'Gata',
              servicios: [{ nombre: 'Gata', precio: 280000 }],
              categorias: [],
            },
            {
              nombre: 'Perra',
              servicios: [{ nombre: 'Perra', precio: 350000 }],
              categorias: [],
            },
            {
              nombre: 'Con anestesia',
              servicios: [{ nombre: 'Con anestesia', precio: 150000 }],
              categorias: [],
            },
          ],
        },
      ],
    },
    {
      nombre: 'Vacunación',
      servicios: [
        { nombre: 'Triple felina', precio: 85000 },
      ],
      categorias: [],
    },
  ],
};

module.exports = catalogo;
