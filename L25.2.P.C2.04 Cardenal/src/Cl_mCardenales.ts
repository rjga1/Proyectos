import Cl_mJugadores from "./Cl_mJugadores.js";
import Cl_mImportados from "./Cl_mImportados.js";
import Cl_mCriollos from "./Cl_mCriollos.js";

export default class Cl_mCardenales { 
    public contImportados: number = 0;
    public acumIngresoImportadosMensual: number = 0;
    public acumIngresoMensualJugadores: number = 0;
    public contBonoConsistencia: number = 0;
    constructor() {
        this.contImportados = 0;
        this.acumIngresoImportadosMensual = 0;
        this.contBonoConsistencia = 0;
    }
    procesarJugadores(jugadores: Cl_mJugadores): void{
        this.acumIngresoMensualJugadores += jugadores.montoMensual();

        if(jugadores instanceof Cl_mImportados) {
          this.contImportados++;
            this.acumIngresoImportadosMensual += jugadores.montoMensual();
        }
        if(jugadores instanceof Cl_mCriollos) {
            if(jugadores.bonoConsistencia() > 0) {
                // Mientras el bono sea mayor que 0,  lo contara
                this.contBonoConsistencia++;
            }
        }
    }
    promedioIngresoImpMes(): number {
        if(this.contImportados > 0) {
            return this.acumIngresoImportadosMensual / this.contImportados;
        }
        else return 0
    }
    cantJugadoresImportados():number {
        return this.contImportados;
    }        
    totalPagadoMesJugadores():number {
        return this.acumIngresoMensualJugadores;
    }
    jugadoresBonoConsistencia():number {
        return this.contBonoConsistencia;
    }
}