import EstadoPedido from './EstadoPedido.js';
import EstadoListo from './EstadoListo.js';

export default class EstadoProceso extends EstadoPedido {
    siguiente(pedido) {
        pedido.setEstado(new EstadoListo());
    }

    obtenerEstado() {
        return "En proceso";
    }
}