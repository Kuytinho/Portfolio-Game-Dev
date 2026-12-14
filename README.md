# Lucas Carvalho de Medeiros | Game & XR Portfolio

[View the live portfolio](https://lucas-carvalho-game-xr.drigermonstro.chatgpt.site)

I’m a software developer based in Brasília, Brazil. This portfolio shows how I build interactive experiences in Unity and Godot, from voice interactions on Meta Quest to gameplay prototypes. Each project includes a short demo and details on what I implemented.

## Featured projects

- **César Lattes** · Unity, C#, Meta Quest 3S. A voice-driven VR character developed at IBICT. I implemented controller-triggered recording and integrated transcription, AI responses, and speech playback with the character’s animation states.
- **Sopa de Macaco** · Unity, personal project in development. The portfolio shows gameplay from *Caos Diplomático*, a kart-racing minigame. I built the karts and the initial track layout.
- **Jornada Oceânica** · Godot 4, GDScript, OpenXR. A VR submarine experience developed at IBICT. I built branching player choices and connected them to narration, subtitles, scene transitions, and cockpit feedback.

## Repository structure

```text
index.html       Portfolio content and styles
interactions.js  Interactive diagrams and optional Instagram embed
media/           Project videos, poster images, and photos
```

This repository contains the portfolio website, not the Unity or Godot project files. The site uses plain HTML, CSS, and JavaScript, with no build step or environment variables.

## Run locally

Open `index.html` in a browser, or run this from the repository root if you have Python installed:

```sh
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Deploy to Vercel

Import the repository into Vercel. Choose **Other** as the framework preset, leave the **Build Command** empty, and serve the repository root (where `index.html` lives). Deploy and open the production URL in a private browser window to check that the site and videos are publicly accessible.

## Contact

[LinkedIn](https://www.linkedin.com/in/kuytinho/) · [lucas.c.mdeiros@gmail.com](mailto:lucas.c.mdeiros@gmail.com)
