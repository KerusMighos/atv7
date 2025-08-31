import type { LeituraSensor } from "./LeituraSensor";


export interface LeituraSensorGateway extends LeituraSensor {
    gatewayName: string;
}


export interface LogSegurancaGateway extends LogSeguranca {
    gatewayName: string;
}


export interface LogSeguranca {

    uuid: string;

    timestampISO: string;

    leituraNaoAutenticada: LeituraSensor;

}

export interface GatewayMessage {

    uuid: string;

    gatewayName: string;
    
    timestampISO: string;

    leituras: LeituraSensor[];

    logsSeguranca: LogSeguranca[];

}