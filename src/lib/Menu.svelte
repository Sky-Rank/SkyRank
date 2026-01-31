<script>
	import Skyrank from '../lib/Skyrank.svelte';
	import back from '$lib/assets/back.svg';
	import help from '$lib/assets/help.svg';
	import logout from '$lib/assets/logout.svg';
	import github from '$lib/assets/github.svg';
</script>

<div class="box">
	<div>
		<a href="/va">
			<img src={back} alt="back" />
		</a>
	</div>
	<div class="logo">
		<Skyrank size={1} />
		<p class="muted-text">Powered By Newsky</p>
	</div>
	<div class="group-img">
		<a href="/help">
			<img src={help} alt="help" />
		</a>
		<a href="https://github.com/JoanaAlice99/SkyRank" target="_blank" rel="noopener noreferrer">
			<img src={github} alt="help" />
		</a>
		<form method="POST">
			<button formaction="?/logout">
				<img src={logout} alt="logout" />
			</button>
		</form>
	</div>
</div>

<style>
	.box {
		display: flex;
		background-color: #111a2e;
		height: 75px;
		width: 100%;
		flex-direction: row;
		justify-content: space-around;
		align-items: center;
		box-shadow: 0px 0px 125px 0px #1b4f9cff;
		position: fixed;
		z-index: 1000;

		.logo {
			display: flex;
			align-items: center;

			p {
				margin-left: 10px;
				font-size: 14px;
			}
		}

		.group-img {
			display: flex;
			gap: 30px;

			button {
				margin: 0px;
				padding: 0px;
				width: 0px;
				height: 0px;
			}
		}
	}

	img {
		height: 32.5px;
		filter: brightness(0) saturate(100%) invert(93%) sepia(2%) saturate(1822%) hue-rotate(190deg)
			brightness(103%) contrast(92%);
		transition: 0.2s;
	}
	img:hover {
		filter: brightness(0) saturate(100%) invert(58%) sepia(38%) saturate(870%) hue-rotate(160deg)
			brightness(91%) contrast(99%);
		cursor: pointer;
	}
</style>
