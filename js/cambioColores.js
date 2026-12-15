//Se recoge el elemento interruptor
const interruptor = document.querySelector(".interruptor");

//Al hacer click sobre el interruptor los elementos cambiarán de color según tengan o no la clase modoOscuro
interruptor.addEventListener("click", () => {
    interruptor.classList.toggle("modoOscuro");
});