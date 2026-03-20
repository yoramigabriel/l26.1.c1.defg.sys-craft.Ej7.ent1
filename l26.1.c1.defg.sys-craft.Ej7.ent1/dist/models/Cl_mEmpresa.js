export default class Cl_mEmpresa {
    constructor() {
        this.totalMontoAdicional = 0;
        this.mayorSueldo = 0;
        this.personaMayorSueldo = '';
    }
    procesarPersona(p) {
        this.totalMontoAdicional += p.calcularAumento();
        if (p.sueldo > this.mayorSueldo) {
            this.mayorSueldo = p.sueldo;
            this.personaMayorSueldo = p.nombre;
        }
    }
}
get;
totalMonto();
number;
{
    return this.totalMontoAdicional;
}
get;
cedulaMayorSueldo();
string;
{
    return this.personaMayorSueldo ? this.personaMayorSueldo.cedula : "---";
}
get;
nombreMayorSueldo();
string;
{
    return this.personaMayorSueldo ? this.personaMayorSueldo.nombre : "---";
}
get;
sueldoMayor();
number;
{
    return this.personaMayorSueldo ? this.personaMayorSueldo.sueldo : 0;
}
