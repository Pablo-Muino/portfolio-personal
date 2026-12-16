//Se recoge el interruptor encargado de cambiar el tema de la página de claro a oscuro o vicebersa
const interruptor = document.querySelector(".interruptor");

//Se recogen los elementos que cambiarán de color al cambiar a modo oscuro
const body = document.querySelector("body");
const titulos_principales = document.querySelectorAll("h1");
const textos_ul = document.querySelectorAll("p, ul");
const enlaces = document.querySelectorAll("a");
const titulos = document.querySelectorAll(".titulo");
const imagenes = document.querySelectorAll("img");
const footer = document.querySelector("footer");
const tecnologias = document.querySelector(".tecnologias");

//Al hacer click sobre el interruptor los elementos cambiarán de color según tengan o no la clase modoOscuro
interruptor.addEventListener("click", () => {
    interruptor.classList.toggle("modoOscuro");
    body.classList.toggle("modoOscuro");
    titulos_principales.forEach(titulo_principal => {titulo_principal.classList.toggle("modoOscuro")});
    textos_ul.forEach(p_ul => {p_ul.classList.toggle("modoOscuro")});
    enlaces.forEach(enlace => {enlace.classList.toggle("modoOscuro")});
    titulos.forEach(titulo => {titulo.classList.toggle("modoOscuro")});
    imagenes.forEach(imagen => {imagen.classList.toggle("modoOscuro")});
    footer.classList.toggle("modoOscuro");
    tecnologias.classList.toggle("modoOscuro");

    const proyectos = document.querySelectorAll(".proyecto");       //Al ser un elemento dinámico, se recogerá una vez se ha dado click en el interruptor, de caso contrario no existirían
    proyectos.forEach(proyecto => {proyecto.classList.toggle("modoOscuro")});
});