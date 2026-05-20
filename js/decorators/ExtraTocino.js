export default class ExtraTocino {
    constructor(hamburguesa) {
        this.hamburguesa = hamburguesa;
    }

    getDescripcion() {
        return this.hamburguesa.getDescripcion() + ", Extra tocino";
    }

    getPrecio() {
        return this.hamburguesa.getPrecio() + 25;
    }

    getImagen() {
        return this.hamburguesa.getImagen();
    }
}