import FamousStar from "./models/FamousStar.js";
import WesternBacon from "./models/WesternBacon.js";
import SuperStar from "./models/SuperStar.js";
import Papas from "./models/Papas.js";
import Bebida from "./models/Bebida.js";

import ExtraQueso from "./decorators/ExtraQueso.js";
import ExtraTocino from "./decorators/ExtraTocino.js";
import Jalapenos from "./decorators/Jalapenos.js";
import Guacamole from "./decorators/Guacamole.js";
import ArosCebolla from "./decorators/ArosCebolla.js";

import FamousComboFactory from "./abstractfactory/FamousComboFactory.js";
import WesternComboFactory from "./abstractfactory/WesternComboFactory.js";
import SuperComboFactory from "./abstractfactory/SuperComboFactory.js";

import UIManager from "./ui/UIManager.js";

const cmbTipoCompra = document.getElementById("cmbTipoCompra");
const cmbHamburguesa = document.getElementById("cmbHamburguesa");
const cmbPapas = document.getElementById("cmbPapas");
const cmbBebida = document.getElementById("cmbBebida");
const cmbEntrega = document.getElementById("cmbEntrega");

const btnGenerar = document.getElementById("btnGenerar");
const btnPDF = document.getElementById("btnPDF");
const btnLimpiar = document.getElementById("btnLimpiar");

const txtResumen = document.getElementById("txtResumen");

let pedidoGenerado = false;

let timerEstados = null;

function obtenerFactoryCombo() {
    switch (cmbHamburguesa.value) {
        case "Famous Star":
            return new FamousComboFactory();

        case "Western Bacon":
            return new WesternComboFactory();

        case "Super Star":
            return new SuperComboFactory();

        default:
            return new FamousComboFactory();
    }
}

function crearHamburguesaIndividual() {
    switch (cmbHamburguesa.value) {
        case "Famous Star":
            return new FamousStar();

        case "Western Bacon":
            return new WesternBacon();

        case "Super Star":
            return new SuperStar();

        default:
            return new FamousStar();
    }
}

function aplicarExtras(hamburguesa) {
    if (document.getElementById("chkQueso").checked) {
        hamburguesa = new ExtraQueso(hamburguesa);
    }

    if (document.getElementById("chkTocino").checked) {
        hamburguesa = new ExtraTocino(hamburguesa);
    }

    if (document.getElementById("chkJalapenos").checked) {
        hamburguesa = new Jalapenos(hamburguesa);
    }

    if (document.getElementById("chkGuacamole").checked) {
        hamburguesa = new Guacamole(hamburguesa);
    }

    if (document.getElementById("chkAros").checked) {
        hamburguesa = new ArosCebolla(hamburguesa);
    }

    return hamburguesa;
}

function crearPapasIndividual() {
    switch (cmbPapas.value) {
        case "Papas Francesa":
            return new Papas(
                "Papas Francesa",
                35,
                "assets/img/French.jpeg"
            );

        case "Papas Crisscut":
            return new Papas(
                "Papas Crisscut",
                45,
                "assets/img/Crisscut.jpeg"
            );

        case "Papas Curly":
            return new Papas(
                "Papas Curly",
                50,
                "assets/img/Curly.jpeg"
            );

        default:
            return new Papas(
                "Sin papas",
                0,
                ""
            );
    }
}

function crearBebidaIndividual() {
    switch (cmbBebida.value) {
        case "Refresco chico":
            return new Bebida(
                "Refresco chico",
                20,
                "assets/img/Bebida.jpeg"
            );

        case "Refresco mediano":
            return new Bebida(
                "Refresco mediano",
                30,
                "assets/img/Bebida.jpeg"
            );

        case "Refresco grande":
            return new Bebida(
                "Refresco grande",
                35,
                "assets/img/Bebida.jpeg"
            );

        default:
            return new Bebida(
                "Sin bebida",
                0,
                ""
            );
    }
}

function obtenerCostoEntrega() {
    switch (cmbEntrega.value) {
        case "Para llevar":
            return 10;

        case "Drive Thru":
            return 15;

        default:
            return 0;
    }
}

function aplicarComboEnFormulario() {
    const esCombo = cmbTipoCompra.value === "combo";

    if (!esCombo) {
        cmbPapas.disabled = false;
        cmbBebida.disabled = false;
        return;
    }

    cmbPapas.disabled = true;
    cmbBebida.disabled = true;

    switch (cmbHamburguesa.value) {
        case "Famous Star":
            cmbPapas.value = "Papas Francesa";
            cmbBebida.value = "Refresco mediano";
            break;

        case "Western Bacon":
            cmbPapas.value = "Papas Curly";
            cmbBebida.value = "Refresco mediano";
            break;

        case "Super Star":
            cmbPapas.value = "Papas Crisscut";
            cmbBebida.value = "Refresco grande";
            break;
    }
}

function obtenerDescuentoCombo(esCombo) {
    if (esCombo) {
        return 15;
    }

    return 0;
}

function crearPedidoActual() {
    const esCombo = cmbTipoCompra.value === "combo";

    let hamburguesa;
    let papas;
    let bebida;

    if (esCombo) {
        const factory = obtenerFactoryCombo();

        hamburguesa = factory.crearHamburguesa();
        papas = factory.crearPapas();
        bebida = factory.crearBebida();
    } else {
        hamburguesa = crearHamburguesaIndividual();
        papas = crearPapasIndividual();
        bebida = crearBebidaIndividual();
    }

    hamburguesa = aplicarExtras(hamburguesa);

    const costoEntrega = obtenerCostoEntrega();

    const subtotal =
        hamburguesa.getPrecio() +
        papas.getPrecio() +
        bebida.getPrecio() +
        costoEntrega;

    const descuentoCombo = obtenerDescuentoCombo(esCombo);

    const total = Math.max(subtotal - descuentoCombo, 0);

    return {
        esCombo,
        hamburguesa,
        papas,
        bebida,
        costoEntrega,
        subtotal,
        descuentoCombo,
        total
    };
}

function obtenerIngredientesQuitados() {
    const ingredientes = [];

    if (document.getElementById("chkSinCebolla").checked) {
        ingredientes.push("Sin cebolla");
    }

    if (document.getElementById("chkSinTomate").checked) {
        ingredientes.push("Sin tomate");
    }

    if (document.getElementById("chkSinPepinillos").checked) {
        ingredientes.push("Sin pepinillos");
    }

    if (ingredientes.length === 0) {
        return "Ninguno";
    }

    return ingredientes.join(", ");
}

function actualizarVistaPrevia() {
    aplicarComboEnFormulario();

    const pedido = crearPedidoActual();

    UIManager.mostrarHamburguesa(pedido.hamburguesa);
    UIManager.mostrarPapas(pedido.papas.getDescripcion());
    UIManager.mostrarBebida(pedido.bebida.getDescripcion());
}

function iniciarEstados() {
    const estados = [
        "En preparación",
        "En proceso",
        "Listo para entregar",
        "Entregado"
    ];

    let index = 0;

    if (timerEstados !== null) {
        clearInterval(timerEstados);
    }

    UIManager.actualizarEstado(estados[index]);

    timerEstados = setInterval(() => {
        index++;

        if (index >= estados.length) {
            clearInterval(timerEstados);
            timerEstados = null;
            return;
        }

        UIManager.actualizarEstado(estados[index]);
    }, 4000);
}

function generarPedido() {
    aplicarComboEnFormulario();

    const pedido = crearPedidoActual();

    const resumen = `
===== PEDIDO CARL'S JR =====

Tipo de compra:
${pedido.esCombo ? "Combo" : "Individual"}

Hamburguesa:
${pedido.hamburguesa.getDescripcion()} - $${pedido.hamburguesa.getPrecio()}

Papas:
${pedido.papas.getDescripcion()} - $${pedido.papas.getPrecio()}

Bebida:
${pedido.bebida.getDescripcion()} - $${pedido.bebida.getPrecio()}

Ingredientes quitados:
${obtenerIngredientesQuitados()}

Entrega:
${cmbEntrega.value} - $${pedido.costoEntrega}

Subtotal:
$${pedido.subtotal}

Descuento combo:
- $${pedido.descuentoCombo}

----------------------------
TOTAL: $${pedido.total}
`;

    UIManager.actualizarResumen(resumen);
    UIManager.actualizarTotal(pedido.total);

    pedidoGenerado = true;
    btnPDF.disabled = false;

    iniciarEstados();
}

function descargarPDF() {
    if (!pedidoGenerado) {
        alert("Primero debes generar un pedido.");
        return;
    }

    if (!window.jspdf) {
        alert("No se pudo cargar la librería jsPDF.");
        return;
    }

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF();

    pdf.setFontSize(16);
    pdf.text("Recibo de pedido", 10, 15);

    pdf.setFontSize(11);

    const textoDividido = pdf.splitTextToSize(txtResumen.value, 180);

    pdf.text(textoDividido, 10, 30);

    pdf.save("pedido-carls-jr.pdf");
}

function limpiarPedido() {
    cmbTipoCompra.selectedIndex = 0;
    cmbHamburguesa.selectedIndex = 0;
    cmbPapas.selectedIndex = 0;
    cmbBebida.selectedIndex = 0;
    cmbEntrega.selectedIndex = 0;

    document.querySelectorAll("input[type='checkbox']").forEach((checkbox) => {
        checkbox.checked = false;
    });

    txtResumen.value = "";

    UIManager.actualizarTotal(0);
    UIManager.actualizarEstado("Sin pedido");

    btnPDF.disabled = true;
    pedidoGenerado = false;

    if (timerEstados !== null) {
        clearInterval(timerEstados);
        timerEstados = null;
    }

    actualizarVistaPrevia();
}

btnGenerar.addEventListener("click", generarPedido);
btnPDF.addEventListener("click", descargarPDF);
btnLimpiar.addEventListener("click", limpiarPedido);

cmbTipoCompra.addEventListener("change", actualizarVistaPrevia);
cmbHamburguesa.addEventListener("change", actualizarVistaPrevia);
cmbPapas.addEventListener("change", actualizarVistaPrevia);
cmbBebida.addEventListener("change", actualizarVistaPrevia);
cmbEntrega.addEventListener("change", actualizarVistaPrevia);

document.querySelectorAll("input[type='checkbox']").forEach((checkbox) => {
    checkbox.addEventListener("change", actualizarVistaPrevia);
});

actualizarVistaPrevia();
UIManager.actualizarEstado("Sin pedido");
btnPDF.disabled = true;