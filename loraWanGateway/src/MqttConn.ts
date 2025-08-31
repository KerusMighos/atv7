import { connect } from "mqtt";
import type { TopicNames, GatewayMessage } from "@shared";

interface Conn {
    sendMessage(message: GatewayMessage): void;
}

interface ConnConfig {
    hostname: string;
}

const topicName: TopicNames = "GatewayMessage";

export const createMqttConn = async (config: ConnConfig): Promise<Conn> => {

    const client = connect(`mqtt://${config.hostname}:1883`);

    return {
        sendMessage: (message: GatewayMessage) => {
            client.publish(topicName, JSON.stringify(message));
        }
    };
}
