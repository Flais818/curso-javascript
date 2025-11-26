

class Persona {
    // Todas las clases por defecto tienen el 'use strict'
    // Propiedad estatica que aun asi se puede cambiar
    // Se acostumbra que las propiedades estaticos vaya despues de la definicion
    // de la clase
    static _conteo = 0;
    static get conteo() {
        return Persona._conteo + ' instancias';
    }
    // Al ser un metodo estatico no existe instancia de la misma
    // por lo tanto las propiedades estan vacias
    static mensaje() {
        console.log('Hola, soy un metodo estatico');
    }

    // Propiedades de la clase
    nombre = '';
    codigo = '';
    frase = '';
    comida = '';


    // Se ejecuta cada que se crea una instancia
    constructor(nombre, codigo, frase) {
        this.nombre = nombre;
        this.codigo = codigo;
        this.frase = frase;
        Persona._conteo++;
    }

    // Los set y get suelen ir antes de los metodos

    // Suelen solo recibir un argumento
    set setComidaFavorita(comida) {
        this.comida = comida.toUpperCase();
    }

    get getComidaFavorita() {
        return `La comida favorita de ${this.nombre} es ${this.comida}`;
    }

    // Se suelen definir los metodos despues del constructor
    quienSoy() {
        console.log(`Soy ${this.nombre} y mi identidad es ${this.codigo}`);
    }

    miFrase() {
        console.log(`Mi frase es ${this.frase}`);
    }

    // Las propiedades privadas van al final de la clase
}

// Inicializacion de la clase
const spiderman = new Persona('Peter Parker', 'Spiderman', 'Soy tu amigable vecino');
//const ironman = new Persona('Tony Stark', 'Ironman', 'Yo soy Ironman');
//console.log(ironman);

spiderman.quienSoy();
spiderman.miFrase();

// Lo marca como un metodo
spiderman.setComidaFavorita = 'Pizza';

console.log(spiderman);
console.log(`Conteo estatico`, Persona._conteo);
console.log(Persona.conteo)
Persona.mensaje();