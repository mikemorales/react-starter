// Configuración completa de tipos de ruta/cita
export const ROUTE_OPTIONS = [
  { id: 1, name: 'Ruta1', color: 'bg-blue-100 text-blue-800' },
  { id: 2, name: 'Ruta2', color: 'bg-green-100 text-green-800' },
  { id: 3, name: 'Ruta3', color: 'bg-yellow-100 text-yellow-800' },
  { id: 4, name: 'Ruta4', color: 'bg-red-100 text-red-800' },
  { id: 5, name: 'Sucursal Polanco', color: 'bg-purple-100 text-purple-800' },
  { id: 6, name: 'Sucursal Interlomas', color: 'bg-pink-100 text-pink-800' },
  { id: 7, name: 'Llamadas', color: 'bg-indigo-100 text-indigo-800' },
  { id: 8, name: 'Envíos', color: 'bg-teal-100 text-teal-800' },
  { id: 9, name: 'Apartar espacio/promesa de horario', color: 'bg-orange-100 text-orange-800' },
];

// Para el formulario (select options)
export const routeTypeOptions = ROUTE_OPTIONS.map(route => ({
  value: route.id.toString(),
  label: route.name
}));

// Para las tablas del dashboard
export const ROUTE_TYPES = ROUTE_OPTIONS;

// Configuración de opciones para lapso de traslado
// Incremento de 5 en 5 minutos hasta 30 minutos
// Incremento de 10 en 10 minutos de 30 a 60 minutos
// Incremento de 15 en 15 minutos después de 60 minutos hasta 2 horas
export const TRANSFER_DURATION_OPTIONS = [
  { value: "5", label: "5 min" },
  { value: "10", label: "10 min" },
  { value: "15", label: "15 min" },
  { value: "20", label: "20 min" },
  { value: "25", label: "25 min" },
  { value: "30", label: "30 min" },
  { value: "40", label: "40 min" },
  { value: "50", label: "50 min" },
  { value: "60", label: "1 hr" },
  { value: "75", label: "1:15 hr" },
  { value: "90", label: "1:30 hr" },
  { value: "105", label: "1:45 hr" },
  { value: "120", label: "2 hr" },
];
