# n8n-nodes-seedance26 — Seedance 2.6 API Node for n8n

[![Powered by MuAPI](https://img.shields.io/badge/Powered%20by-MuAPI-6366f1?style=flat-square)](https://muapi.ai)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> **Status:** Seedance 2.6 is live on [MuAPI](https://muapi.ai/seedance-2.6): six endpoints, 720p / 1080p / 4K output, 4–30 second clips with native audio.

n8n community node for the **Seedance 2.6 API** via [MuAPI](https://muapi.ai/seedance-2.6). Create a key at [muapi.ai/access-keys](https://muapi.ai/access-keys).

## Operations

| Category | Endpoint | Inputs |
| --- | --- | --- |
| Text to Video | `seedance-2.6-intl-text-to-video` | prompt, aspect ratio |
| Image to Video | `seedance-2.6-intl-image-to-video` | prompt, image URL |
| First & Last Frame | `seedance-2.6-intl-first-last-frame` | prompt, first and last frame URLs |
| Reference to Video | `seedance-2.6-intl-reference-to-video` | prompt, up to 10 image, 5 video and 5 audio reference URLs |
| Video Edit | `seedance-2.6-intl-video-edit` | prompt, video URL, optional image/audio references (output keeps the source length) |
| Video Extend | `seedance-2.6-intl-video-extend` | prompt, video URL, duration of new footage |

Pick the **Model** for each operation: Intl (default), Standard, or Spicy (`seedance-2.6-spicy-*`, relaxed moderation, same inputs).

Shared options: **Resolution** `720p` / `1080p` / `4k` (no 480p), **Duration** 4–30 seconds, **Generate Audio**, **Seed**.

## Pricing

Pay per second of output (pricing is billed per generation, no subscription):

| Resolution | Without reference video | With reference / source video |
| --- | --- | --- |
| 720p | ~~$0.38/s~~ **$0.361/s** | ~~$0.23/s~~ **$0.2185/s** |
| 1080p | ~~$0.95/s~~ **$0.9025/s** | ~~$0.575/s~~ **$0.54625/s** |
| 4K | ~~$1.52/s~~ **$1.444/s** | ~~$0.92/s~~ **$0.874/s** |

With reference or source video (reference-to-video with video references, video edit, video extend) the lower rate applies to both the billed reference footage and the output. Each clip counts at least 2 seconds, billed input is at least two thirds of the output, and reference footage is capped at 30 seconds in total. Reference images and audio add no charge. Example: a 5 s 720p text-to-video clip costs $1.805 (list $1.90).

Standard and Intl endpoints carry a standing **5% off** (list price shown struck through). Seedance 2.6 Spicy is priced at list x1.15 with no discount: [muapi.ai/seedance-2.6-spicy](https://muapi.ai/seedance-2.6-spicy).

## Installation

Build from source:

```bash
git clone https://github.com/Anil-matcha/n8n-nodes-seedance26.git
cd n8n-nodes-seedance26
npm install && npm run build
```

Add a **Seedance 2.6 API** credential with your MuAPI key (sent as `x-api-key`).

## Related projects

- [Seedance 2.6 on MuAPI](https://muapi.ai/seedance-2.6) — landing page, endpoints and pricing
- [Seedance 2.6 Spicy on MuAPI](https://muapi.ai/seedance-2.6-spicy) — relaxed-moderation tier, same six modes
- [MuAPI video generation guide](https://muapi.ai/docs/video-generation) — shared async workflow
- [MuAPI API keys](https://muapi.ai/access-keys) — create a key
- [Seedance-2.6-API](https://github.com/Anil-matcha/Seedance-2.6-API) — Python guide
- [seedance-2.6-mcp](https://github.com/Anil-matcha/seedance-2.6-mcp) — MCP server
- [seedance-2.6-comfyui](https://github.com/Anil-matcha/seedance-2.6-comfyui) — ComfyUI nodes
- [n8n-nodes-seedance26](https://github.com/Anil-matcha/n8n-nodes-seedance26) — n8n node
- [Seedance-2.6-Spicy-API](https://github.com/Anil-matcha/Seedance-2.6-Spicy-API) — Seedance 2.6 Spicy project
- [Seedance-3-API](https://github.com/Anil-matcha/Seedance-3-API) — Seedance 3 project
- [awesome-seedance-2.5-api-prompts](https://github.com/Anil-matcha/awesome-seedance-2.5-api-prompts) — Seedance 2.5 prompts
- [awesome-ai-video-models](https://github.com/Anil-matcha/awesome-ai-video-models) — video model hub
- [n8n-nodes-muapi](https://github.com/SamurAIGPT/n8n-nodes-muapi) — 60+ MuAPI models in n8n

<sub>Keywords: Seedance 2.6 n8n, Seedance 2.6 API, Seedance 2.6 automation, n8n AI video.</sub>

> ⚠️ Output must comply with MuAPI's terms and applicable law.

## License

MIT. See [LICENSE](LICENSE).
