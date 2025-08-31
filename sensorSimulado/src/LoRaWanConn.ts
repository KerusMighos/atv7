
import { createHmac } from "crypto";
import type { Conn, ConnConfig } from "./types";
import dgram from "dgram";
import type { LeituraSensor, LoraWanMessage } from "@shared";



export const createLoRaWanConn = async (config: ConnConfig): Promise<Conn> => {
    const socket = dgram.createSocket('udp4');

    if (config.hmacSecret) {
        console.log("Conexão LoraWan criada com HMAC");
    } else {
        console.log("Conexão LoraWan criada sem HMAC");
    }
    
    return {
        sendLeitura: (leitura: LeituraSensor) => {

            let leituraString = JSON.stringify(leitura);
            
            let leituraBase64 = Buffer.from(leituraString).toString('base64');

            let assinatura: string | undefined;

            if (config.hmacSecret) {
                assinatura = createHmac('sha256', config.hmacSecret)
                    .update(leituraBase64)
                    .digest('hex');
            }

            const payload: LoraWanMessage = {
                leituraBase64,
                assinatura
            };

            // console.log("LoraGateway > LeituraString: ", leituraString);

            // console.log("LoraGateway > Payload: ",
            //     JSON.stringify(payload, null, 2)
            // );

            const payloadString = JSON.stringify(payload);

            socket.send(Buffer.from(payloadString), 5555, config.hostname, (error) => {
                if (error) {
                    console.error("Error sending message:", error);
                }
            });
        }
    };
};
