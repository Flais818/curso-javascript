/*
* 2C - Treboles
* 2D - Diamantes
* 2H - Corazones
* 2S - Espadas
*/

(() => {
    'use strict'


    let deck = [];
    const tipos = ['C', 'D', 'H', 'S'];
    const letras = ['A', 'J', 'Q', 'K'];

    let puntosJugador = 0;
    let puntosCrupier = 0;
    let partidasGanadasGlobal = 0;
    let partidasEmpatadasGlobal = 0;
    let partidasPerdidasGlobal = 0;

    // Referencias HTML
    const btnPedir = document.querySelector('#btnPedir');
    const btnHold = document.querySelector('#btnHold');
    const btnNuevo = document.querySelector('#btnNuevo');
    const cartasJugador = document.querySelector('#jugador-cartas');
    const cartasCrupier = document.querySelector('#crupier-cartas');
    const puntosHTML = document.querySelectorAll('small');

    const crearDeck = () => {

        for (let i = 2; i <= 10; i++) {
            for (let tipo of tipos) {
                deck.push(i + tipo);
            }
        }

        for (let tipo of tipos) {
            for (let letra of letras) {
                deck.push(letra + tipo);
            }
        }

        deck = _.shuffle(deck);
        //console.log(deck);
        return deck;
    }

    crearDeck();

    const pedirCarta = () => {

        if (deck.length === 0) {
            throw 'No hay cartas en el deck';
        }

        const carta = deck.pop();

        return carta;
    }

    const valorCarta = (carta) => {

        const valor = carta.substring(0, carta.length - 1);

        return (isNaN(valor)) ?
            (valor === 'A') ? 11 : 10
            : valor * 1;
        //let puntos = 0;

        // if (isNaN(valor)) {
        //     puntos = (valor === 'A') ? 11 : 10;
        // } else {
        //     puntos = valor * 1;
        // }
    }

    // Turno Crupier
    const turnoCrupier = (puntosMinimos) => {
        setTimeout(() => {
            do {
                const carta = pedirCarta();
                puntosCrupier = puntosCrupier + valorCarta(carta);
                puntosHTML[4].innerText = puntosCrupier;

                const imgCarta = document.createElement('img');
                imgCarta.src = `assets/cartas/${carta}.png`;
                imgCarta.classList.add('carta');
                cartasCrupier.append(imgCarta);

                if ((puntosMinimos > 21) && puntosCrupier >= 18) {
                    break;
                }

                // condicion while anterior: (puntosCrupier < puntosMinimos) && puntosMinimos <= 21
            } while (puntosCrupier < 18 && puntosCrupier <= 21);
        }, 250);

        setTimeout(() => {
            if (puntosCrupier === puntosMinimos) {
                alert('EMPATE');
                partidasEmpatadasGlobal += 1;
                puntosHTML[2].innerText = partidasEmpatadasGlobal;
            } else if ((puntosMinimos > 21) && puntosCrupier >= 18) {
                alert('CASA GANA');
                partidasPerdidasGlobal += 1;
                puntosHTML[3].innerText = partidasPerdidasGlobal;
            } else if (puntosCrupier > 21) {
                alert('GANASTE');
                partidasGanadasGlobal += 1;
                puntosHTML[1].innerText = partidasGanadasGlobal;
            } else if ((puntosCrupier > puntosMinimos) && puntosCrupier <= 21) {
                alert('CRUPIER GANA');
                partidasPerdidasGlobal += 1;
                puntosHTML[3].innerText = partidasPerdidasGlobal;
            } else if ((puntosMinimos <= 21) && puntosCrupier < puntosMinimos) {
                alert('GANASTE');
                partidasGanadasGlobal += 1;
                puntosHTML[1].innerText = partidasGanadasGlobal;
            }
        }, 650);

    }

    // Eventos
    // Esto es un callback () => {}
    btnPedir.addEventListener('click', () => {
        const carta = pedirCarta();
        puntosJugador = puntosJugador + valorCarta(carta);
        puntosHTML[0].innerText = puntosJugador;

        const imgCarta = document.createElement('img');
        imgCarta.src = `assets/cartas/${carta}.png`;
        imgCarta.classList.add('carta');
        cartasJugador.append(imgCarta);

        if (puntosJugador > 21) {
            btnPedir.disabled = true;
            btnHold.disabled = true;
            turnoCrupier(puntosJugador);
        } else if (puntosJugador === 21) {
            btnPedir.disabled = true;
            btnHold.disabled = true;
            turnoCrupier(puntosJugador);
        }
    });

    btnHold.addEventListener('click', () => {
        btnPedir.disabled = true;
        btnHold.disabled = true;
        setTimeout(() => {
            turnoCrupier(puntosJugador);
        }, 70)
    });

    btnNuevo.addEventListener('click', () => {
        deck.length = 0;
        crearDeck();
        puntosCrupier = 0;
        puntosJugador = 0;
        puntosHTML[0].innerText = 0;
        puntosHTML[4].innerText = 0;
        cartasCrupier.innerHTML = '';
        cartasJugador.innerHTML = '';
        btnPedir.disabled = false;
        btnHold.disabled = false;

    });

})();
