export default class Guacamole {
    constructor(hamburguesa) {
        this.hamburguesa = hamburguesa;
    }

    getDescripcion() {
        return this.hamburguesa.getDescripcion() + ", Guacamole";
    }

    getPrecio() {
        return this.hamburguesa.getPrecio() + 18;
    }

    getImagen() {
        return this.hamburguesa.getImagen();
    }
}