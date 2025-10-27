import Cl_mCardenales from "./Cl_mCardenales.js";
import Cl_controlador from "./Cl_controlador.js";
import Cl_vCardenales from "./Cl_vCardenales.js";
import { criollos, importados } from "./_data.js";
export default class Cl_index {
    constructor() {
        // 1. Instanciar la Vista Principal
        const vista = new Cl_vCardenales();
        // 2. Instanciar el Modelo Principal (Procesador)
        const modelo = new Cl_mCardenales();
        // 3. Instanciar el Controlador, pasándole el Modelo y la Vista
        this.controlador = new Cl_controlador(modelo, vista);
        // 4. Asignar el controlador a la vista para la comunicación
        vista.controlador = this.controlador;
        // Cargar los datos de prueba iniciales
        this.iniciarData();
    }
    iniciarData() {
        this.controlador.procesarCriollos(criollos[0]);
        this.controlador.procesarCriollos(criollos[1]);
        this.controlador.procesarCriollos(criollos[2]);
        this.controlador.procesarCriollos(criollos[3]);
        this.controlador.procesarImportados(importados[0]);
        this.controlador.procesarImportados(importados[1]);
        this.controlador.procesarImportados(importados[2]);
        this.controlador.procesarImportados(importados[3]);
    }
}
