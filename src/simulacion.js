const Recepcion = require('./Recepcion');

const minutos = (hora) => {
  const [h, m] = hora.split(':').map(Number);
  return h * 60 + m;
};

const mostrarHora = (valor) => {
  const horas = Math.floor(valor / 60);
  const mins = valor % 60;
  return `${horas}:${String(mins).padStart(2, '0')}`;
};

const llegadas = [
  { hora: '8:00', mascota: 'Toby', tipo: 'General', motivo: 'Control de vacunas' },
  { hora: '8:05', mascota: 'Max', tipo: 'General', motivo: 'Revisión de piel' },
  { hora: '8:10', mascota: 'Luna', tipo: 'Urgencia', motivo: 'Intoxicación' },
  { hora: '8:20', mascota: 'Simón', tipo: 'General', motivo: 'Corte de uñas' },
  { hora: '8:25', mascota: 'Kira', tipo: 'Urgencia', motivo: 'Herida en pata' },
  { hora: '8:40', mascota: 'Nala', tipo: 'General', motivo: 'Desparasitación' },
  { hora: '9:00', mascota: 'Rocky', tipo: 'Urgencia', motivo: 'Dificultad para respirar' },
];

const recepcion = new Recepcion();
const esperando = [];
const resultados = [];
let indiceLlegada = 0;
let ahora = minutos(llegadas[0].hora);
const duracionAtencion = 20;

while (indiceLlegada < llegadas.length || !recepcion.urgencias.estaVacia() || !recepcion.generales.estaVacia() || esperando.length > 0) {
  while (indiceLlegada < llegadas.length && minutos(llegadas[indiceLlegada].hora) <= ahora) {
    const llegada = llegadas[indiceLlegada];
    recepcion.registrarLlegada({
      mascota: llegada.mascota,
      tipo: llegada.tipo,
      motivo: llegada.motivo,
      horaLlegada: minutos(llegada.hora),
    });
    indiceLlegada += 1;
  }

  if (esperando.length === 0 && !recepcion.urgencias.estaVacia() || esperando.length === 0 && !recepcion.generales.estaVacia()) {
    const turno = recepcion.llamarSiguiente();
    resultados.push({
      ...turno,
      horaAtencion: ahora,
      espera: ahora - turno.horaLlegada,
    });
    esperando.push({ fin: ahora + duracionAtencion, turno });
  }

  if (esperando.length > 0) {
    const tiempoFin = esperando[0].fin;
    const proximaLlegada = indiceLlegada < llegadas.length ? minutos(llegadas[indiceLlegada].hora) : Infinity;

    if (proximaLlegada < tiempoFin) {
      ahora = proximaLlegada;
      continue;
    }

    ahora = tiempoFin;
    esperando.shift();
  } else if (indiceLlegada < llegadas.length) {
    ahora = Math.max(ahora, minutos(llegadas[indiceLlegada].hora));
  }
}

const sumas = { Urgencia: { total: 0, cantidad: 0 }, General: { total: 0, cantidad: 0 } };
console.log('Reporte de atención (20 minutos por consulta):');
for (const resultado of resultados) {
  console.log(
    `${resultado.mascota} (${resultado.tipo}) — llegó ${mostrarHora(resultado.horaLlegada)}, atendido ${mostrarHora(resultado.horaAtencion)}, espera ${resultado.espera} min`,
  );
  const grupo = resultado.tipo === 'Urgencia' ? sumas.Urgencia : sumas.General;
  grupo.total += resultado.espera;
  grupo.cantidad += 1;
}

for (const tipo of ['Urgencia', 'General']) {
  const grupo = sumas[tipo];
  const promedio = grupo.cantidad === 0 ? 0 : grupo.total / grupo.cantidad;
  console.log(`Espera promedio ${tipo.toLowerCase()}: ${promedio} min`);
}
