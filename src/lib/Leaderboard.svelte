<script lang="ts">
	import { API } from '$lib/utils/constants';

	let { data } = $props();

	let podium = $derived(data.slice(0, 3));
	let nonPodium = $derived(data.slice(3));

	// Infinite Scroll - To not over render the list to DOM. Renders list as the user scrolls
	let visibleCount = $state(7);
	const STEP = 10;

	function loadMore() {
		if (visibleCount < nonPodium.length) {
			visibleCount += STEP;
		}
	}

	let sentinel = $state<HTMLDivElement | null>(null);
	let observer: IntersectionObserver | null = null;

	$effect(() => {
		if (!sentinel) return;

		observer?.disconnect();

		observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					loadMore();
				}
			},
			{
				rootMargin: '200px'
			}
		);

		observer.observe(sentinel);

		// cleanup when effect re-runs or component unmounts
		return () => observer?.disconnect();
	});
</script>

{#if podium.length < 3}
	<div class="podiumBox">
		<div>
			<h4>Currently Unavailable</h4>
			<p class="muted-text">
				Come back later once there's more pilots on the leaderboard. Minimum 3.
			</p>
		</div>
	</div>
{:else}
	<div class="podiumBox">
		<a
			href={API.DOMAIN + API.ENPOINT.PILOT.PILOT + podium[1].pilotId}
			target="_blank"
			rel="noopener noreferrer"
		>
			<div class="item second">
				<div class="playerPodium">
					<h2>2nd</h2>

					<img
						src={API.DOMAIN + API.ENPOINT.PILOT.AVATAR + podium[1].pilotAvatar}
						alt="Pilot Avatar"
					/>
					<h4>{podium[1].pilotFullName}</h4>
					<h4>{podium[1].metric}</h4>
				</div>
			</div>
		</a>

		<a
			href={API.DOMAIN + API.ENPOINT.PILOT.PILOT + podium[0].pilotId}
			target="_blank"
			rel="noopener noreferrer"
		>
			<div class="item first">
				<div class="playerPodium">
					<h1>1st</h1>
					<img
						src={API.DOMAIN + API.ENPOINT.PILOT.AVATAR + podium[0].pilotAvatar}
						alt="Pilot Avatar"
					/>
					<h4>{podium[0].pilotFullName}</h4>
					<h4>{podium[0].metric}</h4>
				</div>
			</div>
		</a>

		<a
			href={API.DOMAIN + API.ENPOINT.PILOT.PILOT + podium[2].pilotId}
			target="_blank"
			rel="noopener noreferrer"
		>
			<div class="item third">
				<div class="playerPodium">
					<h3>3rd</h3>
					<img
						src={API.DOMAIN + API.ENPOINT.PILOT.AVATAR + podium[2].pilotAvatar}
						alt="Pilot Avatar"
					/>
					<h4>{podium[2].pilotFullName}</h4>
					<h4>{podium[2].metric}</h4>
				</div>
			</div>
		</a>
	</div>

	<br /><br />

	<div class="nonPodiumBox">
		{#each nonPodium.slice(0, visibleCount) as item, index}
			<a
				href={API.DOMAIN + API.ENPOINT.PILOT.PILOT + item.pilotId}
				target="_blank"
				rel="noopener noreferrer"
			>
				<div class="nonPodiumBox-item">
					<div><h4>#{index + 4}</h4></div>
					<div class="nonPodiumBox-item-player">
						<img
							src={API.DOMAIN + API.ENPOINT.PILOT.AVATAR + item.pilotAvatar}
							alt="Pilot Avatar"
						/>
						<div><h4>{item.pilotFullName}</h4></div>
					</div>
					<div><h4>{item.metric}</h4></div>
				</div>
			</a>
		{/each}

		<!-- Sentinel -->
		<div bind:this={sentinel}></div>

		{#if visibleCount < nonPodium.length}
			<p class="muted-text">Loading more…</p>
		{/if}
	</div>
{/if}

<style>
	.podiumBox {
		display: flex;
		justify-content: space-evenly;
		flex-direction: row;
		flex-wrap: wrap;
		align-items: flex-end;
	}
	.item {
		background-color: blueviolet;
		width: 225px;
		border-radius: 5px;
		transition: 0.25s;
	}
	.item:hover {
		cursor: pointer;
		transform: scale(1.05);
	}
	.first {
		background-color: #2e2d11;
		height: 325px;
	}
	.second {
		background-color: #2e2e2e;
		height: 300px;
	}
	.third {
		background-color: #2e2511;
		height: 275px;
	}

	.playerPodium {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: space-evenly;

		width: 100%;
		height: 100%;

		img {
			border-radius: 100%;
			height: 90px;
		}
	}

	.nonPodiumBox {
		display: flex;
		flex-direction: column;
		align-items: center;

		a {
			width: 63%;
			display: flex;
			justify-content: center;
			align-items: center;
		}
	}
	.nonPodiumBox-item {
		display: flex;
		background-color: #111a2e;
		border-radius: 5px;
		height: 80px;
		max-width: 600px;
		min-width: 350px;
		flex-direction: row;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 20px;
		padding-left: 30px;
		padding-right: 30px;
		width: 100%;
		transition: 0.25s;
	}
	.nonPodiumBox-item:hover {
		cursor: pointer;
		transform: scale(1.05);
	}
	.nonPodiumBox-item-player {
		display: flex;
		flex-direction: row;
		flex-wrap: nowrap;
		align-items: center;

		img {
			border-radius: 100%;
			width: 50px;
			margin-right: 15px;
		}
	}
</style>
