import type { LogSegurancaGateway, LeituraSensorGateway } from '@shared';

import { database } from "./Database";
import type { AtuadorPowerUpdate, LogSegurancaGatewayDB } from './Schema';

export interface Repository {

    insertLeiturasGateway(leituras: LeituraSensorGateway[]): Promise<void>;
    insertLogsSegurancaGateway(logs: LogSegurancaGateway[]): Promise<void>;
    listLeituras(): Promise<LeituraSensorGateway[]>;
    listLogsSeguranca(): Promise<LogSegurancaGateway[]>;

    insertAtuadorPowerUpdate(log: AtuadorPowerUpdate): Promise<void>;
    listAtuadorPowerUpdates(): Promise<AtuadorPowerUpdate[]>;

    userMatchs(username: string, password: string): Promise<boolean>;

}

export const repository: Repository = {


    async insertLeiturasGateway(leituras: LeituraSensorGateway[]): Promise<void> {
        await database.insertInto('leituraSensor').values(leituras).execute();
    },


    async insertLogsSegurancaGateway(logs: LogSegurancaGateway[]): Promise<void> {

        const l: LogSegurancaGatewayDB[] = logs.map(log => ({
            ...log,
            leituraNaoAutenticada: JSON.stringify(log.leituraNaoAutenticada)
        }));

        await database.insertInto('logSegurancaGateway').values(l).execute();
    },

    async listLeituras(): Promise<LeituraSensorGateway[]> {
        return await database.selectFrom('leituraSensor').selectAll().execute();
    },

    async listLogsSeguranca(): Promise<LogSegurancaGateway[]> {
        const rows = await database.selectFrom('logSegurancaGateway').selectAll().execute();
        return rows.map(row => ({
            ...row,
            leituraNaoAutenticada: JSON.parse(row.leituraNaoAutenticada)
        }));
    },

    async userMatchs(username: string, password: string): Promise<boolean> {
        const user = await database.selectFrom('user')
            .select(['username', 'password'])
            .where('username', '=', username)
            .executeTakeFirst();
        return !!user && user.password === password;
    }

    ,
    async insertAtuadorPowerUpdate(log: AtuadorPowerUpdate): Promise<void> {
        await database.insertInto('atuadorPowerUpdate').values(log).execute();
    },

    async listAtuadorPowerUpdates(): Promise<AtuadorPowerUpdate[]> {
        return await database.selectFrom('atuadorPowerUpdate').selectAll().execute();
    }

};
