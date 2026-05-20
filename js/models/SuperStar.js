import Hamburguesa from "./Hamburguesa.js";

export default class SuperStar extends Hamburguesa {

    getDescripcion() {

        return "Super Star";
    }

    getPrecio() {

        return 160;
    }

    getImagen() {

        return "assets/img/Super.jpeg";
    }
}