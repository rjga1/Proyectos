import Cl_vGeneral from "./Cl_vGeneral.js";

export default class Cl_vJugadores extends Cl_vGeneral {
    private inNumero: HTMLInputElement;
    private inBateos: HTMLInputElement;
    private inVeces: HTMLInputElement;
    private lblTipo: HTMLElement;
    private btCancelar: HTMLElement;

    constructor() {
        super({ formName: "jugadoresForm" });
        this.lblTipo = this.crearHTMLElement({ elementName: "lblTipo" });
        this.inNumero = this.crearHTMLInputElement({ elementName: "inNumero" });
        this.inBateos = this.crearHTMLInputElement({
        elementName: "inBateos",
        });
        this.inVeces = this.crearHTMLInputElement({
        elementName: "inVeces",
        });
        this.btCancelar = this.crearHTMLButtonElement({
        elementName: "btCancelar",
        onclick: () => {
            this.show({ ver: false });
            this.controlador?.vista.show();
        },
        });
    }
    get numero(): number {
        return +this.inNumero.value;
    }
    get bateos(): number {
        return +this.inBateos.value;
    }
    get veces(): number {
        return +this.inVeces.value;
    }
    show({
        ver = true,
        nombreTipo = "",
    }: {
        ver?: boolean;
        nombreTipo?: string;
    }): void {
        super.show({ ver });
        this.lblTipo.innerHTML = nombreTipo;
        this.inNumero.value = "";
        this.inBateos.value = "";
        this.inVeces.value = "";
        this.inNumero.focus();
    }
}
