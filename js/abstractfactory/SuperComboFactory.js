import SuperStar from "../models/hamburguesas/SuperStar.js";
import Papas from "../models/papas/Papas.js";
import Bebida from "../models/bebidas/Bebida.js";

export default class SuperComboFactory {
    crearHamburguesa() {
        return new SuperStar();
    }

    crearPapas() {
        return new Papas("Papas Crisscut", 45);
    }

    crearBebida() {
        return new Bebida("Refresco grande", 35);
    }
}