<script lang="ts">
    import { onMount } from "svelte";
    import { apiClient } from "$lib/index";
    import type { LeituraGateway } from "@backend/sharedTypes";

    let leituras: LeituraGateway[] = [];
    let intervalId: any;

    async function fetchLeituras() {
        try {
            const res = await apiClient.api.leituras.get()

            if (!res.data) {
                throw new Error("Dados de leituras não encontrados");
            }

            leituras = res.data;

            console.log("Leituras atualizadas", leituras);
        } catch (e) {
            console.error("Erro ao buscar leituras", e);
        }
    }

    onMount(() => {
        fetchLeituras();
        intervalId = setInterval(fetchLeituras, 5000);
        return () => clearInterval(intervalId);
    });
</script>

<h1>Leituras de Sensores</h1>
<ul>
    {#each leituras as leitura}
        <li>
            <strong>{leitura.nomeSensor}</strong> ({leitura.tipoSensor})<br />
            Valor: {leitura.valor} | Gateway: {leitura.gatewayName}<br />
            <small>{leitura.timestampISO}</small>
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
        background: #f9fafb;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        margin-bottom: 1rem;
        padding: 1rem 1.5rem;
        transition: box-shadow 0.2s;
        border-left: 4px solid #4299e1;
    }
    li:hover {
        box-shadow: 0 4px 16px rgba(66, 153, 225, 0.15);
        border-left: 4px solid #2b6cb0;
    }
    strong {
        color: #3182ce;
        font-size: 1.1rem;
    }
    small {
        color: #718096;
        font-size: 0.9rem;
    }
</style>
