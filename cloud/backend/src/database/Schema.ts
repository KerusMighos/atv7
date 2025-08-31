import type { ColumnType } from "kysely";
import type { LeituraSensorGateway, LogSegurancaGateway } from "@shared";

export interface User {

    id: ColumnType<string, string, never>;

    username: string;

    password: string;
}


export type LogSegurancaGatewayDB = Omit<LogSegurancaGateway, 'leituraNaoAutenticada'> & {
    leituraNaoAutenticada: string;
};

export interface DatabaseSchema {
    leituraSensor: LeituraSensorGateway;
    logSegurancaGateway: LogSegurancaGatewayDB;

    user: User;
}