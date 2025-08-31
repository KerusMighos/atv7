import type { AtuadorConfig } from "./types";
import { env } from "bun";

if( !env.ATUADOR_CONFIG ) {
    throw new Error("ATUADOR_CONFIG is not defined");
}

const atuadorConfig: AtuadorConfig = JSON.parse(env.ATUADOR_CONFIG);

