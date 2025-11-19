
const regresaTrue = () => {
    console.log('Regresa true');
    return true;
}

const regresaFalse = () => {
    console.log('Regresa false');
    return false;
}

console.warn('NOT o negacion signo !');
console.log(true);
console.log(!true);

console.log(!regresaFalse());

// Se conoce como ampersan &&
console.warn('AND ambas condiciones deben ser iguales singo &&');
console.log(true && true);

// Evalua la primera parte antes de && y lo siguiente debe ser igual
console.log('==================');
console.log(regresaFalse() && regresaTrue()); // false
console.log('==================');
console.log(!regresaFalse() && regresaTrue()); // true

// Al menos una condicion debe ser true
// Aqui no importa el orden solo debe cumplirse que uno sea verdadero
// || Se conoce como pipe(tuberia) en ingles
console.warn('OR al menos una condicion debe ser true signo ||');
console.log(true || false);
console.log(false || false);
console.log(regresaTrue() || regresaFalse());

console.warn('Asignaciones');

const soyUndefined = undefined;
const soyNull = null;
const soyFalso = false;

// Evalua que cada parte tenga un valor, de ser cierto
// el ultimo valor es el que se asigna a la variable
const a1 = true && 'Hola mundo' && 150;
const a2 = 'Hola' && 'mundo' && soyFalso; //false
const a3 = soyFalso || 'Ya no soy falso';
const a4 = soyFalso || soyUndefined || soyNull ||
    'Ya no soy falso de nuevo' || true; // no llega al true porque
// se detiene cuando encuentra el primer valor diferente de 
// undefined, null o false

console.log({ a1, a2, a3, a4 });