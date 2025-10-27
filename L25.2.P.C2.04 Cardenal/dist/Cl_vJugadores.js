import Cl_vGeneral from "./Cl_vGeneral.js";
export default class Cl_vJugadores extends Cl_vGeneral {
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
                var _a;
                this.show({ ver: false });
                (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.vista.show();
            },
        });
    }
    get numero() {
        return +this.inNumero.value;
    }
    get bateos() {
        return +this.inBateos.value;
    }
    get veces() {
        return +this.inVeces.value;
    }
    show({ ver = true, nombreTipo = "", }) {
        super.show({ ver });
        this.lblTipo.innerHTML = nombreTipo;
        this.inNumero.value = "";
        this.inBateos.value = "";
        this.inVeces.value = "";
        this.inNumero.focus();
    }
}
