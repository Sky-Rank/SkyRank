<script lang="ts">
	import { API, SKYRANK } from '$lib/utils/constants';
	import discord from '$lib/assets/discord.svg';
	import github from '$lib/assets/github.svg';
	import patreon from '$lib/assets/patreon.svg';

	let tab = 1;

	function switchTab(tabNumber: number) {
		tab = tabNumber;
	}
</script>

<title>More Information & Help</title>

<div class="box">
	<div class="tabs item">
		<div class="tab-item">
			<button onclick={() => switchTab(1)}>More Information & Help</button>
		</div>
		<div class="tab-item">
			<button onclick={() => switchTab(2)}>Community</button>
		</div>
	</div>

	{#if tab == 1}
		<div class="item">
			<h1>More Information & Help</h1>
			<br />
			<h2>1. What is SkyRank?</h2>
			<p>
				SkyRank is a leaderboard application powered by the <a
					href="https://wiki.newsky.app/en/airline/airline-api"
					target="_blank"
					rel="noopener noreferrer">Newsky API</a
				>. It aggregates data from Newsky to create dynamic and engaging leaderboards. It's designed
				to allow you to track your progress and compare yourself against other pilots.
			</p>

			<br />
			<h2>2. How Does it Work?</h2>
			<p>
				<b>Newsky API</b>: SkyRank uses the Newsky API to retrieve pilot statistics. This API is
				provided by Newsky and is responsible for gathering the data.
			</p>
			<p>
				<b>Leaderboard Update Frequency</b>: Leaderboards are updated once per day.
			</p>
			<p>
				<b>Newsky Login</b>: To be able to check your VA's stats and leaderboards in SkyRank, you
				need to login using your Newsky account. This will grant SkyRank access to your Newsky
				account, allowing us to access your pilot and VA's stats correctly.
			</p>
			<p>
				<b>Data Sources</b>: SkyRank primarily relies on data provided by Newsky API. SkyRank
				collects and updates a snapshot of the VA metrics once per day to reuse on the next
				requests.
			</p>

			<br />
			<h2>3. Requirements</h2>
			<p>
				<b>Existing Newsky Account</b>: You must have an existing Newsky account to use SkyRank. If
				you don't have one, you can create one at
				<a href={API.DOMAIN + API.ENPOINT.PILOT.REGISTER} target="_blank" rel="noopener noreferrer"
					>Newsky</a
				>.
			</p>

			<br />
			<h2>4. Features</h2>
			<p>
				SkyRank features monthly leaderboards (Most Flights Flown, Most Distance Flown, Most Hours
				Flown) for each Virtual Airliner you're in.
			</p>

			<br />
			<h2>5. Credits</h2>
			<p>
				SkyRank initially developed by <a
					href={`${API.DOMAIN + API.ENPOINT.PILOT.PILOT}6973f9663dc76275ba67ddc1`}
					target="_blank"
					rel="noopener noreferrer">Joana Alice</a
				>
				and mantained by it's
				<a href={SKYRANK.COMMUNITY.GITHUB} target="_blank" rel="noopener noreferrer">Community</a
				>❤️. It uses the Newsky API developed by
				<a
					href={`${API.DOMAIN + API.ENPOINT.PILOT.PILOT}61c4b5d707a358dcebc3c97e`}
					target="_blank"
					rel="noopener noreferrer">Robson Mi</a
				>.
			</p>

			<br />
			<h2>6. Support</h2>
			<p>
				Collaborate with SkyRank at <a
					href={SKYRANK.COMMUNITY.GITHUB}
					target="_blank"
					rel="noopener noreferrer">SkyRank Github</a
				>.
			</p>
			<p>
				This project is open source and free to use. Donations help sustain development. Feel free
				to take a look a our <a
					href={SKYRANK.COMMUNITY.PATREON}
					target="_blank"
					rel="noopener noreferrer">Patreon</a
				>.
			</p>
		</div>
	{:else if tab == 2}
		<div class="item">
			<div class="group-item">
				<a href={SKYRANK.COMMUNITY.DISCORD} target="_blank" rel="noopener noreferrer">
					<div class="sub-item">
						<img src={discord} alt="discord logo" />
						<h1>Discord</h1>
					</div>
				</a>

				<a href={SKYRANK.COMMUNITY.GITHUB} target="_blank" rel="noopener noreferrer">
					<div class="sub-item">
						<img src={github} alt="github logo" />
						<h1>GitHub</h1>
					</div>
				</a>

				<a href={SKYRANK.COMMUNITY.PATREON} target="_blank" rel="noopener noreferrer">
					<div class="sub-item">
						<img src={patreon} alt="patreon logo" />
						<h1>Patreon</h1>
					</div>
				</a>
			</div>
		</div>
	{:else}
		<div class="item">
			<h1>SkyRank - More Information & Help</h1>
			<br />
			<p>SkyRank is a leaderboard application powered by the Newsky API.</p>

			<br />
			<h2>1. What is SkyRank?</h2>
			<p>
				SkyRank aggregates data from Newsky to create dynamic and engaging leaderboards. It's
				designed to allow you to track your progress and compare yourself against other pilots.
			</p>

			<br />
			<h2>2. How Does it Work?</h2>
			<p>
				<b>Newsky API</b>: SkyRank uses the Newsky API to retrieve pilot statistics. This API is
				provided by Newsky and is responsible for gathering the data.
			</p>
			<p>
				<b>Leaderboard Update Frequency</b>: Leaderboards are updated once per day.
			</p>
			<p>
				<b>Newsky Login</b>: To be able to check your VA's stats and leaderboards in SkyRank, you
				need to login using your Newsky account. This will grant SkyRank access to your Newsky
				account, allowing us to access your pilot and VA's stats correctly.
			</p>
			<p>
				<b>Data Sources</b>: SkyRank primarily relies on data provided by Newsky API. SkyRank
				collects and updates a snapshot of the VA metrics once per day to reuse on the next
				requests.
			</p>

			<br />
			<h2>3. Requirements</h2>
			<p>
				<b>Existing Newsky Account</b>: You must have an existing Newsky account to use SkyRank. If
				you don't have one, you can create one at
				<a href={API.DOMAIN + API.ENPOINT.PILOT.REGISTER} target="_blank" rel="noopener noreferrer"
					>Newsky</a
				>.
			</p>

			<br />
			<h2>4. SkyRank Features</h2>
			<p>
				SkyRank features monthly leaderboards (Most Flights Flown, Most Distance Flown, Most Hours
				Flown) for each Virtual Airliner you're in.
			</p>

			<br />
			<h2>5. Credits</h2>
			<p>
				SkyRank initially developed by <a
					href={`${API.DOMAIN + API.ENPOINT.PILOT.PILOT}6973f9663dc76275ba67ddc1`}
					target="_blank"
					rel="noopener noreferrer">Joana Alice</a
				>
				and mantained by it's
				<a href={SKYRANK.COMMUNITY.GITHUB} target="_blank" rel="noopener noreferrer">Community</a>.
				It uses the Newsky API developed by
				<a
					href={`${API.DOMAIN + API.ENPOINT.PILOT.PILOT}61c4b5d707a358dcebc3c97e`}
					target="_blank"
					rel="noopener noreferrer">Robson Mi</a
				>.
			</p>

			<br />
			<h2>6. Support</h2>
			<p>
				This project is open source and free to use. Donations help sustain development. Take a look
				at our <a href={SKYRANK.COMMUNITY.PATREON} target="_blank" rel="noopener noreferrer"
					>Patreon</a
				>.
			</p>
		</div>
	{/if}
</div>

<div class="bottom-box">
	<div class="bottom-box-item">
		<a href="/va">
			<button>Back</button>
		</a>
	</div>
</div>

<style>
	.box {
		display: flex;
		place-items: center;
		min-width: 320px;
		min-height: 100vh;
		flex-direction: column;
		justify-content: center;

		margin-top: 5%;
		margin-bottom: 150px;

		.tabs {
			display: flex;
			justify-content: space-evenly;
			align-items: center;
			height: 25px;
			border: 1px solid #2fa4e740;
			border-top-left-radius: 5px;
			border-top-right-radius: 5px;

			.tab-item {
				button {
					color: #e6ecf5;
					background-color: transparent;
					transition: 0.25s;
					width: 100%;
				}
				button:hover {
					color: #2fa4e7;
				}
			}
		}

		.item {
			width: 50%;
			border: 1px solid #2fa4e740;
			border-bottom-left-radius: 5px;
			border-bottom-right-radius: 5px;
			padding: 25px;

			a {
				color: #2fa4e7;
				text-decoration: underline;
			}

			p {
				text-align: justify;
				color: #a8b3cf;
				line-height: 1.5;
			}

			.group-item {
				display: flex;
				flex-direction: column;
				align-items: center;
				gap: 200px;
				text-align: center;
				margin-top: 75px;
				margin-bottom: 75px;

				a {
					color: #e6ecf5;
					text-decoration: none;
					transition: 0.25s;
				}
				a:hover {
					color: #2fa4e7;
					text-decoration: none;

					img {
						filter: brightness(0) saturate(100%) invert(58%) sepia(38%) saturate(870%)
							hue-rotate(160deg) brightness(91%) contrast(99%);
						cursor: pointer;
					}
				}
			}

			img {
				height: 100px;
				filter: brightness(0) saturate(100%) invert(93%) sepia(2%) saturate(1822%)
					hue-rotate(190deg) brightness(103%) contrast(92%);
				transition: 0.2s;
			}
		}
	}
	.bottom-box {
		position: fixed;
		bottom: 0;
		background-color: #111a2e;
		width: 100%;
		height: 75px;
		box-shadow: 0px 0px 150px 0px #1b4f9cff;
	}
	.bottom-box-item {
		display: flex;
		align-items: center;
		justify-content: center;

		width: 100%;
		height: 100%;

		button {
			font-size: 16px;
			width: 100px;
			height: 50px;
		}
	}
</style>
