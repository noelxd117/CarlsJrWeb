import TipoEntrega from './TipoEntrega.js';

export default class DriveThru extends TipoEntrega {
    obtenerEntrega() {
        return "Drive Thru";
    }
}