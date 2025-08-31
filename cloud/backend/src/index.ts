import { repository } from "./database/Repository";
import { createMqttListener, type MqttListener } from "./MqttListener";
import { server } from "./elysia/server";
import type { LeituraSensorGateway, LogSegurancaGateway } from "@shared";

const mqttListener: MqttListener = (gatewayMessage) => {

    console.log(`Recebido MQTT: ${gatewayMessage.uuid.slice(0, 8)}`
        + ` --> Leituras: ${gatewayMessage.leituras.length} / Logs: ${gatewayMessage.logsSeguranca.length}`);


    const leituras: LeituraSensorGateway[] = gatewayMessage.leituras.map(l => ({
        ...l,
        gatewayName: gatewayMessage.gatewayName
    }));

    const logs: LogSegurancaGateway[] = gatewayMessage.logsSeguranca.map(l => ({
        ...l,
        gatewayName: gatewayMessage.gatewayName
    }));

    repository.insertLeiturasGateway(leituras);
    repository.insertLogsSegurancaGateway(logs);

};

createMqttListener({ hostname: 'mosquitto' }, mqttListener);

server.listen(3000, () => {
    console.log("Servidor Elysia rodando na porta 3000");
});