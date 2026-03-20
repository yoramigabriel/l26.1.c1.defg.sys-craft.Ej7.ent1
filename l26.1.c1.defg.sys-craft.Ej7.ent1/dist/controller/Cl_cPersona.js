import Cl_mPersona from "../models/Cl_mPersona.js";
import Cl_vPersona from "../views/Cl_vPersona.js";
export default class Cl_cPersona {
    constructor({ callback, }) {
        this.vista = new Cl_vPersona();
        this.callback = callback;
        this.vista.btCancelar.onclick = () => this.btCancelarOnClick();
        this.vista.btAceptar.onclick = () => this.btAceptarOnClick();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
        this.callback(new Cl_mPersona(this.vista.nombre, this.vista.tipo, this.vista.sueldo, this.vista.cedula));
        this.vista.ocultar();
    }
}
