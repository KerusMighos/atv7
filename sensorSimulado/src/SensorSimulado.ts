import type { SensorConfig } from "./types";
import type { LeituraSensor, TipoSensor } from "@shared";
import { randomUUID } from 'crypto';

class SensorSimulado {

    private nomeSensor: string;
    private tipoSensor: TipoSensor;

    private valorAtual: number;
    private min: number;
    private max: number;
    private variacao: number;

    constructor(config: SensorConfig) {
        this.nomeSensor = config.nomeSensor;
        this.tipoSensor = config.tipoSensor;
        this.min = config.min;
        this.max = config.max;
        this.variacao = config.variacao;
        this.valorAtual = this._random(config.min, config.max);
    }

    private _random(min: number, max: number): number {
        return Math.random() * (max - min) + min;
    }

    public lerValor(): LeituraSensor {
        const delta = this._random(-this.variacao, this.variacao);

        let novoValor = this.valorAtual + delta;

        // Limita o valor ao intervalo permitido
        novoValor = Math.min(this.max, Math.max(this.min, novoValor));

        this.valorAtual = novoValor;

        return {
            uuid: randomUUID(),
            nomeSensor: this.nomeSensor,
            tipoSensor: this.tipoSensor,
            valor: parseFloat(novoValor.toFixed(2)),
            timestampISO: (new Date()).toISOString()
        };
    }

}

export default SensorSimulado;