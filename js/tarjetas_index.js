// Se obtiene el contenedor de las tarjetas
const contenedorProyectos = document.querySelector("#proyectos");

// Se recorren los proyectos y se generan sus tarjetas
proyectos.forEach(proyecto => {
    contenedorProyectos.insertAdjacentHTML(
        "beforeend",
        proyecto.generarProyecto()
    );
});