<script lang="ts">
	let { children } = $props();
</script>

<nav class="header-bar">
	<a href="/leituras">Leituras</a>
	<a href="/logsseguranca">Logs de Segurança</a>
	<a href="/login">Login</a>
</nav>

<div class="content">
	{@render children?.()}
</div>

<style>
.header-bar {
	display: flex;
	justify-content: center;
	align-items: center;
	background: linear-gradient(90deg, #3182ce 0%, #4299e1 100%);
	padding: 1rem 0;
	box-shadow: 0 2px 8px rgba(0,0,0,0.05);
	gap: 2rem;
}
.header-bar a {
	color: #fff;
	text-decoration: none;
	font-weight: 500;
	font-size: 1.1rem;
	padding: 0.5rem 1rem;
	border-radius: 4px;
	transition: background 0.2s;
}
.header-bar a:hover {
	background: rgba(255,255,255,0.15);
}
.content {
	max-width: 900px;
	margin: 2rem auto 0 auto;
	padding: 0 1rem;
}
</style>
