import Hamburguesa from "./Hamburguesa.js";

export default class WesternBacon extends Hamburguesa {

    getDescripcion() {

        return "Western Bacon";
    }

    getPrecio() {

        return 145;
    }

    getImagen() {

        return "assets/img/Western.jpeg";
    }
}