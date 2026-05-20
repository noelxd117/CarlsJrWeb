export default class Papas {

    constructor(
        descripcion,
        precio,
        imagen
    ){

        this.descripcion = descripcion;
        this.precio = precio;
        this.imagen = imagen;
    }

    getDescripcion(){

        return this.descripcion;
    }

    getPrecio(){

        return this.precio;
    }

    getImagen(){

        return this.imagen;
    }
}