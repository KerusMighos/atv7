import { createGateway } from './LoraWanGateway';
import { createMqttConn } from './MqttConn';
import type { LoraWanListener } from './types';
import { env } from 'bun';
import type { LeituraSensor, LogSeguranca, GatewayMessage } from '@shared';
import { randomUUIDv7 } from 'bun';

const GATEWAY_HMAC_SECRET = env.GATEWAY_HMAC_SECRET;
const GATEWAY_NAME = env.GATEWAY_NAME;

if (!GATEWAY_NAME) {
	throw new Error("GATEWAY_NAME is not defined");
}

const mqttConn = await createMqttConn({
	hostname: 'mosquitto'
});

const leiturasBuffer: LeituraSensor[] = [];
const logsSegurancaBuffer: LogSeguranca[] = [];


const listener: LoraWanListener = (message) => {

	// console.log("Index > Message: ", 
	// 	JSON.stringify(message, null, 2)
	// )

	if (message.signed) {

		leiturasBuffer.push(message.leitura);

	} else {

		logsSegurancaBuffer.push({
			uuid: randomUUIDv7(),
			timestampISO: (new Date()).toISOString(),
			leituraNaoAutenticada: message.leitura
		});

	}

	console.log(`Recebido Lora: ${message.leitura.uuid.slice(0, 8)}`
		, GATEWAY_HMAC_SECRET ? `--> ${message.signed ? 'Assinado' : 'Não Assinado'}` : '');

	// console.log(`Enviando MQTT: ${gatewayMessage.uuid.slice(0, 8)}`
	// 	, GATEWAY_HMAC_SECRET ? `--> ${gatewayMessage.kind}` : '');
	// mqttConn.sendMessage(gatewayMessage);
};


const interval = setInterval(() => {

	if (leiturasBuffer.length > 0 || logsSegurancaBuffer.length > 0) {

		const gatewayMessage: GatewayMessage = {
			uuid: randomUUIDv7(),
			timestampISO: (new Date()).toISOString(),
			gatewayName: GATEWAY_NAME,
			leituras: [...leiturasBuffer],
			logsSeguranca: [...logsSegurancaBuffer]
		};

		leiturasBuffer.length = 0;
		logsSegurancaBuffer.length = 0;

		console.log(`Enviando MQTT: ${gatewayMessage.uuid.slice(0, 8)}`
			+ ` --> Leituras: ${gatewayMessage.leituras.length} / Logs: ${gatewayMessage.logsSeguranca.length}`);

		mqttConn.sendMessage(gatewayMessage);
	}

}, 5000)


createGateway({
	hmacSecret: GATEWAY_HMAC_SECRET
}, listener);

