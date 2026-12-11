# n8n-nodes-seedance26 — Seedance 2.6 API Node for n8n

[![Powered by MuAPI](https://img.shields.io/badge/Powered%20by-MuAPI-6366f1?style=flat-square)](https://muapi.ai)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> **Status:** Seedance 2.6 is available on [MuAPI](https://muapi.ai/seedance-2.6). Join the waitlist on that page to get access. Reported highlights: single takes up to 45 seconds and up to 70 reference inputs. Endpoint IDs below follow the `seedance-2.6-*` pattern and can be overridden by environment variable; Seedance 2.5 is live for everyone today.

n8n community node for the **Seedance 2.6 API** via [MuAPI](https://muapi.ai/seedance-2.6). Create a key at [muapi.ai/access-keys](https://muapi.ai/access-keys).

## Operations

| Category | Endpoint | Inputs |
| --- | --- | --- |
| Text to Video | `seedance-2.6-text-to-video` | prompt |
| Image to Video | `seedance-2.6-image-to-video` | prompt, image URL |
| Reference to Video | `seedance-2.6-reference-to-video` | prompt, reference URLs |

Request Seedance 2.6 access via the waitlist at [muapi.ai/seedance-2.6](https://muapi.ai/seedance-2.6). To automate live Seedance 2.5 today, use [n8n-nodes-muapi](https://github.com/SamurAIGPT/n8n-nodes-muapi) or the [Seedance 2.5 page](https://muapi.ai/seedance-2.5).

## Installation

Build from source (not yet published to npm):

```bash
git clone https://github.com/Anil-matcha/n8n-nodes-seedance26.git
cd n8n-nodes-seedance26
npm install && npm run build
```

Add a **Seedance 2.6 API** credential with your MuAPI key (sent as `x-api-key`).

## Related projects

- [Seedance 2.6 on MuAPI](https://muapi.ai/seedance-2.6) — landing page and launch status
- [MuAPI video generation guide](https://muapi.ai/docs/video-generation) — shared async workflow
- [MuAPI API keys](https://muapi.ai/access-keys) — create a key
- [Seedance-2.6-API](https://github.com/Anil-matcha/Seedance-2.6-API) — Python guide
- [seedance-2.6-mcp](https://github.com/Anil-matcha/seedance-2.6-mcp) — MCP server
- [seedance-2.6-comfyui](https://github.com/Anil-matcha/seedance-2.6-comfyui) — ComfyUI nodes
- [n8n-nodes-seedance26](https://github.com/Anil-matcha/n8n-nodes-seedance26) — n8n node
- [Seedance-3-API](https://github.com/Anil-matcha/Seedance-3-API) — Seedance 3 project
- [awesome-seedance-2.5-api-prompts](https://github.com/Anil-matcha/awesome-seedance-2.5-api-prompts) — Seedance 2.5 prompts
- [awesome-ai-video-models](https://github.com/Anil-matcha/awesome-ai-video-models) — video model hub
- [n8n-nodes-muapi](https://github.com/SamurAIGPT/n8n-nodes-muapi) — 60+ MuAPI models in n8n

<sub>Keywords: Seedance 2.6 n8n, Seedance 2.6 API, Seedance 2.6 automation, n8n AI video.</sub>

> ⚠️ Output must comply with MuAPI's and the underlying provider's terms and applicable law.

## License

MIT. See [LICENSE](LICENSE).
