<p align="center">
  <img src="https://github.com/JoanaAlice99/SkyRank/blob/main/src/lib/assets/banner.png" alt="banner"/>
</p>

## What is SkyRank?

SkyRank is a leaderboard application powered by the <a href="https://wiki.newsky.app/en/airline/airline-api">Newsky API</a>. It aggregates data from Newsky to create dynamic and engaging leaderboards. It's designed to allow you to track your progress and compare yourself against other pilots.

<p align="center">
  <img src="https://github.com/JoanaAlice99/SkyRank/blob/main/src/lib/assets/demo.png" alt="demo"/>
</p>

## How Does it Work?

<b>Newsky API</b>: SkyRank uses the Newsky API to retrieve pilot statistics. This API is provided by Newsky and is responsible for gathering the data.

<b>Leaderboard Update Frequency</b>: Leaderboards are updated once per day.

<b>Newsky Login</b>: To be able to check your VA's stats and leaderboards in SkyRank, you need to login using your Newsky account. This will grant SkyRank access to your Newsky account, allowing us to access your pilot and VA's stats correctly.

<b>Data Sources</b>: SkyRank primarily relies on data provided by Newsky API. SkyRank collects and updates a snapshot of the VA metrics once per day to reuse on the next requests.

## Requirements

<b>Existing Newsky Account</b>: You must have an existing Newsky account to use SkyRank. If you don't have one, you can create one at <a href="https://newsky.app/pilot/register">Newsky</a>.

## SkyRank Features

SkyRank features monthly leaderboards (Most Flights Flown, Most Distance Flown, Most Hours Flown) for each Virtual Airliner you're in.

## Credits

SkyRank initially developed by <a href="https://newsky.app/pilot/6973f9663dc76275ba67ddc1">Joana Alice</a> and mantained by it's community. It uses the Newsky API developed by <a href="https://newsky.app/pilot/61c4b5d707a358dcebc3c97e">Robson Mi</a>.

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run build-db
```

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

## Support

This project is open source and free to use. Donations help sustain development. <a href="https://buymeacoffee.com/skyrank">Buy a coffee</a>
