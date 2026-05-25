// Esperar a que el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", () => {

    const botonExplorar = document.getElementById("btn-explorar");
    const seccionGaleria = document.getElementById("galeria");

    // Evento de interactividad
    botonExplorar.addEventListener("click", () => {
        // Mensaje interactivo temporal en la consola o alerta suave
        alert("¡Prepara tus maletas! Te estamos redirigiendo a nuestros mejores destinos.");

        // Desplazamiento suave (Scroll Smooth) hacia la sección de la galería
        seccionGaleria.scrollIntoView({ behavior: "smooth" });
    });
});