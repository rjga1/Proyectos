import Cl_vJugadores from "./Cl_vJugadores.js";
export default class Cl_vImportado extends Cl_vJugadores {
    constructor() {
        super();
        this.divInMAnual = this.crearHTMLElement({ elementName: "divInMAnual" });
        this.inMAnual = this.crearHTMLInputElement({ elementName: "inMAnual" });
        this.btAceptar = this.crearHTMLButtonElement({
            elementName: "btAceptarImportado",
            onclick: () => {
                var _a;
                return (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.procesarImportados({
                    numero: this.numero,
                    bateos: this.bateos,
                    veces: this.veces,
                    mAnual: this.mAnual
                });
            },
        });
    }
    get mAnual() {
        return +this.inMAnual.value;
    }
    show({ ver = true } = { ver: true }) {
        super.show({ ver, nombreTipo: "Importado" });
        this.inMAnual.value = "";
        this.divInMAnual.hidden = ver === false;
        this.btAceptar.hidden = ver === false;
    }
}
