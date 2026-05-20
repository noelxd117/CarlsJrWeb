import FamousStar from '../models/FamousStar.js';
import PapasFrancesa from '../models/PapasFrancesa.js';
import RefrescoMediano from '../models/RefrescoMediano.js';

export default class FamousComboFactory {
    crearHamburguesa() {
        return new FamousStar();
    }

    crearPapas() {
        return new PapasFrancesa();
    }

    crearBebida() {
        return new RefrescoMediano();
    }

    obtenerPrecioCombo() {
        return 180;
    }
}