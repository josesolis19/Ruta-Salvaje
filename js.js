emailjs.init("saNlRLF4kHySI1-9e");

// Escuchar el formulario
document.getElementById("form-reserva").addEventListener("submit", function(e) {
    e.preventDefault(); // Evita que recargue la página

    // Enviar formulario
    emailjs.sendForm("service_a11y3e3", "template_wswm9yo", this)
    .then(function() {
        alert("¡Tu reservación fue enviada con éxito!");
        document.getElementById("formReserva").reset();
    }, function(error) {
        alert("Hubo un error al enviar el formulario. Revisa la consola.");
        console.log("Error:", error);
    });
});