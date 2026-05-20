export default class Jalapenos {
    constructor(hamburguesa) {
        this.hamburguesa = hamburguesa;
    }

    getDescripcion() {
        return this.hamburguesa.getDescripcion() + ", Jalapeños";
    }

    getPrecio() {
        return this.hamburguesa.getPrecio() + 15;
    }

    getImagen() {
        return this.hamburguesa.getImagen();
    }
}