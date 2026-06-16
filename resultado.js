const parametrosUrl = new URLSearchParams(window.location.search);

const nombre = parametrosUrl.get('nombre');
const email = parametrosUrl.get('email');
const edad = parametrosUrl.get('edad');
const pais = parametrosUrl.get('pais');

const contenedorDatos = document.getElementById('datosUsuario');

if (nombre) {
    contenedorDatos.innerHTML = `
        <ul>
            <li><strong>Nombre:</strong> ${nombre}</li>
            <li><strong>Email:</strong> ${email}</li>
            <li><strong>Edad:</strong> ${edad}</li>
            <li><strong>País:</strong> ${pais}</li>
        </ul>
    `;
} else {
    contenedorDatos.innerHTML = "<p>No se recibieron datos. Asegurate de enviar el formulario correctamente.</p>";
}