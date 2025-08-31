import dgram from 'dgram';
import type { GatewayConfig, LoraWanListener, SignedLeituraSensor } from './types';
import { createHmac, Sign } from 'crypto';
import type { LeituraSensor, LoraWanMessage } from '@shared';


export const createGateway = (config: GatewayConfig, listener: LoraWanListener) => {

    const server = dgram.createSocket('udp4');

    server.on('message', (payload, rinfo) => {

        const message: LoraWanMessage = JSON.parse(payload.toString());

        let signed: boolean = true;

        // Se hmac estiver configurado
        if (config.hmacSecret) {

            // Verifica a assinatura HMAC
            const assinatura_calculada = createHmac('sha256', config.hmacSecret)
                .update(message.leituraBase64)
                .digest('hex');

            if (assinatura_calculada !== message.assinatura) {
                signed = false;
            }

        }

        const leituraString = Buffer.from(message.leituraBase64, 'base64').toString('utf-8');

        const leitura: LeituraSensor = JSON.parse(leituraString);

        const signedLeitura: SignedLeituraSensor = {
            signed,
            leitura
        };

        // console.log("LoraGateway > LeituraString: ",
        //     JSON.stringify(leituraString, null, 2)
        // );

        // console.log("LorawanGateway > Payload: ",
        //     JSON.stringify(message, null, 2)
        // );

        listener(signedLeitura);
    });

    server.on('listening', () => {

        if (config.hmacSecret) {
            console.log("Gateway LoraWan iniciado com HMAC");
        } else {
            console.log("Gateway LoraWan iniciado sem HMAC");
        }

    });

    server.bind(5555);
}










