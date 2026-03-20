export default class Cl_mPersona {
  private _nombre: string = "";
  private _tipo: string=''
  private _sueldo: number = 0;
  private _cedula: string = "";

  constructor(nombre: string, tipo: string, sueldo: number, cedula: string) {
    this.nombre = nombre;
    this.tipo = tipo;
    this.sueldo = sueldo;
    this.cedula = cedula;
  }
  set nombre(nombre: string) {
    this._nombre = nombre;
  }
  get nombre(): string {
    return this._nombre;
  }
  set tipo(tipo: string) {
    this._tipo = tipo;
  }
  get tipo(): string {
    return this._tipo;
  }
  set sueldo(sueldo: number) {
    this._sueldo = sueldo;
  }
  get sueldo(): number {
    return this._sueldo;
  }
  set cedula(cedula: string) {
    this._cedula = cedula;
  }

  get cedula(): string {
    return this._cedula;
  }

  calcularAumento(): number {
    if (this.tipo == "o") {
      return this.sueldo * 0.2;
    } else {
      if (this.tipo == "a") {
        return this.sueldo * 0.1;
      } else {
        return 0;
      }
    }
  }
}
