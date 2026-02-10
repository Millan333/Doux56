window.onload = function() {
    // 1. Capturamos los datos que vienen en la URL
    const parametros = new URLSearchParams(window.location.search);
    const nombreRecibido = parametros.get('nombre');
    const imagenRecibida = parametros.get('img');
    const descripcionRecibida = parametros.get('desc'); // Opcional

    // 2. Si existe un nombre en la URL, lo ponemos en el h2
    if (nombreRecibido) {
        document.getElementById('nombre-producto').innerText = nombreRecibido;
    }

    // 3. Si existe una imagen en la URL, cambiamos el src de la foto
    if (imagenRecibida) {
        // Usamos la ruta de tu carpeta de imágenes
        document.getElementById('imagen-producto').src = "/img/" + imagenRecibida;
    }
};

// Función para enviar el pedido a WhatsApp
function enviarPedido() {
    const nombre = document.getElementById('nombre-producto').innerText;
    const cantidad = document.getElementById('cantidad').value;
    const telefono = "5547827389"; 

    const mensaje = "Hola Doux Nuage, quiero comprar " + cantidad + " unidades de la " + nombre;

    const url = "https://wa.me/" + telefono + "?text=" + encodeURIComponent(mensaje);
    window.open(url, '_blank');
}