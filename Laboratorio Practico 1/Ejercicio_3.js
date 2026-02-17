var EdadPersona = /** @class */ (function () {
    function EdadPersona(fechaNacimiento) {
        this.fechaNacimiento = new Date(fechaNacimiento);
    }
    EdadPersona.prototype.calcularEstado = function () {
        var hoy = new Date();
        var edad = hoy.getFullYear() - this.fechaNacimiento.getFullYear();
        var estado = "";
        if (edad >= 0 && edad <= 2)
            estado = "Bebe";
        else if (edad > 2 && edad <= 10)
            estado = "Niño/Niña";
        else if (edad > 10 && edad <= 14)
            estado = "Pre Adolescente";
        else if (edad > 14 && edad <= 17)
            estado = "Adolescente";
        else if (edad >= 18 && edad <= 30)
            estado = "Joven";
        else if (edad > 30 && edad <= 50)
            estado = "Adulto";
        else
            estado = "Adulto Mayor";
        console.log("Edad:", edad);
        console.log("Estado:", estado);
    };
    return EdadPersona;
}());
var personaEdad = new EdadPersona("2004-01-23");
personaEdad.calcularEstado();
