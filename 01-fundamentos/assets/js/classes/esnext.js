
class Rectangulo {

    // Es lo más parecido a una propiedad privada
    #area = 0;

    constructor(base = 0, altura = 0) {
        this.base = base;
        this.altura = altura;

        this.#area = base * altura;
    }
}

const rectangulo = new Rectangulo(10, 15);
//rectangulo.#area = 10;
console.log(rectangulo);