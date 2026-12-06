/**
 * Clase Proyecto que define un div en el que se incluirá la información de un proyecto
 */
class Proyecto {
    
    /**
     * Constructor de la clase
     * @param {*} id - Identificador único del proyecto
     * @param {*} titulo - Título del proyecto
     * @param {*} descripcion - Descripción corta del proyecto
     * @param {*} tecnologias - Tencologías usadas en el dedsarrollo del proyecto
     * @param {*} imagenPequeña - Imagen asociada al proyecto (imagen que se verá en la tarjeta)
     * @param {*} imagenesGrandes - Imagenes asociadas al proyecto (imagenes más detalladas para la página Proyectos Individuales)
     * @param {*} descripcionCompleta - Descripción completa del proyecto
     * @param {*} año - Año de creación del proyecto
     * @param {*} url - Url al repositorio en GitHub del proyecto
     * @param {*} utilidades - Utilidades varias del proyecto
     */
    constructor(id, titulo, descripcion, tecnologias, imagenPequeña, imagenesGrandes, descripcionCompleta, año, url, utilidades) {
        this.id = id;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.tecnologias = tecnologias
        this.imagenPequeña = imagenPequeña;
        this.imagenesGrandes = imagenesGrandes;
        this.descripcionCompleta = descripcionCompleta;
        this.año = año;
        this.url = url;
        this.utilidades = utilidades;
    }

    /**
     * Función que genera el div proyecto a partir de los datos recopilados en el constructor
     * @returns - Elemento HTML "proyecto" con su título, descripción, tecnologías usadas y una imagen de muestra
     */
    generarProyecto() {
        return `
            <article class="proyecto">
                <div class="textos">
                    <h3>${this.titulo}</h3>
                    <p>${this.descripcion}</p>
                    <p class="textoTecnologias">${this.tecnologias.join(" · ")}</p>
                    <a href="proyectos_individuales.html?id=${this.id}">Ver más sobre el proyecto -></a>
                </div>
                <img src="${this.imagenPequeña}" alt="Imagen del proyecto ${this.titulo}">
            </article>
        `;
    }
}