import Cl_vJugadores from "./Cl_vJugadores.js";

interface iImportado {
  numero: number;
  bateos: number;
  veces: number;
  mAnual?: number;
}

export default class Cl_vImportado extends Cl_vJugadores {
  private divInMAnual: HTMLElement;
  private inMAnual: HTMLInputElement;
  private btAceptar: HTMLElement;
  constructor() {
    super();
    this.divInMAnual = this.crearHTMLElement({ elementName: "divInMAnual" });
    this.inMAnual = this.crearHTMLInputElement({ elementName: "inMAnual" });
    this.btAceptar = this.crearHTMLButtonElement({
      elementName: "btAceptarImportado",
      onclick: () => this.controlador?.procesarImportados({
        numero: this.numero,
        bateos: this.bateos,
        veces: this.veces,
        mAnual: this.mAnual
      }),
    });
  }
  get mAnual(): number {
    return +this.inMAnual.value;
  }
  show({ ver = true }: { ver?: boolean } = { ver: true }) {
    super.show({ ver, nombreTipo: "Importado" });
    this.inMAnual.value = "";
    this.divInMAnual.hidden = ver === false;
    this.btAceptar.hidden = ver === false;
  }
}
export { iImportado };