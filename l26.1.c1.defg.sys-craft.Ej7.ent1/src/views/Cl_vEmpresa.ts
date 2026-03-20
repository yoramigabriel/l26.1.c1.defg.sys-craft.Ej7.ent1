import Cl_mPersona from "../models/Cl_mPersona";
import Cl_mEmpresa from "../models/Cl_mEmpresa";

export default class Cl_vEmpresa {
  lblMontoPagarEmp: HTMLLabelElement;
  btProcesar1Persona: HTMLButtonElement;
  lblNombrePersona: HTMLElement;
  lblTipo: HTMLElement;
  lblAumentoSalario: HTMLElement;
  lblCedulaMayorSueldo: HTMLElement;
  lblNombreMayorSueldo: HTMLElement;
  lblSueldoMayor: HTMLElement;

  constructor() {
    this.lblMontoPagarEmp = document.getElementById(
      "body_lblMontoPagar",
    ) as HTMLLabelElement;
    this.btProcesar1Persona = document.getElementById(
      "body_btProcesar1Persona",
    ) as HTMLButtonElement;
    this.lblNombrePersona = document.getElementById(
      "body_lblNombrePersona",
    ) as HTMLElement;
    this.lblAumentoSalario = document.getElementById(
      "body_lblAumento",
    ) as HTMLElement;
    this.lblTipo = document.getElementById("body_lblTipo") as HTMLElement;

    this.lblCedulaMayorSueldo = document.getElementById(
      "body_lblCedulaMayorSueldo",
    ) as HTMLElement;
    this.lblNombreMayorSueldo = document.getElementById(
      "body_lblNombreMayorSueldo",
    ) as HTMLElement;
    this.lblSueldoMayor = document.getElementById(
      "body_lblSueldoMayor",
    ) as HTMLElement;
  }

  reportar({
    empresa,
    persona,
  }: {
    empresa: Cl_mEmpresa;
    persona: Cl_mPersona;
  }): void {
    this.lblNombrePersona!.innerHTML = `${persona.nombre}`;
    this.lblTipo!.innerHTML = `${persona.tipo}`;
    this.lblAumentoSalario!.innerHTML = `${persona.calcularAumento()}`;
    this.lblMontoPagarEmp!.innerHTML = `${empresa.totalMonto}`;
    this.lblCedulaMayorSueldo!.innerHTML = empresa.cedulaMayorSueldo;
    this.lblNombreMayorSueldo!.innerHTML = empresa.nombreMayorSueldo;
    this.lblSueldoMayor!.innerHTML = `${empresa.sueldoMayor}`;
  }
}
