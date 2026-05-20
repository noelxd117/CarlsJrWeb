import EstadoPedido from './EstadoPedido.js';
import EstadoProceso from './EstadoProceso.js';

export default class EstadoHaciendo extends EstadoPedido {
    siguiente(pedido) {
        pedido.setEstado(new EstadoProceso());
    }

    obtenerEstado() {
        return "Haciendo pedido";
    }
}