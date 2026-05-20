export default class ArosCebolla {
    constructor(hamburguesa) {
        this.hamburguesa = hamburguesa;
    }

    getDescripcion() {
        return this.hamburguesa.getDescripcion() + ", Aros de cebolla";
    }

    getPrecio() {
        return this.hamburguesa.getPrecio() + 20;
    }

    getImagen() {
        return this.hamburguesa.getImagen();
    }
}