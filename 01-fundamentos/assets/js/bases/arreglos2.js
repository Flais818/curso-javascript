
// Propiedades y métodos/funciones
let juegos = ['Zelda', 'Mario Bros', 'Metroid', 'Halo'];

// Color morado son metodos y necesitan ()
// Color azul son propiedades y no necesitan ()
console.log('Cantidad de juegos: ', juegos.length); // Propiedad length

let primero = juegos[0];
let ultimo = juegos[juegos.length - 1];
console.log('Ultimo juego: ' + ultimo);

// Recorrer un arreglo
juegos.forEach((elemento, indice, arr) => {
    console.log({ elemento, indice, arr });
});

let insercionFinal = juegos.push('Call of Duty'); // Agrega un elemento al final
console.log(insercionFinal, juegos);

let insercionPrincipio = juegos.unshift('FIFA 2024'); // Agrega un elemento al inicio
console.log(insercionPrincipio, juegos);

let juegoBorrado = juegos.pop(); // Elimina el último elemento
console.log('Juego borrado: ', juegoBorrado, juegos);

let juegoBorradoInicio = juegos.shift(); // Elimina el primer elemento
console.log('Juego borrado al inicio: ', juegoBorradoInicio, juegos);

console.log('Juegos en el array : ', juegos);

// Comenzo en la posicion 1 y elimina 1 elemento incluyendo esa posicion
// En este caso pos 1 Mario Bros y elimina 1 incluyendolo = Mario Bros
let juegoBorradoIndice = juegos.splice(1, 1); // Elimina un elemento por su índice
console.log('Juego borrado por índice: ', juegoBorradoIndice, juegos);

// Conocer el indice de un elemento
let indiceHalo = juegos.indexOf('Halo');
console.log('Indice de Halo: ', indiceHalo);


// console.log('Juegos: ', juegos);
// console.log('Ordenar juegos: ', juegos.sort()); // Método sort()
