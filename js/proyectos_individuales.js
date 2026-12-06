// Se obtienen los parámtros de la página actual en la que está el navegador
const parametros = new URLSearchParams(window.location.search);

// Se obtiene, de esos parámetros, el parámetro id creado para identificar cada proyecto
const idProyecto = parametros.get("id");

// Una vez se tiene el id del proyecto se busca en la lista de proyectos ese id, obteniendo así el objeto proyecto que se corresponde
const proyectoSeleccionado = proyectos.find(
    proyecto => proyecto.id === idProyecto
);

//Se obtienen los botones del carrusel de imágenes así como la propia imagen actual
const botonIzquierda = document.querySelector(".botonIzquierda");
const botonDerecha = document.querySelector(".botonDerecha");
const imagenProyecto = document.getElementById("imagenProyecto");

//Se crea una variable que controlará el indice del carrusel, indicando que imágen está mostrada actualmente
var indiceImagenes = 0;

/**
 * Función que actualiza la imagen y el texto alternativo en el carrusel
 */
function actualizarImagen() {
    imagenProyecto.src = proyectoSeleccionado.imagenesGrandes[indiceImagenes];      //Se selecciona la imagen de la lista según el índice
    imagenProyecto.alt = "Imagen completa del proyecto " + proyectoSeleccionado.titulo;
}

// Ya con el proyecto obtenido, si existe, se obtendrán cada uno de los contenedores de los parámetros que queremos rellenar dinámicamente con la información del proyecto seleccionado
if (proyectoSeleccionado) {
    document.getElementById("tituloProyecto").textContent = proyectoSeleccionado.titulo;
    document.getElementById("descripcion").textContent = proyectoSeleccionado.descripcion;
    actualizarImagen();     //Se actualiza la imagen mostrada en el carrusel, la primera vez que se entra en la página se mostrará la primera
    document.getElementById("año").textContent = proyectoSeleccionado.año;
    document.getElementById("url").href = proyectoSeleccionado.url;
    document.getElementById("tecnologias").innerHTML = proyectoSeleccionado.tecnologias.map(tecnologia => `<li>${tecnologia}</li>`).join("");       // Se crea, dentro del contenedor tecnologias (es una lista), tantos elementos li como tecnologías haya en el array del objeto proyecto
    document.getElementById("descripcionCompleta").textContent = proyectoSeleccionado.descripcionCompleta;
    document.getElementById("utilidades").innerHTML = proyectoSeleccionado.utilidades.map(utilidad => `<li>${utilidad}</li>`).join("");     // Se crea, dentro del contenedor utilidades (es una lista), tantos elementos li como utilidades haya en el array del objeto proyecto
} else {        //En caso de no haber encontrado el objeto proyecto se mostrará en un título el siguiente mensaje
    document.querySelector(".proyecto").innerHTML = "<h1>Proyecto no encontrado</h1>"
}

/**
 * Evento del botónIzquierda que se disparará haciendo click en él, seleccionando la imagen anterior en el carrusel
 */
botonIzquierda.addEventListener("click", () => {
    indiceImagenes--;       //Se disminuye el índice al anterior

    if (indiceImagenes < 0) {       //Si el indice es menor a 0 significa que se ha llegado al principio del carrusel
        indiceImagenes = proyectoSeleccionado.imagenesGrandes.length - 1;       //El índice pasará a ser la última posición del carrusel
    }

    actualizarImagen();     //Se actualiza la imagen mostrada en la página
});

/**
 * Evento del botónDerecha que se disparará haciendo click en él, seleccionando la imagen posterior en el carrusel
 */
botonDerecha.addEventListener("click", () => {
    indiceImagenes++;       //Se aumenta el índice al siguiente

    if (indiceImagenes >= proyectoSeleccionado.imagenesGrandes.length) {        //Si el índice es mayor o igual al tamaño de la lista de imágenes significa que se ha llegado al final del carrusel
        indiceImagenes = 0;     //El índice pasará a ser la primera posición del carrusel
    }

    actualizarImagen();     //Se actualiza la imagen mostrada en la página
});