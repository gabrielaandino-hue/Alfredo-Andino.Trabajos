// Número con código de país y sin símbolos. Ejemplo El Salvador: "50370000000"
const NUMERO_WHATSAPP = "503+ 7241-1254";
const MENSAJE = "Hola, me gustaría pedir una cotización.";

function configurarContacto() {
    const boton = document.getElementById("boton-cotizar");
    const aviso = document.getElementById("aviso-whatsapp");
    if (!boton) return;

    if (!NUMERO_WHATSAPP) {
        aviso.textContent = "Para activar WhatsApp, agrega el número de contacto en js/contactos.js";
        boton.addEventListener("click", e => e.preventDefault());
        return;
    }

    boton.href = `https://wa.me/${72411254}?text=${encodeURIComponent(MENSAJE)}`;
    boton.target = "_blank";
    boton.rel = "noopener";
}

document.addEventListener("DOMContentLoaded", configurarContacto);
