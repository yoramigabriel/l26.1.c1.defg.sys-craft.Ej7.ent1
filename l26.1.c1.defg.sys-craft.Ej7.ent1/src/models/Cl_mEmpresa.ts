import Cl_mPersona from "./Cl_mPersona"

export default class Cl_mEmpresa {
    private totalMontoAdicional: number = 0;
    mayorSueldo:number=0
    private personaMayorSueldo:string=''
    
    procesarPersona(p: Cl_mPersona): void {
        this.totalMontoAdicional += p.calcularAumento();
        if (p.sueldo>this.mayorSueldo){
            this.mayorSueldo=p.sueldo
            this.personaMayorSueldo=p.nombre
        }
        }
    }
    
    get totalMonto(): number {  
        return this.totalMontoAdicional;
    }
    
    get cedulaMayorSueldo(): string {
        return this.personaMayorSueldo ? this.personaMayorSueldo.cedula : "---";
    }
    
    get nombreMayorSueldo(): string {
        return this.personaMayorSueldo ? this.personaMayorSueldo.nombre : "---";
    }
    
    get sueldoMayor(): number {
        return this.personaMayorSueldo ? this.personaMayorSueldo.sueldo : 0;
    }
}