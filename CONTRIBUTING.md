# Contributing

## Missing Something / Found A Bug?

<a href="https://github.com/Sky-Rank/SkyRank/issues/new">Report here</a>

## Setup

1. Fork and clone the repo

2. Once you've created a project and installed dependencies with `npm install`, start a development server:

3. Create a branch for your PR with `git checkout -b your-branch-name`

4. To keep main branch pointing to remote repository and make pull requests from branches on your fork, run:

```sh
git remote add upstream https://github.com/Sky-Rank/SkyRank.git
git fetch upstream
git branch --set-upstream-to=upstream/main main
```

## Developing

Build the SQLite DB

```sh
npm run build-db
```

Run the app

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
