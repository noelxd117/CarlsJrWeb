import FamousStar from "./js/models/FamousStar.js";
import WesternBacon from "./js/models/WesternBacon.js";
import SuperStar from "./js/models/SuperStar.js";

import ExtraQueso from "./js/decorators/ExtraQueso.js";
import ExtraTocino from "./js/decorators/ExtraTocino.js";
import Jalapenos from "./js/decorators/Jalapenos.js";
import Guacamole from "./js/decorators/Guacamole.js";
import ArosCebolla from "./js/decorators/ArosCebolla.js";

import PedidoService from "./js/services/PedidoService.js";

import UIManager from "./js/ui/UIManager.js";

const cmbHamburguesa =
document.getElementById("cmbHamburguesa");

const btnGenerar =
document.getElementById("btnGenerar");

const btnPDF =
document.getElementById("btnPDF");

const btnLimpiar =
document.getElementById("btnLimpiar");

let pedidoGenerado = false;




function crearHamburguesa(){

    let hamburguesa;

    switch(cmbHamburguesa.value){

        case "Famous Star":
            hamburguesa = new FamousStar();
        break;

        case "Western Bacon":
            hamburguesa = new WesternBacon();
        break;

        case "Super Star":
            hamburguesa = new SuperStar();
        break;
    }

    if(document.getElementById("chkQueso").checked)
        hamburguesa = new ExtraQueso(hamburguesa);

    if(document.getElementById("chkTocino").checked)
        hamburguesa = new ExtraTocino(hamburguesa);

    if(document.getElementById("chkJalapenos").checked)
        hamburguesa = new Jalapenos(hamburguesa);

    if(document.getElementById("chkGuacamole").checked)
        hamburguesa = new Guacamole(hamburguesa);

    if(document.getElementById("chkAros").checked)
        hamburguesa = new ArosCebolla(hamburguesa);

    return hamburguesa;
}






function actualizarVistaPrevia(){

    const hamburguesa =
        crearHamburguesa();

    UIManager.mostrarHamburguesa(
        hamburguesa
    );

    UIManager.mostrarPapas(
        document.getElementById("cmbPapas").value
    );

    UIManager.mostrarBebida(
        document.getElementById("cmbBebida").value
    );
}






function iniciarEstados(){

    const estados = [

        "En preparación",

        "En proceso",

        "Listo para entregar",

        "Entregado"
    ];

    let index = 0;

    UIManager.actualizarEstado(
        estados[index]
    );

    const timer = setInterval(()=>{

        index++;

        if(index >= estados.length){

            clearInterval(timer);
            return;
        }

        UIManager.actualizarEstado(
            estados[index]
        );

    }, 4000);
}






btnGenerar.addEventListener("click", ()=>{

    const hamburguesa =
        crearHamburguesa();

    const total =
        hamburguesa.getPrecio();

    const resumen = `
===== PEDIDO =====

${hamburguesa.getDescripcion()}

TOTAL:
$${total}
`;

    UIManager.actualizarResumen(
        resumen
    );

    UIManager.actualizarTotal(
        total
    );

    pedidoGenerado = true;

    document.getElementById(
        "btnPDF"
    ).disabled = false;

    iniciarEstados();
});






btnPDF.addEventListener("click", ()=>{

    if(!pedidoGenerado)
        return;

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF();

    pdf.text(
        document.getElementById("txtResumen").value,
        10,
        10
    );

    pdf.save("pedido.pdf");
});






btnLimpiar.addEventListener("click", ()=>{

    document.getElementById(
        "txtResumen"
    ).value = "";

    document.getElementById(
        "lblTotal"
    ).innerText = "Total: $0";

    UIManager.actualizarEstado(
        "Sin pedido"
    );

    btnPDF.disabled = true;

    pedidoGenerado = false;
});






cmbHamburguesa.addEventListener(
    "change",
    actualizarVistaPrevia
);

document.getElementById("cmbPapas")
.addEventListener(
    "change",
    actualizarVistaPrevia
);

document.getElementById("cmbBebida")
.addEventListener(
    "change",
    actualizarVistaPrevia
);


document.getElementById(
    "btnLimpiar"
).addEventListener("click", ()=>{

    document.getElementById(
        "cmbHamburguesa"
    ).selectedIndex = 0;

    document.getElementById(
        "cmbPapas"
    ).selectedIndex = 0;

    document.getElementById(
        "cmbBebida"
    ).selectedIndex = 0;

    document.getElementById(
        "txtResumen"
    ).value = "";

    UIManager.actualizarTotal(0);

    UIManager.actualizarEstado(
        "Sin pedido"
    );

    document.getElementById(
        "btnPDF"
    ).disabled = true;

    pedidoGenerado = false;

    actualizarVistaPrevia();
});



actualizarVistaPrevia();

UIManager.actualizarEstado(
    "Sin pedido"
);