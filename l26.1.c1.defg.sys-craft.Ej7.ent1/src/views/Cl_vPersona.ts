export default class Cl_vPersona {
    inNombre: HTMLInputElement;
    inTipo: HTMLInputElement;
    inSueldo: HTMLInputElement;
    btCancelar: any;
    btAceptar: any;
    vista: HTMLElement;
    inCedula: HTMLInputElement;
    constructor(){
        this.vista = document.getElementById("persona") as HTMLElement;
        this.inNombre = document.getElementById("persona_inNombre") as HTMLInputElement;
        this.inTipo = document.getElementById("persona_inTipo") as HTMLInputElement;
        this.inSueldo = document.getElementById("persona_inSueldo") as HTMLInputElement;
        this.inCedula = document.getElementById("persona_inCedula") as HTMLInputElement;
        this.btCancelar = document.getElementById("persona_btCancelar");
        this.btAceptar = document.getElementById("persona_btAceptar");
        this.mostrar();
    }

get nombre(): string {
    return this.inNombre.value;
}
get tipo(): string {
    return this.inTipo.value
}
get sueldo(): number {
    return +this.inSueldo.value;
}

get cedula(): string {
    return this.inCedula.value;
}
mostrar(): void {
    if (this.vista === null) return;
    this.vista.hidden = false;
}
ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
}


}
