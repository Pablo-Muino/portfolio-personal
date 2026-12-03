// Se obtienen los contenedores de las tarjetas
const contenedorProyectoActual = document.querySelector("#proyectoActual");
const contenedorProyectos = document.querySelector("#proyectos");

// Se separa el primero proyecto de la lista, ya que siempre será el proyecto que se estará trabajando actualmente
const proyectoActual = proyectos[0];

// Se genera la tarjeta del proyecto actual
contenedorProyectoActual.insertAdjacentHTML(
    "afterbegin",
    proyectoActual.generarProyecto()
);

// Se recorren los demás proyectos y se generan sus tarjetas (obviando el primer elemento de la lista [proyecto actual])
proyectos.slice(1).forEach(proyecto => {
    contenedorProyectos.insertAdjacentHTML(
        "afterbegin",
        proyecto.generarProyecto()
    );
});