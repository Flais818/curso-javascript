
// Funcion tradicional
function saludar(nombre) {
    console.log(arguments)
    console.log('Hola ' + nombre);
    return 1;

    console.log('Esto no se va a ejecutar'); // Esto no se ejecuta
};

// Es una manera de crer una funcion anonima y 
// asegurarse que no se reasigne un valor
const saludar2 = function (nombre) {
    console.log('Hola ' + nombre);
};

// Funcion de flecha
const saludarFlecha = () => {
    console.log('Hola flecha');
};

// Funcion de flecha con parametro
const saludarFlecha2 = (nombre) => {
    console.log('Hola ' + nombre);
};


// Sino se coloca explicitamente el return regresa undefined
const retornoSaludar = saludar('Fabio', 40, true, 'Colombia');
console.log({ retornoSaludar });

const retornoSaludarFlecha = saludarFlecha();
console.log({ retornoSaludarFlecha });

saludarFlecha2('Fabio flecha con parametro');
saludar2('Fabio 2');

function sumar(a, b) {
    return a + b;
};

// const sumarFlecha = (a, b) => {
//     return a + b;
// }
// Resumen de funcion flecha cuando solo hay un return
const sumarFlecha = (a, b) => a + b;

function getAleatorio() {
    return Math.random();
};

// Resumen de funcion flecha
const getAleatorioFlechaResumida = () => Math.random();

console.log('Llama de suma: ' + sumar(1, 2));
console.log('Llama de suma flecha: ' + sumarFlecha(3, 4));
console.log('Numero aleatorio: ' + getAleatorio());
console.log('Numero aleatorio flecha resumida: ' + getAleatorioFlechaResumida());