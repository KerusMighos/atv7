
import type { LoraWanMessage, LeituraSensor } from "@shared"

export interface SignedLeituraSensor {
    signed: boolean;
    leitura: LeituraSensor;
}


export type LoraWanListener = (leitura: SignedLeituraSensor) => void;

export interface GatewayConfig {
    hmacSecret?: string;
}
