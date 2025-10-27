import Cl_mJugadores from "./Cl_mJugadores.js";
export default class Cl_mImportados extends Cl_mJugadores {
    constructor({ numero = 0, bateos = 0, veces = 0, mAnual = 0 }) {
        super({ numero, bateos, veces });
        this._mAnual = 0;
        this.mAnual = mAnual;
    }
    set mAnual(ma) {
        this._mAnual = +ma;
    }
    get mAnual() {
        return this._mAnual;
    }
    bonificacion() {
        return this.average() * 10 * 2;
    }
    montoMensual() {
        return (this.mAnual / 12) + this.bonificacion();
    }
    toJSON() {
        return Object.assign(Object.assign({}, super.toJSON()), { mAnual: this.mAnual, tipo: "Importado" });
    }
}
