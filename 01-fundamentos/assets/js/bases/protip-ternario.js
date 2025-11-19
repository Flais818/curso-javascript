
// Los parentesis de la condicion son opcionales, pero es buena 
// practica dejarlos
const elMayor = (a, b) => (a > b) ? a : b;

// Cuando es un booleano no se suele poner parentesis
const tieneMembresia = (miembro) => miembro ? '2 Dolares' : '10 Dolares';

console.log(elMayor(20, 15));
console.log(tieneMembresia(true));

const amigo = false;
const amigosArr = [
    'Peter',
    'Tony',
    'Dr. Strange',
    // Los operadores ternarios necesitan ambos valores
    amigo ? 'Thor' : 'Loki',
    // Funcion anonima autoinvocada
    (() => 'Nick Fury')(),
    elMayor(10, 15)
];

console.log(amigosArr);

const nota = 65;

const grado = nota >= 95 ? 'A+' :
    nota >= 90 ? 'A' :
        nota >= 85 ? 'B+' :
            nota >= 80 ? 'B' :
                nota >= 75 ? 'C+' :
                    nota >= 70 ? 'C' : 'F'

console.log({ nota, grado });

