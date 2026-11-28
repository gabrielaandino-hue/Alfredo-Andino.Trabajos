const SERVICIOS = [
    {
        numero: "01",
        titulo: "Reparaciones",
        resumen: "Recuperamos piezas y estructuras para que vuelvan a ser útiles y seguras.",
        detalle: "Portones, rejas, estructuras y herramientas: revisamos el daño, soldamos y dejamos la pieza lista para seguir trabajando."
    },
    {
        numero: "02",
        titulo: "Fabricación a medida",
        resumen: "Diseñamos y construimos piezas en metal según tu espacio y necesidad.",
        detalle: "Mesas, puertas, barandales, estantes y más. Tomamos medidas y fabricamos exactamente lo que necesitas."
    },
    {
        numero: "03",
        titulo: "Soldadura",
        resumen: "Uniones firmes y acabados cuidados en distintos tipos de trabajo.",
        detalle: "Soldadura en hierro y acero con acabado limpio, pensada para durar."
    }
];

function mostrarServicios() {
    const lista = document.getElementById("lista-servicios");
    if (!lista) return;

    lista.innerHTML = SERVICIOS.map(s => `
        <li class="servicio">
            <button class="servicio-cabecera" type="button">
                <span class="servicio-num">${s.numero}</span>
                <span class="servicio-titulo">${s.titulo}
                    <span class="servicio-resumen">${s.resumen}</span>
                </span>
                <span class="servicio-mas">+</span>
            </button>
            <div class="servicio-detalle">${s.detalle}</div>
        </li>
    `).join("");

    // Abrir / cerrar al hacer clic
    lista.querySelectorAll(".servicio-cabecera").forEach(boton => {
        boton.addEventListener("click", () => {
            boton.parentElement.classList.toggle("abierto");
        });
    });
}

document.addEventListener("DOMContentLoaded", mostrarServicios);