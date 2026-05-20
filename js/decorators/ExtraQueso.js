import ExtraDecorator from './ExtraDecorator.js';

export default class ExtraQueso extends ExtraDecorator {
    getDescripcion() {
        return this.hamburguesa.getDescripcion() + ', Extra queso';
    }

    getPrecio() {
        return this.hamburguesa.getPrecio() + 20;
    }
}