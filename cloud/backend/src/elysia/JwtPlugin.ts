import jwt from "@elysiajs/jwt";
import { Elysia, t } from "elysia";
import { repository } from "../database/Repository";
import { env } from "bun";


const SECURE_ENABLED = env.SECURE_ENABLED || 'false';


export const jwtPlugin = new Elysia()
    .use(jwt({
        secret: 'cloud-jwt-secret',
        exp: '1h'
    }))
    .post("/login", async ({ jwt, body, status }) => {
        const { username, password } = body;

        const matchs = await repository.userMatchs(username, password);

        if (matchs) {
            const token = await jwt.sign({ username });
            return { token };
        }
        return status(401, { error: "Credenciais invalidas" });
    }, {
        body: t.Object({
            username: t.String(),
            password: t.String()
        }),
        response: {
            200: t.Object({
                token: t.String()
            }),
            401: t.Object({
                error: t.String()
            })
        }
    })
    .derive({ as: 'scoped' }, async ({ request }) => {
        const token = request.headers.get('authorization');

        return { token };

    })
    .onBeforeHandle(({ token, status, jwt }) => {

        if (SECURE_ENABLED === 'false') {
            return;
        }

        if (!token) {
            return status(401, { error: "Token nao fornecido" });
        }

        const result = jwt.verify(token);

        if (!result) {
            return status(401, { error: "Token invalido" });
        }

    })
