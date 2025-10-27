import Cl_vJugadores from "./Cl_vJugadores.js";

interface iCriollos {
  numero: number;
  bateos: number;
  veces: number;
  mensualidad: number;
}

export default class Cl_vCriollos extends Cl_vJugadores {
  private divInMensualidad: HTMLElement;
  private inMensualidad: HTMLInputElement;
  private btAceptar: HTMLElement;
  constructor() {
    super();
    this.divInMensualidad = this.crearHTMLElement({ elementName: "divInMensualidad" });
    this.inMensualidad = this.crearHTMLInputElement({ elementName: "inMensualidad" });
    this.btAceptar = this.crearHTMLButtonElement({
      elementName: "btAceptarCriollos",
      onclick: () => this.controlador?.procesarCriollos({
        numero: this.numero,
        bateos: this.bateos,
        veces: this.veces,
        mensualidad: this.mensualidad
      }),
    });
  }
  get mensualidad(): number {
    return +this.inMensualidad.value;
  }
  show({ ver = true }: { ver?: boolean } = { ver: true }) {
    super.show({ ver, nombreTipo: "Criollos" });
    this.inMensualidad.value = "";
    this.divInMensualidad.hidden = ver === false;
    this.btAceptar.hidden = ver === false;
  }
}
export { iCriollos };