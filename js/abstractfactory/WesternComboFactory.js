import WesternBacon from "../models/hamburguesas/WesternBacon.js";
import Papas from "../models/papas/Papas.js";
import Bebida from "../models/bebidas/Bebida.js";

export default class WesternComboFactory {
    crearHamburguesa() {
        return new WesternBacon();
    }

    crearPapas() {
        return new Papas("Papas Curly", 50);
    }

    crearBebida() {
        return new Bebida("Refresco mediano", 30);
    }
}