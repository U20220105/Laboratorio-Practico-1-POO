class Producto {
    nombre: string;
    cantidad: number;
    precio: number;

    constructor(nombre: string, cantidad: number, precio: number) {
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.precio = precio;
    }

    calcularPago(descuento: number) {

        let subtotal = this.cantidad * this.precio;
        let descuentoAplicado = subtotal * (descuento / 100);
        let iva = (subtotal - descuentoAplicado) * 0.13;
        let total = subtotal - descuentoAplicado + iva;

        console.log("****Cantidad de producto:", this.cantidad, "*****");
        console.log("****Precio: $", this.precio, "******");
        console.log("****Descuento: $", descuentoAplicado.toFixed(2), "****");
        console.log("****Iva: $", iva.toFixed(2), "****");
        console.log("****Total a pagar: $", total.toFixed(2), "******");
    }
}

const prod1 = new Producto("Xbox360", 1, 50);
prod1.calcularPago(10);