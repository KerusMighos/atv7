import { Kysely } from "kysely";
import { BunSqliteDialect } from "kysely-bun-sqlite";
import { Database } from 'bun:sqlite'
import type { DatabaseSchema } from "./Schema";
import { migrateToLatest } from "./Migrations";


const database = new Kysely<DatabaseSchema>({
    dialect: new BunSqliteDialect({
        database: new Database(":memory:")
    })
});

await migrateToLatest(database)

export { database };










