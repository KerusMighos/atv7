<script lang="ts">
    import { onMount } from "svelte";
    import { apiClient } from "$lib/index";
    import type { LogSegurancaGateway } from "@backend/sharedTypes";


    

    let logs: LogSegurancaGateway[] = [];
    let intervalId: any;

    async function fetchLogs() {
        try {
            const res = await apiClient.api.logsseguranca.get();
            if (!res.data) {
                throw new Error("Dados de logs não encontrados");
            }
            logs = res.data;
            console.log("Logs de segurança atualizados", logs);
        } catch (e) {
            console.error("Erro ao buscar logs de segurança", e);
        }
    }

    onMount(() => {
        fetchLogs();
        intervalId = setInterval(fetchLogs, 5000);
        return () => clearInterval(intervalId);
    });
</script>

<h1>Logs de Segurança</h1>
<ul>
    {#each logs as log}
        <li>
            <strong>Gateway:</strong> {log.gatewayName}<br />
            <strong>Sensor não autenticado:</strong> {log.leituraNaoAutenticada.nomeSensor} ({log.leituraNaoAutenticada.tipoSensor})<br />
            Valor: {log.leituraNaoAutenticada.valor}<br />
            <small>{log.timestampISO}</small>
        </li>
    {/each}
</ul>

<style>
    h1 {
        text-align: center;
        margin-bottom: 2rem;
        color: #2d3748;
        font-size: 2rem;
    }
    ul {
        list-style: none;
        padding: 0;
        max-width: 600px;
        margin: 0 auto;
    }
    li {
        background: #fffbea;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        margin-bottom: 1rem;
        padding: 1rem 1.5rem;
        transition: box-shadow 0.2s;
        border-left: 4px solid #e53e3e;
    }
    li:hover {
        box-shadow: 0 4px 16px rgba(229, 62, 62, 0.15);
        border-left: 4px solid #c53030;
    }
    strong {
        color: #c53030;
        font-size: 1.1rem;
    }
    small {
        color: #718096;
        font-size: 0.9rem;
    }
</style>
