
class EdadPersona {

    fechaNacimiento: Date;

    constructor(fechaNacimiento: string) {
        this.fechaNacimiento = new Date(fechaNacimiento);
    }

    calcularEstado() {

        let hoy = new Date();
        let edad = hoy.getFullYear() - this.fechaNacimiento.getFullYear();

        let estado = "";

        if (edad >= 0 && edad <= 2) estado = "Bebe";
        else if (edad > 2 && edad <= 10) estado = "Niño/Niña";
        else if (edad > 10 && edad <= 14) estado = "Pre Adolescente";
        else if (edad > 14 && edad <= 17) estado = "Adolescente";
        else if (edad >= 18 && edad <= 30) estado = "Joven";
        else if (edad > 30 && edad <= 50) estado = "Adulto";
        else estado = "Adulto Mayor";

        console.log("Edad:", edad);
        console.log("Estado:", estado);
    }
}

const personaEdad = new EdadPersona("2004-01-23");
personaEdad.calcularEstado();