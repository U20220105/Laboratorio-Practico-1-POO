var Persona = /** @class */ (function () {
    function Persona(nombre, apellido, telefono, correo, codIdentificacion) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.telefono = telefono;
        this.correo = correo;
        this.codIdentificacion = codIdentificacion;
    }
    return Persona;
}());
var persona1 = new Persona("Christian", "Majano", "1234-5678", "jose@email.com", "U20220105");
console.log("Nombre:", persona1.nombre);
console.log("Apellido:", persona1.apellido);
console.log("Telefono:", persona1.telefono);
console.log("Correo:", persona1.correo);