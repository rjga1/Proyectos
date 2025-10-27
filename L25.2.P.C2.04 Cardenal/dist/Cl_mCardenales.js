import Cl_mImportados from "./Cl_mImportados.js";
import Cl_mCriollos from "./Cl_mCriollos.js";
export default class Cl_mCardenales {
    constructor() {
        this.contImportados = 0;
        this.acumIngresoImportadosMensual = 0;
        this.acumIngresoMensualJugadores = 0;
        this.contBonoConsistencia = 0;
        this.contImportados = 0;
        this.acumIngresoImportadosMensual = 0;
        this.contBonoConsistencia = 0;
    }
    procesarJugadores(jugadores) {
        this.acumIngresoMensualJugadores += jugadores.montoMensual();
        if (jugadores instanceof Cl_mImportados) {
            this.contImportados++;
            this.acumIngresoImportadosMensual += jugadores.montoMensual();
        }
        if (jugadores instanceof Cl_mCriollos) {
            if (jugadores.bonoConsistencia() > 0) {
                // Mientras el bono sea mayor que 0,  lo contara
                this.contBonoConsistencia++;
            }
        }
    }
    promedioIngresoImpMes() {
        if (this.contImportados > 0) {
            return this.acumIngresoImportadosMensual / this.contImportados;
        }
        else
            return 0;
    }
    cantJugadoresImportados() {
        return this.contImportados;
    }
    totalPagadoMesJugadores() {
        return this.acumIngresoMensualJugadores;
    }
    jugadoresBonoConsistencia() {
        return this.contBonoConsistencia;
    }
}
