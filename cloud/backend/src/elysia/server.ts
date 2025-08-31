import { Elysia, file } from "elysia";
import { repository } from "../database/Repository";
import staticPlugin from "@elysiajs/static";
import { jwtPlugin } from "./JwtPlugin";



const api = new Elysia({ prefix: '/api' })
    .use(jwtPlugin)
    .get("/leituras", () => repository.listLeituras())
    .get("/logsseguranca", () => repository.listLogsSeguranca());
export type Api = typeof api;



const spa = new Elysia()
    .use(staticPlugin({
        prefix: '',
        alwaysStatic: true,
        indexHTML: true
    }))
    .get("/*", () => file('./public/index.html'))
    .onError((error) => {
        console.error("Error occurred:", error);
    });



export const server = new Elysia()
    .use(api)
    .use(spa);

