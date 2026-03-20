import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
import Cl_vEmpresa from "../views/Cl_vEmpresa.js";
import Cl_cPersona from "./Cl_cPersona.js";

export default class Cl_cEmpresa {
  private mEmpresa: Cl_mEmpresa = new Cl_mEmpresa();
  private vEmpresa: Cl_vEmpresa = new Cl_vEmpresa();
  constructor() {
    this.vEmpresa.btProcesar1Persona.onclick = () => this.procesar1persona();
  }
  procesar1persona(): void {
    new Cl_cPersona({
      callback: (persona) => {
        if (persona) {
          this.mEmpresa.procesarPersona(persona);
          this.vEmpresa.reportar({ empresa: this.mEmpresa, persona });
        }
      },
    });
  }
}
