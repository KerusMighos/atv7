<script lang="ts">
    import { onMount } from "svelte";
    import { apiClient, authToken } from "$lib/index";
    let username = "";
    let password = "";
    let error = "";
    let loading = false;

    async function handleLogin(e: Event) {
        e.preventDefault();
        error = "";
        loading = true;
        try {
            const res = await apiClient.api.login.post({ 
                username, password });


            if (res.status === 200 && res.data) {
                // Redireciona ou faz algo após login bem-sucedido

                authToken.value = res.data.token;

                window.location.href = "/leituras";
            }
            
        } catch (err) {
            error = "Erro ao tentar login.";
        }
        loading = false;
    }
</script>

<form class="login-form" on:submit|preventDefault={handleLogin}>
    <h1>Login</h1>
    <label>
        Usuário
        <input
            type="text"
            bind:value={username}
            required
            autocomplete="username"
        />
    </label>
    <label>
        Senha
        <input
            type="password"
            bind:value={password}
            required
            autocomplete="current-password"
        />
    </label>
    {#if error}
        <div class="error">{error}</div>
    {/if}
    <button type="submit" disabled={loading}
        >{loading ? "Entrando..." : "Entrar"}</button
    >
</form>

<style>
    .login-form {
        max-width: 350px;
        margin: 3rem auto;
        padding: 2rem;
        background: #f9fafb;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        display: flex;
        flex-direction: column;
        gap: 1.2rem;
    }
    .login-form h1 {
        text-align: center;
        color: #3182ce;
        margin-bottom: 1rem;
    }
    .login-form label {
        display: flex;
        flex-direction: column;
        font-weight: 500;
        color: #2d3748;
    }
    .login-form input {
        margin-top: 0.3rem;
        padding: 0.7rem;
        border: 1px solid #cbd5e0;
        border-radius: 4px;
        font-size: 1rem;
    }
    .login-form button {
        background: #3182ce;
        color: #fff;
        border: none;
        border-radius: 4px;
        padding: 0.8rem;
        font-size: 1.1rem;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.2s;
    }
    .login-form button:disabled {
        background: #90cdf4;
        cursor: not-allowed;
    }
    .error {
        color: #e53e3e;
        background: #fff5f5;
        border-radius: 4px;
        padding: 0.5rem;
        text-align: center;
    }
</style>
