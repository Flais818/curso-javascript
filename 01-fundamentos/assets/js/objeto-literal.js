// nombre = llave Mario = valor
let personaje = {
    nombre: 'Mario',
    apellido: 'Bros',
    edad: 40,
    profesion: 'Plomero',
    casado: true,
    vivo: false,
    cords: {
        lat: 34,
        longitud: -118
    },
    hermanos: ['Luigi', 'Peach'],
    direccion: {
        ciudad: 'New York',
        zip: 554324,
    },
    'ultima-pelicula': 'Mario Bros La Pelicula'
};

// console.log('Nombre: ' + personaje.nombre); // Mario
// console.log(personaje);
console.log('Apellido: ' + personaje['apellido']); // Bros
console.log('Latitud: ', personaje.cords.lat);
console.log('Hermanos: ', personaje.hermanos.length);
console.log('Ultimo hermano: ', personaje.hermanos[personaje.hermanos.length - 1]);

const x = 'vivo';
console.log('Vivo: ', personaje[x]);
console.log('Ultima pelicula: ', personaje["ultima-pelicula"]);

// Mas detalles

delete personaje.edad;
console.log(personaje);

personaje.nacionalidad = 'Italiano';

const entriesPares = Object.entries(personaje);
console.log(entriesPares);

// Hacer estatico el objeto literal apartir de este punto
Object.freeze(personaje);

personaje.dinero = 1000000;
personaje.profesion = 'Personaje animado';
personaje.direccion.ciudad = 'Los Angeles'; // No se ve afectado por el freeze

console.log(personaje);

const propiedades = Object.getOwnPropertyNames(personaje);
const valores = Object.values(personaje);
console.log({ propiedades, valores });