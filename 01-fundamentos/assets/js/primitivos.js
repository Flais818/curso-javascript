
let nombre = 'Peter Parker';
console.log(typeof nombre + ': ', nombre);
// typeof es un operador interno de JavaScript

let esMarvel = true;
console.log(typeof esMarvel + ': ', esMarvel);

let edad = 33;
console.log(typeof edad + ': ', edad);

let superPoder;
console.log(typeof superPoder + ': ', superPoder); // undefined

let soyNull = null;
console.log(typeof soyNull);

// Symbol permite crear identificadores únicos e inmutables
let symbol1 = Symbol('a');
let symbol2 = Symbol('a');
console.log(typeof symbol1);
console.log('symbol1 === symbol2: ', symbol1 === symbol2);