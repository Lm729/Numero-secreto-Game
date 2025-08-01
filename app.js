//Variables Globales

let numeroSecreto = 0;
let contador = 0;
let listaDeNumeroSorteados = [];
let numeroMaximo = 100;
let maximoDeIntentos = 6;

//Función generica con Parametros para modificar elementos y textos

function asignarTextoElemento (elemento, texto) {
    let elementoHTML = document.querySelector (elemento);
    elementoHTML.innerHTML = texto;
    return;
}

//Función de Verificación de intentos sin parametros pero con eventos y condiciones en el Bloque {}

function verificarIntento () {
    let numeroUsuario = parseInt (document.getElementById ('valorUsuario').value);
    console.log (contador);

    if (contador == maximoDeIntentos) {
        asignarTextoElemento (`p` , `Alcansaste la cantidad máxima de ${maximoDeIntentos} intentos.`);
        document.getElementById (`reiniciar`).removeAttribute (`disabled`);
        document.getElementById (`intentar`).setAttribute (`disabled` , true);
        return;
    }
    
    if (numeroSecreto === numeroUsuario) {
        asignarTextoElemento (`p` , `¡Acertaste el número en ${contador} ${(contador === 1) ? `vez!` : `veces!`}`);
        document.getElementById ('reiniciar').removeAttribute ('disabled');
         document.getElementById ('intentar').setAttribute ('disabled' , true);
    }

    else  {
        asignarTextoElemento (`p` , `No acertaste`)
        if (numeroUsuario > numeroSecreto) {
            asignarTextoElemento (`p` , `El número es menor`)
        }

        else {
            asignarTextoElemento (`p` , `El número es mayor`)
        }
        contador ++;
        limpiarCaja ();
    }
    
}

//Función que borra el dato de la caja donde operamos

function limpiarCaja () {
    document.querySelector ('#valorUsuario').value = "";
}

//Fución del juego, generar el numero que no sabemos

function generarNumeroSecreto () {
    let numeroGenerado = Math.floor (Math.random () * numeroMaximo + 1);

         //Condicion de salida si ya estan todos los numeros

    if (listaDeNumeroSorteados == numeroMaximo) {
        asignarTextoElemento (`p` , `Se asignaron todos los Números posibles.`);
        }

        else {
                //Si el Numero esta en la lista
            if (listaDeNumeroSorteados.includes (numeroGenerado)) {
                //Uso de Recurcividad
                return generarNumeroSecreto ();
            }

            else {
                listaDeNumeroSorteados.push (numeroGenerado);
                return numeroGenerado;
            }
    
        }
}


//Condiciones del Reinicio del Juego

function condicionesIniciales () {

    //Se añaden y vinculan datos

    numeroSecreto = generarNumeroSecreto();
    contador = 1;

    //Llamada a la función para asignar los cambios a los parametros

    asignarTextoElemento ('h1' , 'Juego del Número Secreto');
    asignarTextoElemento (`p` , `Indica un número del 1 al ${numeroMaximo}. Tienes 6 intentos y recuerda que los números no se repiten.`);
}

//Función de Reinicio del Juego sin parametros

function reinicioJuego () {

    //Llamada a funciones

    limpiarCaja ();
    condicionesIniciales ();

    //Acceso al DOM para los Eventos y condiciones

    document.getElementById ('reiniciar').setAttribute ('disabled' , true);
    document.getElementById (`intentar`).removeAttribute (`disabled`);
}

//Llamada a la Funcion sin parametros

condicionesIniciales ();