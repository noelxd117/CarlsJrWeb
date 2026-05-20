import EstadoPedido from './EstadoPedido.js';

export default class EstadoEntregado extends EstadoPedido {
    siguiente(pedido) {
        console.log("Pedido ya entregado");
    }

    obtenerEstado() {
        return "Entregado";
    }
}