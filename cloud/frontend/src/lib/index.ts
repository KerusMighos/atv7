// place files you want to import through the `$lib` alias in this folder.
import { treaty } from '@elysiajs/eden'

import type { Api } from '@backend/elysia/server'
import { dev } from '$app/environment';


const dev_url = "localhost:5173"
const builded_url = "localhost:3000"

export let authToken = { value: '' };

export const apiClient = treaty<Api>(dev ? dev_url : builded_url, {
    headers: {
        'authorization': authToken.value
    }
})
