
let a = 10;
let b = a;
a = 30;

console.log({ a, b });

let juan = { nombre: 'Juan' };
// ... operador spread y rompe la referencia entre objetos
let ana = { ...juan };
ana.nombre = 'Ana';

console.log({ juan, ana });

// Si se colocan en el parametro de entrada de una funcion
// se le conoce como parametro ... rest 
// Si el parametro se convierte en objeto {} se puede usar
// el operador spread para romper la referencia
const cambiaNombre = ({ ...persona }) => {
    persona.nombre = 'Tony';
    return persona;
};

let peter = { nombre: 'Peter' };
let tony = cambiaNombre(peter);

console.log({ peter, tony });

// Arreglos
const frutas = ['Manzana', 'Pera', 'Piña'];

// Se coloca entre [] porque es un nuevo arreglo
// y se usa spread ... para romper la relacion
// Por lo general el spread tarda un poco menos que slice

//const otrasFrutas = [...frutas];

// Otra manera es con slice() que corta el arreglo y lo regresa
// con lo que se indique o con todo si no si indica nada
// rompiendo asi la relacion
const otrasFrutas = frutas.slice();

otrasFrutas.push('Mango');

console.table({ frutas, otrasFrutas });