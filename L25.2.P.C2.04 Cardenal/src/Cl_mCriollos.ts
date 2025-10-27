import Cl_mJugadores from "./Cl_mJugadores.js";

export default class Cl_mCriollos extends Cl_mJugadores {
    private _mensualidad: number = 0;
    constructor({numero = 0, bateos = 0, veces = 0, mensualidad = 0}) {
        super({numero, bateos, veces});
        this.mensualidad = mensualidad;
    }
    set mensualidad(mf:number){
        this._mensualidad = +mf;
    }
    get mensualidad():number {
        return this._mensualidad;
    }
    bonoConsistencia():number {
        if(this.average() > 450) {
            return 1000
        }
        else return 0
    }
    bonificacion():number {
        return this.average() * 5;
    }
    montoMensual():number {
        return this.mensualidad + this.bonificacion() + this.bonoConsistencia();
    }
    toJSON() {
        return {
            ...super.toJSON(),
            mensualidad: this.mensualidad,
            tipo: "Criollo",
        }
    }

}
