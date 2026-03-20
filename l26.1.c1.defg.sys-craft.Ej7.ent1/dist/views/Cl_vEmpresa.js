export default class Cl_vEmpresa {
    constructor() {
        this.lblMontoPagarEmp = document.getElementById("body_lblMontoPagar");
        this.btProcesar1Persona = document.getElementById("body_btProcesar1Persona");
        this.lblNombrePersona = document.getElementById("body_lblNombrePersona");
        this.lblAumentoSalario = document.getElementById("body_lblAumento");
        this.lblTipo = document.getElementById("body_lblTipo");
        this.lblCedulaMayorSueldo = document.getElementById("body_lblCedulaMayorSueldo");
        this.lblNombreMayorSueldo = document.getElementById("body_lblNombreMayorSueldo");
        this.lblSueldoMayor = document.getElementById("body_lblSueldoMayor");
    }
    reportar({ empresa, persona, }) {
        this.lblNombrePersona.innerHTML = `${persona.nombre}`;
        this.lblTipo.innerHTML = `${persona.tipo}`;
        this.lblAumentoSalario.innerHTML = `${persona.calcularAumento()}`;
        this.lblMontoPagarEmp.innerHTML = `${empresa.totalMonto}`;
        this.lblCedulaMayorSueldo.innerHTML = empresa.cedulaMayorSueldo;
        this.lblNombreMayorSueldo.innerHTML = empresa.nombreMayorSueldo;
        this.lblSueldoMayor.innerHTML = `${empresa.sueldoMayor}`;
    }
}
