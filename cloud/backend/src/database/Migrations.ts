import { Migrator, type Kysely, type Migration } from "kysely";




const migrations: Record<string, Migration> = {
    '001': {
        up: async (db: Kysely<any>) => {
            await db.schema.createTable('leituraSensor')
                .addColumn('uuid', 'text', col => col.primaryKey())
                .addColumn('nomeSensor', 'text').addColumn('valor', 'real')
                .addColumn('tipoSensor', 'text')
                .addColumn('timestampISO', 'text')
                .addColumn('gatewayName', 'text')
                .execute();

            await db.schema.createTable('logSegurancaGateway')
                .addColumn('uuid', 'text', col => col.primaryKey())
                .addColumn('gatewayName', 'text')
                .addColumn('timestampISO', 'text')
                .addColumn('leituraNaoAutenticada', 'text') // Armazena JSON string
                .execute();

            await db.schema.createTable('user')
                .addColumn('uuid', 'text', col => col.primaryKey())
                .addColumn('username', 'text')
                .addColumn('password', 'text')
                .execute();

            await db.schema.createTable('atuadorPowerUpdate')
                .addColumn('uuid', 'text', col => col.primaryKey())
                .addColumn('atuadorName', 'text')
                .addColumn('power', 'real')
                .addColumn('timestampISO', 'text')
                .execute();

            await db.insertInto('user').values([{
                uuid: 'user-uuid',
                username: 'admin',
                password: 'admin'
            }, {
                uuid: 'user-uuid-2',
                username: 'user',
                password: 'user'
            }]).execute();

        }
    }
}



export const migrateToLatest = async (db: Kysely<any>) => {

    const migrator = new Migrator({
        db,
        provider: {
            getMigrations: async () => migrations
        }
    })

    await migrator.migrateToLatest();

};