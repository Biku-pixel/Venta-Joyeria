// ========================================
// VARIABLES GLOBALES
// ========================================

let productoActual = {};
let pedidoCounter = 1000;

// Configuración de YAPE
const NUMERO_YAPE = '975047990'; // TU NÚMERO DE YAPE (sin +51)
const NUMERO_WHATSAPP = '51975047990'; // Para WhatsApp (con +51)

// ========================================
// ABRIR MODAL CON PRODUCTO
// ========================================

function abrirModal(nombre, precio) {
    productoActual = { nombre, precio };

    // Actualizar resumen del pedido
    document.getElementById('modalProductName').textContent = nombre;
    document.getElementById('nomProducto').textContent = nombre;
    document.getElementById('precio').textContent = 'S/ ' + precio.toLocaleString();
    document.getElementById('totalPrice').textContent = 'S/ ' + precio.toLocaleString();
    document.getElementById('montoExacto').textContent = 'S/ ' + precio.toLocaleString();

    // Crear mensaje para WhatsApp (envío de comprobante)
    const mensajeComprobante = `Hola! Quiero comprar: ${nombre} por S/ ${precio}. Ya realicé el pago por YAPE. Te envío mi comprobante.`;
    const whatsappUrl = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensajeComprobante)}`;
    document.getElementById('whatsappLink').href = whatsappUrl;

    // Mostrar modal y ocultar mensaje de éxito
    document.getElementById('modalCompra').style.display = 'block';
    document.getElementById('successMessage').style.display = 'none';

    // Limpiar formulario
    document.getElementById('formCompra').reset();
}

// ========================================
// CERRAR MODAL
// ========================================

function cerrarModal() {
    document.getElementById('modalCompra').style.display = 'none';
    document.getElementById('formCompra').reset();
}

// ========================================
// PROCESAR PEDIDO
// ========================================

document.getElementById('formCompra').addEventListener('submit', function (e) {
    e.preventDefault();

    // Obtener datos del formulario
    const nombre = document.getElementById('nombreCliente').value;
    const telefono = document.getElementById('telefonoCliente').value;
    const email = document.getElementById('emailCliente').value;
    const direccion = document.getElementById('direccionCliente').value;
    const numeroOp = document.getElementById('numeroOperacion').value;

    // Validación
    if (!nombre || !telefono || !direccion || !numeroOp) {
        alert('❌ Por favor completa todos los campos obligatorios (*)');
        return;
    }

    // Generar número de pedido
    pedidoCounter++;
    const numeroPedido = 'PED-' + pedidoCounter;

    // Mostrar número de pedido
    document.getElementById('orderNumber').textContent = 'Número de Pedido: ' + numeroPedido;

    // Ocultar formulario y mostrar mensaje de éxito
    document.getElementById('formCompra').style.display = 'none';
    document.getElementById('successMessage').style.display = 'block';

    // Crear objeto con información del pedido
    const pedidoInfo = {
        numeroPedido: numeroPedido,
        producto: productoActual.nombre,
        precio: productoActual.precio,
        metodoPago: 'YAPE',
        cliente: {
            nombre: nombre,
            telefono: telefono,
            email: email,
            direccion: direccion
        },
        numeroOperacion: numeroOp,
        fecha: new Date().toLocaleString()
    };

    // Mostrar en consola (para debug)
    console.log('✅ PEDIDO CONFIRMADO:', pedidoInfo);

    // Crear mensaje para WhatsApp (notificación al admin)
    const mensajeAdmin = `
     *NUEVO PEDIDO CONFIRMADO*

     *Pedido:* ${numeroPedido}
     *Producto:* ${productoActual.nombre}
     *Monto:* S/ ${productoActual.precio}
     *Método:* YAPE
     *Nº Operación:* ${numeroOp}

    👤 *DATOS DEL CLIENTE:*
    - Nombre: ${nombre}
    - Teléfono: ${telefono}
    - Email: ${email || 'No proporcionado'}
    - Dirección: ${direccion}

     *Fecha:* ${new Date().toLocaleString()}
    `.trim();

    // URL para notificar al admin por WhatsApp
    const whatsappAdmin = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensajeAdmin)}`;

    // Guardar en localStorage (opcional - para historial)
    const pedidos = JSON.parse(localStorage.getItem('pedidos') || '[]');
    pedidos.push(pedidoInfo);
    localStorage.setItem('pedidos', JSON.stringify(pedidos));

    console.log('💾 Pedido guardado en localStorage');
    console.log('📱 URL WhatsApp Admin:', whatsappAdmin);
});

// ========================================
// CERRAR MODAL AL HACER CLICK FUERA
// ========================================

window.onclick = function (event) {
    const modal = document.getElementById('modalCompra');
    if (event.target == modal) {
        cerrarModal();
    }
}

// ========================================
// LOG DE INICIALIZACIÓN
// ========================================

console.log('✅ Sistema de pagos YAPE cargado correctamente');
console.log('📞 Número YAPE configurado:', NUMERO_YAPE);
