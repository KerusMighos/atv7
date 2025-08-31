import { connect } from 'mqtt'
import type { AtuadorPowerUpdateMessage, GatewayMessage, TopicNames } from "@shared";


export type MqttListener = (message: AtuadorPowerUpdateMessage) => void;


export interface MqttConfig {
    hostname: string;
}

const topicName: TopicNames = "AtuadorPowerUpdate"

export const createMqttListener = (config: MqttConfig, listener: MqttListener): void => {

    const client = connect(`mqtt://${config.hostname}:1883`)

    client.on('message', (topic, message) => {
        listener(JSON.parse(message.toString()))
    })

    client.on('connect', () => {
        console.log('✅ Conectado ao broker MQTT');

        client.subscribe(topicName, { qos: 1 }, (err) => {
            if (err) {
                console.error('❌ Erro ao subscrever:', err);
            } else {
                console.log(`📡 Subscrito no tópico: ${topicName}`);
            }
        })

    })
};
