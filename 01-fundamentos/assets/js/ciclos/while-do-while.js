

const carros = ['Ford', 'Mazda', 'Honda', 'Toyota'];

let i = 0;

console.log('CICLO WHILE');
// La condicion debe ser verdadera
while (i < carros.length) {
    console.log(carros[i]);
    i++;
}

// Un ciclo Do-While siempre se ejecuta al menos la primera vez
console.log('CICLO DO-WHILE');
let j = 0;
do {
    console.log(carros[j]);
    j++;
} while (carros[j]);