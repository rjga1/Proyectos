import Cl_mJugadores from "./Cl_mJugadores.js";
export default class Cl_mCriollos extends Cl_mJugadores {
    constructor({ numero = 0, bateos = 0, veces = 0, mensualidad = 0 }) {
        super({ numero, bateos, veces });
        this._mensualidad = 0;
        this.mensualidad = mensualidad;
    }
    set mensualidad(mf) {
        this._mensualidad = +mf;
    }
    get mensualidad() {
        return this._mensualidad;
    }
    bonoConsistencia() {
        if (this.average() > 450) {
            return 1000;
        }
        else
            return 0;
    }
    bonificacion() {
        return this.average() * 5;
    }
    montoMensual() {
        return this.mensualidad + this.bonificacion() + this.bonoConsistencia();
    }
    toJSON() {
        return Object.assign(Object.assign({}, super.toJSON()), { mensualidad: this.mensualidad, tipo: "Criollo" });
    }
}
