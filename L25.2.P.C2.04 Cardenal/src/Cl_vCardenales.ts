import Cl_vCriollos from "./Cl_vCriollos.js";
import Cl_vImportados from "./Cl_vImportados.js";
import Cl_vGeneral from "./Cl_vGeneral.js";
import Cl_controlador from "./Cl_controlador.js";

interface iJugador {
  numero: number;
  bateos: number;
  veces: number;
  average: number;
  bonificacion: number;
  mensualidad?: number;
  mAnual?: number;
  montoMensual: number;
  tipo?: string;
}

export default class Cl_vCardenales extends Cl_vGeneral {
  private _vCriollos: Cl_vCriollos;
  private _vImportados: Cl_vImportados;
  private dataJugadores: HTMLElement;
  private lblTotalPagado: HTMLElement;
  private lblPromedioImportados: HTMLElement;
  private lblContImportados: HTMLElement;
  private lblBonoConsistencia: HTMLElement;
  private btAgregarCriollo: HTMLElement;
  private btAgregarImportado: HTMLElement;

  constructor() {
    super({ formName: "mainForm" });
    this._vCriollos = new Cl_vCriollos();
    this._vImportados = new Cl_vImportados();

    this.dataJugadores = this.crearHTMLElement({ elementName: "dataJugadores" });
    this.lblTotalPagado = this.crearHTMLElement({ elementName: "lblTotalPagado" });
    this.lblPromedioImportados = this.crearHTMLElement({
      elementName: "lblPromedioMontoPagadoImportados",
    });
    this.lblContImportados = this.crearHTMLElement({
      elementName: "lblContImportados",
    });
    this.lblBonoConsistencia = this.crearHTMLElement({
      elementName: "lblBonoConsistencia",
    });

    this.btAgregarCriollo = this.crearHTMLButtonElement({
      elementName: "btAgregarCriollo",
      onclick: () => {
        this.show({ ver: false });
        this.vCriollos.show();
      },
    });
    this.btAgregarImportado = this.crearHTMLButtonElement({
      elementName: "btAgregarImportado",
      onclick: () => {
        this.show({ ver: false });
        this.vImportados.show();
      },
    });

    this.dataJugadores.innerHTML = "";
    this.vCriollos.show({ ver: false });
    this.vImportados.show({ ver: false });
  }

  set controlador(controlador: Cl_controlador) {
    super.controlador = controlador;
    this.vCriollos.controlador = controlador;
    this.vImportados.controlador = controlador;
  }

  get vCriollos() {
    return this._vCriollos;
  }
  get vImportados() {
    return this._vImportados;
  }

  reportarJugador({
    dataJugador,
    promedioIngresoImportadosMes,
    contImportados,
    totalPagado,
    bonoConsistencia,
  }: {
    dataJugador: iJugador;
    promedioIngresoImportadosMes: number;
    contImportados: number;
    totalPagado: number;
    bonoConsistencia: number;
  }): void {
    this.dataJugadores.innerHTML += `
      <tr>
        <td class="colNumber">${dataJugador.numero}</td>
        <td class="colString">${dataJugador.tipo}</td>
        <td class="colNumber">${dataJugador.bateos}</td>
        <td class="colNumber">${dataJugador.veces}</td>
        <td class="colNumber">${dataJugador.mensualidad ? dataJugador.mensualidad : "--"}</td>
        <td class="colNumber">${dataJugador.mAnual ? dataJugador.mAnual : "--"}</td>
        <td class="colNumber">${dataJugador.average.toFixed(3)}</td>
        <td class="colNumber">${dataJugador.bonificacion.toFixed(2)}</td>
        <td class="colNumber">${dataJugador.montoMensual.toFixed(2)}</td>
      </tr>
    `;
    this.lblTotalPagado.innerHTML = totalPagado.toFixed(2);
    this.lblPromedioImportados.innerHTML = promedioIngresoImportadosMes.toFixed(2);
    this.lblContImportados.innerHTML = String(contImportados);
    this.lblBonoConsistencia.innerHTML = bonoConsistencia.toString();
  }

  show({ ver = true }: { ver?: boolean } = { ver: true }) {
    super.show({ ver });
    if (ver) {
      this.vCriollos.show({ ver: false });
      this.vImportados.show({ ver: false });
    }
  }
}
