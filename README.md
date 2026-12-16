# Documentary Agent

**Turn any topic into a cinematic documentary script — powered by three collaborating AI agents.**

Built for the [Open Agentic Web Challenge](https://cognizant-agenticweb.devpost.com/) by Cognizant, MIT Media Lab (Project NANDA), and Mozilla Otari.

---

## What it does

Type a subject — a person, a place, an era, an idea. Three AI agents collaborate to produce a finished cinematic documentary script:

1. **The Historian** — researches the topic, builds a timeline, identifies the dramatic turning points
2. **The Script Writer** — crafts five-chapter cinematic narration, written to be spoken aloud
3. **The Director** — coordinates the team, presents the finished script, invites refinement

The script appears on the page. You can copy it and use it.

## Why we built it

JudyFan & Arlo Films is an independent documentary studio that has produced over 70 AI-assisted documentary films covering history, science, and culture. We use AI to research, write, and voice narration for every film.

This tool is a direct expression of our mission:

> *"We hold up a light and show people what a human being can be at their very best."*

We made Alan Turing. We made Steve Jobs. We made Nikola Tesla. This tool lets anyone do the same.

## How it works (technically)

Documentary Agent is an **agentified website** following the [Open Agentic Web](https://github.com/cognizant-ai-labs/open-agentic-web) specification:

- **Agent network** defined in `documentary.network.json` — three agents with clear roles
- **Self-contained browser runtime** from the nsdeploy spec — no server required
- **BYOK (Bring Your Own Key)** — works with any OpenRouter-compatible API key
- **Site tools** — agents can call `website_save_script` and `website_get_examples` to interact with the page
- **nsdeploy manifest** at `agent-manifest.json` — machine-readable, discoverable by other agents
- **`.well-known/nsdeploy.json`** — standard linking protocol for the open agentic web

## Network design

```
documentary_director (front man)
├── calls: historical_researcher
│         → Returns timeline, key figures, dramatic moments
├── calls: script_writer
│         → Writes 5-chapter cinematic script from research
├── calls: website_save_script (site tool)
│         → Displays the finished script on the page
└── calls: website_get_examples (site tool)
          → Returns example topics for inspiration
```

## Running locally

Just open `index.html` from any static web server. No build step required.

```bash
python3 -m http.server 8080
# then open http://localhost:8080/
```

You will need an API key from one of:
- [OpenRouter](https://openrouter.ai/) (free tier available)
- [Otari](https://otari.ai/) (sign in and approve)
- [Google AI Studio](https://aistudio.google.com/) (free tier)

## Deploying

This is a fully static site. Deploy to any static host:

- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages

No server, no database, no backend.

## File structure

```
documentary-agent/
├── index.html                    # The page
├── styles.css                    # Cinematic dark theme
├── site.js                       # Boots the agent runtime
├── site-actions.js               # Agent-callable page tools
├── chat-follow.js                # Chat scroll helper
├── documentary.network.json      # The three-agent network definition
├── agent-manifest.json           # nsdeploy site manifest
├── links.json                    # Agent network link registry
├── .well-known/
│   ├── nsdeploy.json             # Linking protocol declaration
│   └── nsdeploy-agent.json       # MCP facade declaration
├── bridge/
│   ├── action-bridge.html        # Cross-origin action bridge
│   └── bridge-actions.js         # Bridge action definitions
└── runtime/                      # Self-contained nsdeploy browser runtime
    ├── index.js
    ├── engine.js
    ├── kernel.js
    ├── ...
    └── generated/                # Compiled agent graph
        ├── graph.gen.mjs
        ├── sly_data.gen.mjs
        └── validation.gen.mjs
```

## Credits

Built by **JudyFan & Arlo Films**

Agent runtime from the [Open Agentic Web](https://github.com/cognizant-ai-labs/open-agentic-web) reference implementation by Cognizant.
