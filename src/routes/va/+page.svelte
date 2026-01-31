<script lang="ts">
	import VAs from '$lib/VAs.svelte';
	import type { PageData } from './$types';

	export let data: PageData;

	let vas = data.data;
</script>

<title>Select VA</title>

<div class="box">
	<div>
		<h1>Select Your VA</h1>
		<p class="muted-text muted-text justify-text">
			Select the desired virtual airliner that you want to check stats and leaderboards
		</p>
	</div>

	<br /><br />

	<VAs {vas} />
</div>

<style>
	div {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
	}
	.box {
		display: flex;
		place-items: center;
		min-width: 320px;
		min-height: 100vh;
		flex-direction: column;
		justify-content: center;
	}
</style>
