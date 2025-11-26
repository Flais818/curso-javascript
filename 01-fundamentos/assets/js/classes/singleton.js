
// Es para crear una unica instancia de una clase
class Singleton {
    // Para reconocer que un singleton
    static instancia;
    nombre = '';

    constructor(nombre = '') {

        // const a = undefined;
        // console.log(a); //undefined
        // console.log(!a); //true
        // console.log(!!a); //false

        if (!!Singleton.instancia) {
            return Singleton.instancia;
        }

        Singleton.instancia = this;
        this.nombre = nombre;

        //return this;

    }

}

const instancia1 = new Singleton('Ironman');
const instancia2 = new Singleton('Spiderman');

console.log(`Nombre de la instancia 1 es: ${instancia1.nombre}`);
console.log(`Nombre de la instancia 2 es: ${instancia2.nombre}`);