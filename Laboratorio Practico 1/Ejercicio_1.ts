class Persona {
    public nombre: string;
    public apellido: string;
    public telefono: string;
    public correo: string;
    private codIdentificacion: string;

    constructor(nombre: string, apellido: string, telefono: string, correo: string, codIdentificacion: string) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.telefono = telefono;
        this.correo = correo;
        this.codIdentificacion = codIdentificacion;
    }
}

const persona1 = new Persona("Christian", "Majano", "1234-5678", "jose@email.com", "U20220105");

console.log("Nombre:", persona1.nombre);
console.log("Apellido:", persona1.apellido);
console.log("Telefono:", persona1.telefono);
console.log("Correo:", persona1.correo);
