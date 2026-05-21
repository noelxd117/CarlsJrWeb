export default class ExtraDecorator {

    constructor(hamburguesa) {
        this.hamburguesa = hamburguesa;
    }

    getDescripcion() {
        return this.hamburguesa.getDescripcion();
    }

    getPrecio() {
        return this.hamburguesa.getPrecio();
    }

    getImagen() {
        return this.hamburguesa.getImagen();
    }
}