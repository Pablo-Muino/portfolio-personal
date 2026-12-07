//Se obtienen los botones vinculados al menú desplegable
const botones = document.querySelectorAll(".abrirMenu, .cerrarMenu");

//Se obtiene el elemento de navegación de la página
const nav = document.querySelector(".headerApartados .apartados");

//Para cada botón se le atribuye un listener
for (let i = 0; i < botones.length; i++) {
    botones[i].addEventListener("click", () => {
        nav.classList.toggle("menuDesplegado");     //Cuando el usuario haga click en el botón de abrir el nav tendrá la clase menuDesplegado y vicebersa con el botón de cerrar
    });
}