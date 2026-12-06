/**
 * Clase que guarda la lista de proyectos en por antigüedad, siendo siempre el primero el proyecto que se está trabajando actualmente
 */
const proyectos = [     // Se crea la constante proyectos donde se especifican y almacenan la información de los proyetos que se quieren crear
    new Proyecto (
        "portfolio",
        "Portfolio Personal",
        "Portfolio personal plasmado en una página web, realizado a mano, usando HTML, CSS y JavaScript.",
        ["HTML", "CSS", "JavaScript", "Git", "GitHub"],
        "img/logo_portfolio.png",
        ["img/img_Portfolio_1.png", "img/img_Portfolio_2.png", "img/img_Portfolio_3.png", "img/img_Portfolio_4.png", "img/img_Portfolio_5.png"],
        "Página web de caracter responsive adaptable tanto para ordenadores como pará dispositivos móviles o tablets la cual muestra los conocimientos adquiridos y proyectos personales creados a forma de plasmar mi trayectoria profesional.\n\nInlclue varias páginas entrelazadas entre ellas donde se puede encontrar los proyectos realizados y que actualmente se está desarollando, además de una breve representación de mi Curriculum Vitae.",
        "2026",
        "https://github.com/Pablo-Muino/portfolio-personal",
        [
            "Dar a ver mi perfil a las diferentes empresas que puedan estar interesadas",
            "Navegar sobre los diferentes proyectos creados durante mi trayectoria",
            "Visualizar un resumen de mi Curriculum Vitae, pudiendo descargar el original en cualquier momento",
            "Contactar conmigo vía e-mail o por otras plataformas como LinkedIn"
        ]
    ),
    
    new Proyecto(
        "procinema",
        "ProCinema",
        "Aplicación de escritorio realizada en C# como proyecto final del grado DAM.",
        ["C#", ".NET Framework", "Windows Forms", "SQL Server", "DataSet tipado", "Git", "GitHub"],
        "img/logo_Procinema.png",
        ["img/img_ProCinema_1.png", "img/img_ProCinema_2.png", "img/img_ProCinema_3.png", "img/img_ProCinema_4.png", "img/img_ProCinema_5.png"],
        "Aplicación de escritorio la cual simula la gestión e interacción de cine, tanto para los administradores como para los usuarios. Realizada en C# con Windows Forms utilizando datasets tipados vinculados a una base de datos construida en SQL Server Management Studio.\n\nCuenta con varias ventanas por las que nevegar, entre ellas: cartelera, reserva de asientos, canjeo de cupones, administración de los usuarios, administración de los permisos, etc.",
        "2024",
        "https://github.com/Pablo-Muino/TFG-DAM-ProCinema",
        [
            "Vista previa de la sala y reserva de asientos",
            "Canjeo de cupones y la opción de dejar reseñas si asi se desea",
            "Añadir o quitar peliculas de la cartelera, así como usuarios o cupones que ya no estén en vigor",
            "Suspender la opción de reservar un asiento en mal estado o uno que ya está ocupado"
        ]
    )
];