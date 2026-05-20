export default class Pedido {
    constructor(hamburguesa, papas, bebida, entrega) {
        this.hamburguesa = hamburguesa;
        this.papas = papas;
        this.bebida = bebida;
        this.entrega = entrega;
    }

    calcularTotal() {
        return this.hamburguesa.getPrecio()
            + this.papas.getPrecio()
            + this.bebida.getPrecio();
    }

    mostrarResumen() {
        return `
${this.hamburguesa.getDescripcion()}
${this.papas.getDescripcion()}
${this.bebida.getDescripcion()}
Entrega: ${this.entrega.obtenerEntrega()}
        `;
    }
}