//Se recoge el interruptor encargado de cambiar el tema de la página de claro a oscuro o vicebersa
const interruptor = document.querySelector(".interruptor");

//Se recoge el estado del modo oscuro almacenado en el navegador
var modoOscuro = localStorage.getItem("modoOscuro") === "true";

//Se recogen los elementos que cambiarán de color al cambiar a modo oscuro
const body = document.querySelector("body");
const titulos_principales = document.querySelectorAll("h1");
const textos_ul = document.querySelectorAll("p, ul");
const enlaces = document.querySelectorAll("a");
const titulos = document.querySelectorAll(".titulo");
const imagenes = document.querySelectorAll("img");
const footer = document.querySelector("footer");
const tecnologias = document.querySelector(".tecnologias");
const botones_carrusel = document.querySelectorAll(".imagenes button");
const informacion_proyecto = document.querySelector(".informacion");
const detalles_proyecto = document.querySelector(".detallesVolver .detalles");
const info_sobreMi = document.querySelector(".informacion_sobreMi");
const habilidades_tecnicas = document.querySelector(".habilidadesTecnicas");
const info_contacto = document.querySelector(".informacion_contacto");

//Al cargar la página se comprueba si el modo oscuro estaba activado y, si lo está, se debe aplicar a todos los elementos desde un principio
if (modoOscuro) {
    interruptor.classList.add("modoOscuro");
    body.classList.add("modoOscuro");
    titulos_principales.forEach(titulo => titulo.classList.add("modoOscuro"));
    textos_ul.forEach(elemento => elemento.classList.add("modoOscuro"));
    enlaces.forEach(enlace => enlace.classList.add("modoOscuro"));
    titulos.forEach(titulo => titulo.classList.add("modoOscuro"));
    imagenes.forEach(imagen => imagen.classList.add("modoOscuro"));
    footer.classList.add("modoOscuro");

    /*
        Elemento que al ser especificos de una página, no funcionarán para las otras, por lo que habría que saltarselos
    */
    if (tecnologias) {
        tecnologias.classList.add("modoOscuro");
    }

    if (botones_carrusel) {
        botones_carrusel.forEach(boton_carrusel => boton_carrusel.classList.add("modoOscuro"));
    }

    if (informacion_proyecto) {
        informacion_proyecto.classList.add("modoOscuro");
    }

    if (detalles_proyecto) {
        detalles_proyecto.classList.add("modoOscuro");
    }

    if (info_sobreMi) {
        info_sobreMi.classList.add("modoOscuro")
    }

    if (habilidades_tecnicas) {
        habilidades_tecnicas.classList.add("modoOscuro");
    }

    if (info_contacto) {
        info_contacto.classList.add("modoOscuro")
    }
}

//Al hacer click sobre el interruptor los elementos cambiarán de color según tengan o no la clase modoOscuro
interruptor.addEventListener("click", () => {
    modoOscuro = !modoOscuro;       //Se invierte el estado de la variable modoOscuro

    localStorage.setItem("modoOscuro", modoOscuro);     //Se guarda el estado del modo oscuro en el navegador

    interruptor.classList.toggle("modoOscuro");
    body.classList.toggle("modoOscuro");
    titulos_principales.forEach(titulo_principal => titulo_principal.classList.toggle("modoOscuro"));
    textos_ul.forEach(p_ul => p_ul.classList.toggle("modoOscuro"));
    enlaces.forEach(enlace => enlace.classList.toggle("modoOscuro"));
    titulos.forEach(titulo => titulo.classList.toggle("modoOscuro"));
    imagenes.forEach(imagen => imagen.classList.toggle("modoOscuro"));
    footer.classList.toggle("modoOscuro");
    
    if (tecnologias) {
        tecnologias.classList.toggle("modoOscuro");
    };

    if (botones_carrusel) {
        botones_carrusel.forEach(boton_carrusel => boton_carrusel.classList.toggle("modoOscuro"));
    }

    if (informacion_proyecto) {
        informacion_proyecto.classList.toggle("modoOscuro");
    }

    if (detalles_proyecto) {
        detalles_proyecto.classList.toggle("modoOscuro");
    }

    if (info_sobreMi) {
        info_sobreMi.classList.toggle("modoOscuro")
    }

    if (habilidades_tecnicas) {
        habilidades_tecnicas.classList.toggle("modoOscuro");
    }

    if (info_contacto) {
        info_contacto.classList.toggle("modoOscuro")
    }

    const proyectos = document.querySelectorAll(".proyecto");       //Al ser un elemento dinámico, se recogerán otra vez una vez se ha dado click en el interruptor, de caso contrario a lo mejor no existirían
    proyectos.forEach(proyecto => {proyecto.classList.toggle("modoOscuro")});
});