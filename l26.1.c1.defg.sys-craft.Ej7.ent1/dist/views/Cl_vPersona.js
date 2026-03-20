export default class Cl_vPersona {
    constructor() {
        this.vista = document.getElementById("persona");
        this.inNombre = document.getElementById("persona_inNombre");
        this.inTipo = document.getElementById("persona_inTipo");
        this.inSueldo = document.getElementById("persona_inSueldo");
        this.inCedula = document.getElementById("persona_inCedula");
        this.btCancelar = document.getElementById("persona_btCancelar");
        this.btAceptar = document.getElementById("persona_btAceptar");
        this.mostrar();
    }
    get nombre() {
        return this.inNombre.value;
    }
    get tipo() {
        return this.inTipo.value;
    }
    get sueldo() {
        return +this.inSueldo.value;
    }
    get cedula() {
        return this.inCedula.value;
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
