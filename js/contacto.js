// Manejo del formulario de contacto
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    let nombre = document.getElementById('nombre');
    let email = document.getElementById('email');
    let telefono = document.getElementById('telefono');
    let asunto = document.getElementById('asunto');
    let mensaje = document.getElementById('mensaje');

    // Validar campos requeridos
    if (!nombre.value || !email.value || !asunto.value || !mensaje.value) {
        alert('Por favor complete todos los campos requeridos');
        return;
    }

    // Crear mensaje para WhatsApp
    const mensajeWhatsApp = `
    Nombre: ${nombre.value}
    Email: ${email.value}
    Teléfono: ${telefono.value}
    Asunto: ${asunto.value}

    Mensaje: ${mensaje.value}

    Fecha: ${new Date().toLocaleString()}`.trim();

    // Mostrar mensaje de éxito
    document.getElementById('successMsg').style.display = 'block';

    // Limpiar formulario
    document.getElementById('contactForm').reset();

    // Ocultar mensaje después de 5 segundos
    setTimeout(() => {
        document.getElementById('successMsg').style.display = 'none';
    }, 5000);

    // Abrir WhatsApp con el mensaje después de 2 segundos
    setTimeout(() => {
        const whatsappUrl = `https://wa.me/51975047911?text=${encodeURIComponent(mensajeWhatsApp)}`;
        if (confirm('¿Deseas enviar también este mensaje por WhatsApp?')) {
            window.open(whatsappUrl, '_blank');
        }
    }, 2000);
});