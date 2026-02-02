<script lang="ts">
	import { API } from '$lib/utils/constants';

	let { vas } = $props();

	function vaSelected(vaFullName: string) {
		localStorage.setItem('vaFullName', vaFullName);
	}
</script>

<div class="box">
	{#each vas as va}
		<a href={'/app/stats/' + va._id}>
			<button onclick={() => vaSelected(va.fullname)}>
				<div
					style={`background-image: url('${API.DOMAIN + API.ENPOINT.AIRLINE.BANNER + va.banner}'); 
      background-color: rgba(100, 100, 100, 0.25); background-blend-mode: lighten;`}
					class="item"
				>
					<img src={API.DOMAIN + API.ENPOINT.AIRLINE.LOGO + va.logo} alt="va logo" />
					{va.fullname}
				</div>
			</button>
		</a>
	{/each}
</div>

<style>
	.box {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 15px;
	}
	.item {
		background-color: #111a2e;
		font-size: 18px;
		font-weight: 600;
		width: 400px;
		height: 100px;
		border-radius: 5px;
		display: flex;
		flex-direction: row;
		align-items: center;
		transition: 0.25s;
		justify-content: space-evenly;
	}
	.item:hover {
		cursor: pointer;
		background-color: #2fa4e7;
		transform: scale(1.05);
	}
	img {
		height: 60px;
		border-radius: 5px;
	}

	button {
		width: 100%;
		height: 100%;
		padding: 0px;
		margin: 0px;
		color: #e6ecf5;
	}
</style>
