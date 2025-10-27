import Cl_mJugadores from "./Cl_mJugadores.js";
export default class Cl_mImportados extends Cl_mJugadores {
    private _mAnual: number = 0;
    constructor({numero = 0, bateos = 0, veces = 0, mAnual = 0}) {
        super({numero, bateos, veces});
        this.mAnual = mAnual;
    }
    set mAnual(ma:number){
        this._mAnual = +ma;
    }
    get mAnual():number {
        return this._mAnual;
    }
    bonificacion():number {
        return this.average() * 10 * 2;
    }
    montoMensual():number {
        return (this.mAnual / 12) + this.bonificacion();
    }
    toJSON() {
        return {
            ...super.toJSON(),
            mAnual: this.mAnual,
            tipo: "Importado",
        }
    }
}        