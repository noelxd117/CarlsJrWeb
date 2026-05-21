import SuperStar from "../models/SuperStar.js";
import Papas from "../models/Papas.js";
import Bebida from "../models/Bebida.js";

export default class SuperComboFactory {

    crearHamburguesa() {
        return new SuperStar();
    }

    crearPapas() {
        return new Papas(
            "Papas Crisscut",
            45,
            "assets/img/Crisscut.jpeg"
        );
    }

    crearBebida() {
        return new Bebida(
            "Refresco grande",
            35,
            "assets/img/Bebida.jpeg"
        );
    }
}