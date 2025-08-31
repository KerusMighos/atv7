export type TipoSensor = "temperatura" | "umidade" | "pressao";

export interface LeituraSensor {

    uuid: string;

    nomeSensor: string;
    valor: number;
    tipoSensor: TipoSensor;
    timestampISO: string;

}




