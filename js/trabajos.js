// Para agregar un trabajo nuevo, copia una línea, cambia los datos y pon la foto en img/
const TRABAJOS = [
    { titulo: "Puertas metálicas", detalle: "Diseño y fabricación", imagen: "img/imag2.jpg" },
    { titulo: "Reparación de estructura", detalle: "Reparación · Soldadura", imagen: "img/imag4.jpg" },
    { titulo: "Portón metálico", detalle: "Diseño y fabricación", imagen: "img/imag3.jpg" }

];

const POR_VISTA = 3;      // cuántos trabajos se ven a la vez (en celular se ajusta solo)
let posicion = 0;

function cantidadVisible() {
    return window.innerWidth <= 900 ? 1 : POR_VISTA;
}

function dosDigitos(n) {
    return String(n).padStart(2, "0");
}

function mostrarTrabajos() {
    const pista = document.getElementById("lista-trabajos");
    if (!pista) return;

    pista.innerHTML = TRABAJOS.map((t, i) => `
        <article class="tarjeta">
            <div class="tarjeta-img">
                <img src="${t.imagen}" alt="${t.titulo}">
                <span class="tarjeta-num">${dosDigitos(i + 1)}</span>
            </div>
            <div class="tarjeta-info">
                <div>
                    <h3>${t.titulo}</h3>
                    <p>${t.detalle}</p>
                </div>
                <span>↗</span>
            </div>
        </article>
    `).join("");

    document.getElementById("trabajo-anterior").addEventListener("click", () => mover(-1));
    document.getElementById("trabajo-siguiente").addEventListener("click", () => mover(1));
    window.addEventListener("resize", actualizar);
    actualizar();
}

function mover(paso) {
    const maximo = Math.max(0, TRABAJOS.length - cantidadVisible());
    posicion = Math.min(maximo, Math.max(0, posicion + paso));
    actualizar();
}

function actualizar() {
    const pista = document.getElementById("lista-trabajos");
    const visible = cantidadVisible();
    const maximo = Math.max(0, TRABAJOS.length - visible);
    posicion = Math.min(posicion, maximo);

    // Cada tarjeta ocupa el mismo ancho
    pista.style.setProperty("--visibles", visible);
    pista.style.transform = `translateX(calc(${posicion} * -1 * (100% + var(--espacio)) / ${visible}))`;

    document.getElementById("contador-trabajos").textContent =
        `${dosDigitos(Math.min(posicion + visible, TRABAJOS.length))} / ${dosDigitos(TRABAJOS.length)}`;
    document.getElementById("trabajo-anterior").disabled = posicion === 0;
    document.getElementById("trabajo-siguiente").disabled = posicion >= maximo;
}

document.addEventListener("DOMContentLoaded", mostrarTrabajos);