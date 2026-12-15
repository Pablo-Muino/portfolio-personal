//Se recoge el span del elemento de descarga del CV
const CV = document.querySelector(".CV a span");

//Se crea una mediaQuery para cuando la pantalla tenga menos de 1000px de ancho
const mediaQuery = window.matchMedia("(max-width: 1000px)");

/**
 * Función que comprueba el ancho de la pantalla
 */
function comprobarPantalla() {
    if (mediaQuery.matches) {       /*Si el ancho entra dentro del mediaQuery se acortará el texto del span*/
        CV.textContent = "CV"
    } else {        /*En caso contrario se dejará como estaba*/
        CV.textContent = "Descargar CV"
    }
}

//Se comprobrueba una vez al cargar la página
comprobarPantalla();

//Se vuelve a comprobar cada vez que cambie el tamaño de pantalla
mediaQuery.addEventListener("change", comprobarPantalla);