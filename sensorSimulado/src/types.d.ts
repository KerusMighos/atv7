import { TipoSensor, type LeituraSensor } from '@shared/LeituraSensor'


export interface Conn {

    sendLeitura(leitura: LeituraSensor): void;

}

export interface ConnConfig {

    hostname: string;
    hmacSecret?: string;

}

export interface SensorConfig {
    nomeSensor: string;
    tipoSensor: TipoSensor;

    min: number;
    max: number;
    variacao: number;
}


