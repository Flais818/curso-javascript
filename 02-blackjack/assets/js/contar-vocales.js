
let palabra = 'Ozzy el vampiro';
let vocales = ['a', 'e', 'i', 'o', 'u'];
let vocalesContadas = 0;

let palabraMinusculas = palabra.toLowerCase();

const contarVocales = (palabraMinusculas) => {
    for (let letra of palabraMinusculas) {
        if (vocales.includes(letra)) {
            vocalesContadas++;
        }
    }
    console.log({ vocalesContadas });
    //return vocalesContadas;
}

contarVocales(palabraMinusculas);