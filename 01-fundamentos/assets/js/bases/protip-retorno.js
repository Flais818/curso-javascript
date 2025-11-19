
// Cuando el nombre del valor es el mismo que la variable
// no hace falta colocarlo 2 veces
// function crearPersona(nombre, apellido) {
//     return { nombre, apellido };
// };

// Crear la funcion como funcion de flecha resumida
const crearPersona = (nombre, apellido) => ({ nombre, apellido });
// Cuando se regresa un objeto y no el cuerpo de la funcion va entre ()

// Como trabajar con los arguments en una funcion de flecha
// Los ... se llaman parametro rest y no puede venir nada despues
// Si se necesita un solo argumento debe ir separado
const imprimirArgumentos = (edad, ...args) => {
    //console.log({ edad, args });
    return args;
};

const [vivo, nombre, casado] = imprimirArgumentos(10, true, 'Fabio', false);
console.log({ vivo, nombre, casado });

//imprimirArgumentos(10, true, 'Fabio', false);

// let persona1 = crearPersona('Fabio', 'Trujillo');
// console.log(persona1);

// Esto es para renombrar el valor que se esta extrayendo
const { apellido: apellidoNuevo } = crearPersona('Fabio', 'Trujillo');
console.log({ apellidoNuevo });

const Tony = {
    nombre: 'Tony Stark',
    codeName: 'Ironman',
    vivo: false,
    edad: 40,
    trajes: ['Mark I', 'Mark V', 'Hulkbuster'],
};

// Desestructuracion de argumentos

// const imprimePropiedades = (personaje) => {
//     console.log(personaje.nombre);
//     console.log(personaje.codeName);
//     console.log(personaje.vivo);
//     console.log(personaje.edad);
//     console.log(personaje.trajes);
// };

// Protip
const imprimePropiedades = ({ nombre, codeName, vivo, edad = 45, trajes }) => {
    // Validacion
    //edad = edad || 0;

    console.log({ nombre });
    console.log({ codeName });
    console.log({ vivo });
    console.log({ edad });
    console.log({ trajes });
};

imprimePropiedades(Tony);