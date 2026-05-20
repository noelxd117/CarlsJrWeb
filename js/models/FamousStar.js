import Hamburguesa from "./Hamburguesa.js";

export default class FamousStar extends Hamburguesa {

    getDescripcion() {

        return "Famous Star";
    }

    getPrecio() {

        return 120;
    }

    getImagen() {

        return "assets/img/Famous.jpeg";
    }
}