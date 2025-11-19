
const heroes = ['Batman', 'SuperMan', 'Mujer maravilla', 'Aquaman'];

console.log('CICLO FOR');

// Sintaxis basica
for (let i = 0; i < heroes.length; i++) {
    console.log(heroes[i]);
}

console.log('CICLO FOR IN');

// Sintaxis de ciclo for in
for (let i in heroes) {
    console.log(heroes[i]);
}

console.log('CICLO FOR OF');

// Sintaxis de ciclo for of
// Se acostumbra a no usar una letra sino el singular del nombre
// del arreglo, basicamente extrae el valor del arreglo
for (let heroe of heroes) {
    console.log(heroe);
}