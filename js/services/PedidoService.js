export default class PedidoService {
    static calcularTotal(hamburguesa, papas, bebida, entrega) {

        let total = 0;

        if (hamburguesa)
            total += hamburguesa.getPrecio();

        if (papas)
            total += papas.getPrecio();

        if (bebida)
            total += bebida.getPrecio();

        if (entrega)
            total += entrega.costoEntrega();

        return total;
    }

    static generarResumen(hamburguesa, papas, bebida, entrega) {

        return `
Hamburguesa: ${hamburguesa.getDescripcion()}
Papas: ${papas.getDescripcion()}
Bebida: ${bebida.getDescripcion()}
Entrega: ${entrega.obtenerEntrega()}

TOTAL: $${this.calcularTotal(
            hamburguesa,
            papas,
            bebida,
            entrega
        )}
        `;
    }
}