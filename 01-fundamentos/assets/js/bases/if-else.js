
let a = 5;

if (a >= 10) {
    console.log('A es mayor o igual a 10');
} else {
    console.log('A es menor a 10');
}

//console.log('Fin de programa');

const hoy = new Date();
let dia = hoy.getDay();
console.log({ dia });

if (dia === 0) {
    console.log('Domingo');
} else if (dia === 1) {
    console.log('Lunes');
} else if (dia === 2) {
    console.log('Martes');
} else if (dia === 3) {
    console.log('Miercoles');
} else if (dia === 4) {
    console.log('Jueves');
} else if (dia === 5) {
    console.log('Viernes');
} else if (dia === 6) {
    console.log('Sabado');
}

// Sin usar If Else o Switch, unicamente objetos o arreglos
dia = 3;

// Con objeto
const diaLetrras = {
    0: 'domingo',
    1: 'lunes',
    2: 'martes',
    3: 'miercoles',
    4: 'jueves',
    5: 'viernes',
    6: 'sabado',
};

// Con arreglos
const diaLetrras2 = [
    'domingo',
    'lunes',
    'martes',
    'miercoles',
    'jueves',
    'viernes',
    'sabado',
];

// || operador OR
console.log(diaLetrras[dia] || 'Dia no valido');
console.log(diaLetrras2[dia] || 'Dia no valido');