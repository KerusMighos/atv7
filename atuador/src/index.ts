import { createMqttListener } from "./MqttListener";
import type { AtuadorConfig } from "./types";
import { env } from "bun";

if( !env.ATUADOR_CONFIG ) {
    throw new Error("ATUADOR_CONFIG is not defined");
}

const atuadorConfig: AtuadorConfig = JSON.parse(env.ATUADOR_CONFIG);


let poderAtual: number = atuadorConfig.initAtuadorPower;



createMqttListener({ hostname: atuadorConfig.hostname }, (message) => {

    if (message.atuadorName === atuadorConfig.atuadorName) {
        console.log(`🔄 Atualizando poder para: ${message.power}`);
        poderAtual = message.power;
    }


});



setInterval(() => {
    console.log(`📊Poder atual: ${poderAtual}`);
}, 10_000);