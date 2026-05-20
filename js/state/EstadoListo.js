import EstadoPedido from './EstadoPedido.js';
import EstadoEntregado from './EstadoEntregado.js';

export default class EstadoListo extends EstadoPedido {
    siguiente(pedido) {
        pedido.setEstado(new EstadoEntregado());
    }

    obtenerEstado() {
        return "Listo para entregar";
    }
}