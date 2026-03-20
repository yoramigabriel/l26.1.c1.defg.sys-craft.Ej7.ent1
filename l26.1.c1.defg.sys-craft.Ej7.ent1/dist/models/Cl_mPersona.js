export default class Cl_mPersona {
    constructor(nombre, tipo, sueldo, cedula) {
        this._nombre = "";
        this._tipo = '';
        this._sueldo = 0;
        this._cedula = "";
        this.nombre = nombre;
        this.tipo = tipo;
        this.sueldo = sueldo;
        this.cedula = cedula;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set tipo(tipo) {
        this._tipo = tipo;
    }
    get tipo() {
        return this._tipo;
    }
    set sueldo(sueldo) {
        this._sueldo = sueldo;
    }
    get sueldo() {
        return this._sueldo;
    }
    set cedula(cedula) {
        this._cedula = cedula;
    }
    get cedula() {
        return this._cedula;
    }
    calcularAumento() {
        if (this.tipo == "o") {
            return this.sueldo * 0.2;
        }
        else {
            if (this.tipo == "a") {
                return this.sueldo * 0.1;
            }
            else {
                return 0;
            }
        }
    }
}
