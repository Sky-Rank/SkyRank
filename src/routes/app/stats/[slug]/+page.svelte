<script>
	import Menu from '$lib/Menu.svelte';
	import StatBox from '$lib/StatBox.svelte';
	import Leaderboard from '$lib/Leaderboard.svelte';

	import previous from '$lib/assets/previous.png';
	import next from '$lib/assets/next.png';
	import { onMount } from 'svelte';

	let { data } = $props();

	let leaderboardType = $state(0);

	let vaFullName = $state('Virtual Airliner');

	/**
	 * @param {Boolean} next
	 */
	function switchLeaderboard(next) {
		let n;
		if (next) {
			n = leaderboardType + 1;
		} else {
			n = leaderboardType - 1;
		}
		leaderboardType = ((n % 3) + 3) % 3;
	}

	onMount(() => {
		vaFullName = localStorage.getItem('vaFullName') ?? 'Virtual Airliner';
	});
</script>

<title>{vaFullName}</title>

<Menu />

<br /><br /><br /><br /><br /><br /><br /><br /><br /><br />

<div class="box">
	<div>
		<h1 style="padding-left: 25px;">{vaFullName} Stats</h1>
		<p style="padding-left: 25px;" class="muted-text">
			{vaFullName} overall stats for the current month
		</p>

		<br /><br />

		<div class="statsBox">
			<StatBox data={data.vaMetric[0]} />
			<StatBox data={data.vaMetric[1]} />
			<StatBox data={data.vaMetric[2]} />
		</div>

		<br /><br />

		<h1 style="padding-left: 25px;">Leaderboards</h1>

		<br /><br />

		<div class="leaderboardSelectionBox">
			<button onclick={() => switchLeaderboard(false)}>
				<img src={previous} alt="previous" />
			</button>
			<div>
				{#if leaderboardType == 0}
					<h2 style="padding-left: 25px;">Most Flights Flown</h2>
					<p style="padding-left: 25px;" class="muted-text">Check who flown the most this month</p>
				{:else if leaderboardType == 1}
					<h2 style="padding-left: 25px;">Most Distance Flown</h2>
					<p style="padding-left: 25px;" class="muted-text">Check who flown the most this month</p>
				{:else if leaderboardType == 2}
					<h2 style="padding-left: 25px;">Most Hours Flown</h2>
					<p style="padding-left: 25px;" class="muted-text">Check who flown the most this month</p>
				{:else}
					<h2 style="padding-left: 25px;">Oops</h2>
					<p style="padding-left: 25px;" class="muted-text">Proceed to refresh the page.</p>
				{/if}
			</div>
			<button onclick={() => switchLeaderboard(true)}>
				<img src={next} alt="next" />
			</button>
		</div>

		<br /><br />

		{#if leaderboardType == 0}
			<Leaderboard data={data.pilotMetric.flightsData} />
		{:else if leaderboardType == 1}
			<Leaderboard data={data.pilotMetric.distanceData} />
		{:else if leaderboardType == 2}
			<Leaderboard data={data.pilotMetric.hoursData} />
		{:else}
			<Leaderboard data={[]} />
		{/if}
	</div>
</div>

<style>
	.box {
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	.statsBox {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		align-items: center;
		align-content: center;
		flex-direction: row;
	}
	.leaderboardSelectionBox {
		display: flex;
		flex-direction: row;
		justify-content: space-evenly;
		align-items: center;

		img {
			height: 40px;
			transition: 0.25s;
		}
		img:hover {
			height: 50px;
			cursor: pointer;
		}
	}

	button {
		background-color: transparent;
		width: 0;
		height: 10;
	}
</style>
