import Cl_mCardenales from "./Cl_mCardenales.js";
import Cl_mCriollos from "./Cl_mCriollos.js";
import Cl_mImportados from "./Cl_mImportados.js";
import Cl_mJugadores from "./Cl_mJugadores.js";
import Cl_vCardenales from "./Cl_vCardenales.js";
import { iCriollos } from "./Cl_vCriollos.js";
import { iImportado } from "./Cl_vImportados.js";

export default class Cl_controlador {
  public modelo: Cl_mCardenales;
  public vista: Cl_vCardenales;

  constructor(modelo: Cl_mCardenales, vista: Cl_vCardenales) {
    this.modelo = modelo;
    this.vista = vista;
  }

    procesarCriollos(data: iCriollos) {
        const mCriollo = new Cl_mCriollos({
        numero: data.numero,
        bateos: data.bateos,
        veces: data.veces,
        mensualidad: data.mensualidad,
        });
        this.modelo.procesarJugadores(mCriollo);
        this.reportarJugador({ mJugador: mCriollo });
    }
  procesarImportados(data: iImportado) {
    const mImportado = new Cl_mImportados({
      numero: data.numero,
      bateos: data.bateos,
      veces: data.veces,
      mAnual: data.mAnual,
    });
    this.modelo.procesarJugadores(mImportado);
    this.reportarJugador({ mJugador: mImportado });
  }

  reportarJugador({ mJugador }: { mJugador: Cl_mJugadores }) {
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
