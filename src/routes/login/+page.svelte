<script lang="ts">
	import { API, SKYRANK } from '$lib/utils/constants';
	import Skyrank from '$lib/Skyrank.svelte';
	import help from '$lib/assets/help.svg';
</script>

<title>Login</title>

<div class="box">
	<div class="logo">
		<Skyrank size={false} />
		<p class="muted-text">Powered By Newsky</p>
	</div>

	<br /><br /><br /><br />

	<a href="/help">
		<img src={help} alt="help" />
	</a>
	<br />

	<p class="muted-text">Access SkyRank with your Newsky account</p>

	<br />

	<form method="POST">
		<input name="email" type="email" placeholder="Newsky Email" />
		<br />
		<input name="password" type="password" placeholder="Newsky Password" />
		<br />
		<button>Login</button>
		<br />
		<a href={API.DOMAIN + API.ENPOINT.PILOT.REGISTER} target="_blank" rel="noopener noreferrer">
			<p class="muted-text">I don't have a Newsky account</p>
		</a>
	</form>
</div>

<style>
	.box {
		display: flex;
		place-items: center;
		min-width: 320px;
		min-height: 99vh;
		flex-direction: column;
		justify-content: center;

		form {
			display: flex;
			flex-direction: column;
			align-items: center;

			input {
				width: 300px;
			}

			button {
				width: 315px;
			}

			a:hover {
				p {
					color: #2fa4e7;
					cursor: pointer;
				}
			}
		}

		.logo {
			display: flex;
			align-items: center;

			p {
				margin-left: 10px;
				font-size: 14px;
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
