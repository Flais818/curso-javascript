// Sobre carga de constructores

class Persona {

    // Metodo estatico que crea una instancia a traves de desestructurar
    // un objeto
    static porObjeto({ nombre, apellido, pais }) {
        return new Persona(nombre, apellido, pais);
    }

    constructor(nombre, apellido, pais) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.pais = pais;
    }

    getInfo() {
        console.log(`Nombre: ${this.nombre}, Apellido: ${this.apellido}, Pais: ${this.pais}`);
    }
}

const persona2 = {
    nombre: 'Ale',
    apellido: 'Flores',
    pais: 'Costa Rica',
}

const persona1 = new Persona('Fabio', 'Trujillo', 'Escocia');
const per2 = Persona.porObjeto(persona2);

persona1.getInfo();
per2.getInfo();
