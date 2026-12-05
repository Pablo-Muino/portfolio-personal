// Se obtienen los parámtros de la página actual en la que está el navegador
const parametros = new URLSearchParams(window.location.search);

// Se obtiene, de esos parámetros, el parámetro id creado para identificar cada proyecto
const idProyecto = parametros.get("id");

// Una vez se tiene el id del proyecto se busca en la lista de proyectos ese id, obteniendo así el objeto proyecto que se corresponde
const proyectoSeleccionado = proyectos.find(
    proyecto => proyecto.id === idProyecto
);

// Ya con el proyecto obtenido, si existe, se obtendrán cada uno de los contenedores de los parámetros que queremos rellenar dinámicamente con la información del proyecto seleccionado
if (proyectoSeleccionado) {
    document.getElementById("tituloProyecto").textContent = proyectoSeleccionado.titulo;
    document.getElementById("descripcion").textContent = proyectoSeleccionado.descripcion;
    document.getElementById("imagenProyecto").src = proyectoSeleccionado.imagenGrande;
    document.getElementById("imagenProyecto").alt = "Imagen completa del proyecto " + proyectoSeleccionado.titulo;
    document.getElementById("año").textContent = proyectoSeleccionado.año;
    document.getElementById("url").href = proyectoSeleccionado.url;
    document.getElementById("tecnologias").innerHTML = proyectoSeleccionado.tecnologias.map(tecnologia => `<li>${tecnologia}</li>`).join("");       // Se crea, dentro del contenedor tecnologias (es una lista), tantos elementos li como tecnologías haya en el array del objeto proyecto
    document.getElementById("descripcionCompleta").textContent = proyectoSeleccionado.descripcionCompleta;
    document.getElementById("utilidades").innerHTML = proyectoSeleccionado.utilidades.map(utilidad => `<li>${utilidad}</li>`).join("");     // Se crea, dentro del contenedor utilidades (es una lista), tantos elementos li como utilidades haya en el array del objeto proyecto
} else {        //En caso de no haber encontrado el objeto proyecto se mostrará en un título el siguiente mensaje
    document.querySelector(".proyecto").innerHTML = "<h1>Proyecto no encontrado</h1>"
}