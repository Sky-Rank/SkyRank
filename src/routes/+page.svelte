<script lang="ts">
	import { SKYRANK } from '$lib/utils/constants';
	import Skyrank from '$lib/Skyrank.svelte';
	import demo from '$lib/assets/demo.png';
	import discord from '$lib/assets/discord.svg';
	import github from '$lib/assets/github.svg';
	import patreon from '$lib/assets/patreon.svg';
</script>

<title>Home</title>

<div class="menu">
	<div></div>
	<div class="logo">
		<Skyrank size={1} />
		<p class="muted-text">Powered By Newsky</p>
	</div>
	<div>
		<a href="/login">
			<button>Sign In</button>
		</a>
	</div>
</div>

<div class="page-box">
	<div class="two-box">
		<div class="demo-text">
			<Skyrank size={false} />
			<br /><br />
			<h1>Track Your VA Stats &<br />Climb The Leaderboard!</h1>
			<br />
			<p>Ready to see how you stack up against the best Virtual Pilots?</p>
			<br /><br />
			<a href="/login">
				<button>Try Now!</button>
			</a>
		</div>
		<div class="demo-image">
			<img src={demo} alt="demo" />
		</div>
	</div>

	<div class="one-box">
		<div>
			<h1>What is SkyRank</h1>
		</div>
		<br />
		<div class="one-box-item-text">
			<p>
				SkyRank aggregates data from Newsky to create dynamic leaderboards. Track your progress,
				compare your performance, and prove you’re a top pilot!
			</p>
		</div>
	</div>

	<div class="two-box">
		<div>
			<h1>How Does It Work</h1>
		</div>
		<div class="two-box-item-text">
			<div>
				<h4>Powered by Newsky API</h4>
				<p>SkyRank uses the Newsky API to instantly retrieve your flight statistics.</p>
			</div>

			<div>
				<h4>Daily Updates</h4>
				<p>Leaderboards are refreshed daily, ensuring the most current rankings.</p>
			</div>

			<div>
				<h4>Seamless Login</h4>
				<p>
					Simply log in with your Newsky account to unlock your stats and access the leaderboards.
				</p>
			</div>

			<div>
				<h4>Key Data Sources</h4>
				<p>
					We rely on the Newsky API for accurate and up-to-date Virtual Airliner and Pilot metrics.
				</p>
			</div>
		</div>
	</div>

	<div class="one-box">
		<div>
			<h1>What You Need</h1>
		</div>
		<br />
		<div class="one-box-item-text">
			<p>You only need to use your Newsky account to start using SkyRank.</p>
		</div>
		<br /><br />
		<div class="one-box-item-group-button">
			<a href="/login">
				<button class="button-main">Sign In</button>
			</a>
		</div>
	</div>

	<div class="footer">
		<a href={SKYRANK.COMMUNITY.DISCORD} target="_blank" rel="noopener noreferrer">
			<div class="footer-item">
				<img src={discord} alt="discord logo" />
			</div>
		</a>
		<a href={SKYRANK.COMMUNITY.GITHUB} target="_blank" rel="noopener noreferrer">
			<div class="footer-item">
				<img src={github} alt="github logo" />
			</div>
		</a>
		<a href={SKYRANK.COMMUNITY.PATREON} target="_blank" rel="noopener noreferrer">
			<div class="footer-item">
				<img src={patreon} alt="patreon logo" />
			</div>
		</a>
	</div>
</div>

<style>
	.footer {
		display: flex;
		width: 100%;
		height: 200px;
		flex-direction: row;
		flex-wrap: wrap;
		justify-content: space-evenly;
		align-items: center;

		img {
			height: 40px;
			filter: brightness(0) saturate(100%) invert(93%) sepia(2%) saturate(1822%) hue-rotate(190deg)
				brightness(103%) contrast(92%);
			transition: 0.2s;
		}

		img:hover {
			filter: brightness(0) saturate(100%) invert(58%) sepia(38%) saturate(870%) hue-rotate(160deg)
				brightness(91%) contrast(99%);
			cursor: pointer;
		}
	}

	.menu {
		display: flex;
		background-color: #111a2e;
		height: 75px;
		width: 100%;
		flex-direction: row;
		justify-content: space-around;
		align-items: center;
		box-shadow: 0px 0px 125px 0px #1b4f9cff;
		position: fixed;

		.logo {
			display: flex;
			align-items: center;
		}

		button {
			border-radius: 100px;
			width: 115px;
			height: 40px;
			color: #e6ecf5;
			background-color: #2fa4e7;
		}
		button:hover {
			background-color: #2fa4e7af;
		}

		p {
			margin-left: 10px;
			font-size: 14px;
		}
	}

	.page-box {
		display: flex;
		place-items: center;
		width: 100%;
		min-height: 100vh;
		flex-direction: column;
		justify-content: center;
	}

	.two-box {
		display: flex;
		width: 100%;
		min-height: 100vh;
		align-items: center;
		justify-content: space-evenly;

		.two-box-item-text {
			display: flex;
			flex-direction: column;
			gap: 30px;
			justify-content: center;
			height: 100vh;
			width: 30%;
		}

		button {
			height: 70px;
			width: 200px;
			color: #e6ecf5;
			background-color: #2fa4e7;
		}
		button:hover {
			background-color: #2fa4e7af;
		}
	}

	.one-box {
		display: flex;
		justify-content: center;
		flex-direction: column;
		align-items: center;

		background: #111a2e80;

		width: 100%;
		height: 600px;

		.one-box-item-text {
			width: 50%;
		}

		.one-box-item-group-button {
			button {
				height: 70px;
				margin: 25px;
			}
			.button-main {
				color: #e6ecf5;
				background-color: #2fa4e7;
			}
			.button-main:hover {
				background-color: #2fa4e7af;
			}
		}

		p {
			text-align: center;
		}
	}

	p {
		font-size: 20px;
		color: #a8b3cf;
		line-height: 1.5;
	}

	@media (max-width: 1300px) {
		.two-box {
			flex-direction: column;

			.demo-text {
				margin-top: 175px;
			}

			.demo-image {
				display: flex;
				justify-content: center;
				align-items: center;

				margin-top: 100px;
			}
			img {
				width: 70%;
			}
		}
	}
</style>
