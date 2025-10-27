import Cl_vJugadores from "./Cl_vJugadores.js";
export default class Cl_vCriollos extends Cl_vJugadores {
    constructor() {
        super();
        this.divInMensualidad = this.crearHTMLElement({ elementName: "divInMensualidad" });
        this.inMensualidad = this.crearHTMLInputElement({ elementName: "inMensualidad" });
        this.btAceptar = this.crearHTMLButtonElement({
            elementName: "btAceptarCriollos",
            onclick: () => {
                var _a;
                return (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.procesarCriollos({
                    numero: this.numero,
                    bateos: this.bateos,
                    veces: this.veces,
                    mensualidad: this.mensualidad
                });
            },
        });
    }
    get mensualidad() {
        return +this.inMensualidad.value;
    }
    show({ ver = true } = { ver: true }) {
        super.show({ ver, nombreTipo: "Criollos" });
        this.inMensualidad.value = "";
        this.divInMensualidad.hidden = ver === false;
        this.btAceptar.hidden = ver === false;
    }
}
