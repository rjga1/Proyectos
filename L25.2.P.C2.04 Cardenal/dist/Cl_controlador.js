import Cl_mCriollos from "./Cl_mCriollos.js";
import Cl_mImportados from "./Cl_mImportados.js";
export default class Cl_controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    procesarCriollos(data) {
        const mCriollo = new Cl_mCriollos({
            numero: data.numero,
            bateos: data.bateos,
            veces: data.veces,
            mensualidad: data.mensualidad,
        });
        this.modelo.procesarJugadores(mCriollo);
        this.reportarJugador({ mJugador: mCriollo });
    }
    procesarImportados(data) {
        const mImportado = new Cl_mImportados({
            numero: data.numero,
            bateos: data.bateos,
            veces: data.veces,
            mAnual: data.mAnual,
        });
        this.modelo.procesarJugadores(mImportado);
        this.reportarJugador({ mJugador: mImportado });
    }
    reportarJugador({ mJugador }) {
        this.vista.reportarJugador({
            dataJugador: mJugador.toJSON(),
            promedioIngresoImportadosMes: this.modelo.promedioIngresoImpMes(),
            contImportados: this.modelo.cantJugadoresImportados(),
            totalPagado: this.modelo.totalPagadoMesJugadores(),
            bonoConsistencia: this.modelo.jugadoresBonoConsistencia(),
        });
        this.vista.show();
    }
}
