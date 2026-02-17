var Producto = /** @class */ (function () {
    function Producto(nombre, cantidad, precio) {
        this.nombre = nombre;
        this.cantidad = cantidad;
        this.precio = precio;
    }
    Producto.prototype.calcularPago = function (descuento) {
        var subtotal = this.cantidad * this.precio;
        var descuentoAplicado = subtotal * (descuento / 100);
        var iva = (subtotal - descuentoAplicado) * 0.13;
        var total = subtotal - descuentoAplicado + iva;
        console.log("****Cantidad de producto:", this.cantidad, "*****");
        console.log("****Precio: $", this.precio, "******");
        console.log("****Descuento: $", descuentoAplicado.toFixed(2), "****");
        console.log("****Iva: $", iva.toFixed(2), "****");
        console.log("****Total a pagar: $", total.toFixed(2), "******");
    };
    return Producto;
}());
var prod1 = new Producto("Xbox360", 1, 50);
prod1.calcularPago(10);
