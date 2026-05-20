export default class UIManager {

    static mostrarHamburguesa(hamburguesa){

        const img =
            document.getElementById("imgHamburguesa");

        img.src = hamburguesa.getImagen();

        img.style.display = "block";
    }

static mostrarPapas(tipo){

    const img =
        document.getElementById("imgPapas");

    switch(tipo){

        case "Papas Francesa":
            img.src = "assets/img/French.jpeg";
        break;

        case "Papas Crisscut":
            img.src = "assets/img/Crisscut.jpeg";
        break;

        case "Papas Curly":
            img.src = "assets/img/Curly.jpeg";
        break;

        default:
            img.style.display = "none";
            return;
    }

    img.style.display = "block";
}

static mostrarBebida(tipo){

    const img =
        document.getElementById("imgBebida");

    if(tipo === "Sin bebida"){

        img.style.display = "none";
        return;
    }

    img.src = "assets/img/Bebida.jpeg";

    img.style.display = "block";
}

    static actualizarResumen(texto){

        document.getElementById(
            "txtResumen"
        ).value = texto;
    }

    static actualizarTotal(total){

        document.getElementById(
            "lblTotal"
        ).innerText = `Total: $${total}`;
    }

    static actualizarEstado(estado){

        document.getElementById(
            "lblEstado"
        ).innerText = estado;
    }
}