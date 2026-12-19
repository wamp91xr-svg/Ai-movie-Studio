# AI Movie Studio — 10 Episode Series Generator

## Description

AI Movie Studio is a mobile-friendly, installable progressive web app (PWA) for planning original episodic movies. It uses the OpenAI API to create one original movie series with **exactly 10 connected episodes**. Episode 10 is instructed to resolve the main conflict and finish the story without teasing an Episode 11.

The app includes a web app manifest, app icon, install metadata, and a lightweight service worker for caching the app shell.

## What it creates

- Original series title and logline
- Consistent character descriptions
- Exactly 10 connected episode summaries and scripts
- 3–5 scenes per episode
- Cinematic visual prompts, camera direction, dialogue and sound direction
- Downloadable JSON containing the complete series

> This app generates scripts and prompts, not finished video files. To render actual footage, connect a separate AI video-generation service. The app does not automatically publish to social media.

## Run locally

1. Install Node.js 20 or newer.
2. Download/clone this repository.
3. In the project folder, run:

   ```bash
   npm install
   ```

4. Copy `.env.example` to `.env` and add your API key:

   ```env
   OPENAI_API_KEY=your_secret_key
   OPENAI_MODEL=gpt-6.3-astra
   PORT=3000
   ```

5. Start the app:

   ```bash
   npm start
   ```

6. Open `http://localhost:3000`.

Never put your API key in `public/`, browser JavaScript, or a public GitHub commit. Keep `.env` private; it is ignored by Git.

## Put the code on GitHub

1. Create a new repository on GitHub.
2. Upload the contents of this folder (not the ZIP file itself), or use Git:

   ```bash
   git init
   git add .
   git commit -m "Create AI Movie Studio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

3. GitHub stores the source code. Because this app has a private API key and a Node server, GitHub Pages alone cannot run it. Deploy the repository to a Node.js host such as Render or Railway.
4. In the hosting service's environment-variable settings, add `OPENAI_API_KEY` and optionally `OPENAI_MODEL`.
5. Set the start command to `npm start`.

## Notes

- API usage may cost money. Check your API provider's current pricing and usage limits.
- Generated output is AI-written; review it before publishing.
- This starter app does not save a permanent library of series. Download the JSON after generation to keep a copy.


## Install as an app

After deploying the app over HTTPS, open its URL in a supported browser and choose **Install app** or **Add to Home Screen**. The manifest supplies the app name, description, theme, display mode, and icon.
