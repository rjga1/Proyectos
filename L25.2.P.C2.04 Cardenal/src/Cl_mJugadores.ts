/* Los Cardenales de Lara contratan a sus jugadores de manera que la consideración de su rendimiento al bateo es determinante para los honorarios respectivos. El equipo calcula el rendimiento del jugador, dividiendo la cantidad de bateos efectivos entre las veces al bate y multiplica por mil, lo que da el average del jugador. Para los jugadores criollos se les asigna una mensualidad fija más una bonificación de $5 que se multiplica por el average; los importados se contratan por un monto anual y, como bono mensual, el doble del average se multiplica por $10 para su pago. Realice un programa que procese estos datos y muestre lo siguiente: Por cada jugador el monto a Pagar mensual, y por el equipo el monto promedio que paga mensual a los importados.
 */
export default class Cl_mJugadores {
    private _numero: number = 0;
    private _bateos: number = 0;
    private _veces: number = 0;
    constructor({numero = 0, bateos = 0, veces = 0}) {
        this.numero = numero;
        this.bateos = bateos;
        this.veces = veces;
    }
    set numero(n:number){
        this._numero = +n;
    }
    get numero():number {
        return this._numero;
    }
    set bateos(b:number){
        this._bateos = +b;
    }
    get bateos():number {
        return this._bateos;
    }
    set veces(v:number){
        this._veces = +v;
    }
    get veces():number {
        return this._veces;
    }
    average():number {
        return (this.bateos / this.veces) * 1000;
    }
    bonificacion():number {
        return 0;
    }
    montoMensual():number {
        return 0
    }
toJSON() {
    return {
        numero: this.numero,
        bateos: this.bateos,
        veces: this.veces,
        average: this.average(),
        bonificacion: this.bonificacion(),
        montoMensual: this.montoMensual(),
    }
}
}    
