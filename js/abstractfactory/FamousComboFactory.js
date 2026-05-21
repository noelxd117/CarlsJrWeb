import FamousStar from "../models/FamousStar.js";
import Papas from "../models/Papas.js";
import Bebida from "../models/Bebida.js";

export default class FamousComboFactory {

    crearHamburguesa() {
        return new FamousStar();
    }

    crearPapas() {
        return new Papas(
            "Papas Francesa",
            35,
            "assets/img/French.jpeg"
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