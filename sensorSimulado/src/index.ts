import type { ConnConfig, SensorConfig } from "./types";
import { env } from "bun";
import SensorSimulado from "./SensorSimulado";
import { createHash } from 'crypto'

import { createLoRaWanConn } from "./LoRaWanConn";

const sensorConfig: SensorConfig = JSON.parse(env.SENSOR_CONFIG || '{}');
const connConfig: ConnConfig = JSON.parse(env.CONN_CONFIG || '{}');

if (!connConfig.hostname) {
    throw new Error("Conn hostname is not defined");
}

const sensor = new SensorSimulado(sensorConfig);

const conn = await createLoRaWanConn(connConfig);

setInterval(() => {
    const leitura = sensor.lerValor();

    console.log(`Enviando Lora: ${leitura.uuid.slice(0,8)}`);

    conn.sendLeitura(leitura);
}, 1000);
