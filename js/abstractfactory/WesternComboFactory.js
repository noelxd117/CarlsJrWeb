import WesternBacon from "../models/WesternBacon.js";
import Papas from "../models/Papas.js";
import Bebida from "../models/Bebida.js";

export default class WesternComboFactory {

    crearHamburguesa() {
        return new WesternBacon();
    }

    crearPapas() {
        return new Papas(
            "Papas Curly",
            50,
            "assets/img/Curly.jpeg"
        );
    }

    crearBebida() {
        return new Bebida(
            "Refresco mediano",
            30,
            "assets/img/Bebida.jpeg"
        );
    }
}