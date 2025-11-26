
class Persona {

    static _conteo = 0;
    static get conteo() {
        return Persona._conteo + ' instancias';
    }

    static mensaje() {
        console.log('Hola, soy un metodo estatico');
    }

    nombre = '';
    codigo = '';
    frase = '';
    comida = '';

    constructor(nombre, codigo, frase) {
        this.nombre = nombre;
        this.codigo = codigo;
        this.frase = frase;
        Persona._conteo++;
    }

    set setComidaFavorita(comida) {
        this.comida = comida.toUpperCase();
    }

    get getComidaFavorita() {
        return `La comida favorita de ${this.nombre} es ${this.comida}`;
    }

    quienSoy() {
        console.log(`Soy ${this.nombre} y mi identidad es ${this.codigo}`);
    }

    miFrase() {
        console.log(`Mi frase es ${this.frase}`);
    }

}

class Heroe extends Persona {
    clan = 'Avengers';

    constructor(nombre, codigo, frase) {
        // Hace referencia a la clase de la que extiende
        super(nombre, codigo, frase);
    }

    quienSoy() {
        console.log(`Soy ${this.nombre} y pertenezco a ${this.clan}`);
        // Para llamar metodos de la clase padre se usa super seguido de
        // punto y el metodo que se desea
        super.quienSoy();
    }
}

const spiderman = new Heroe('Peter Parker', 'Spiderman', 'Soy tu amigable vecino');
//const spiderman = new Hero('Peter Parker', 'Spiderman', 'Tu amigable vecino', 'Pizza', 'Vengadores');
console.log(spiderman.quienSoy());