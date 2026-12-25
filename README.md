# Google Flow API Alternative powered by Veo 3.1

[Explore the Veo 3.1 API](https://beatapi.io/veo-3.1-api) · [Veo 3.1 prompt gallery](https://github.com/BeatAPI/awesome-veo-3-1-prompts) · [Google Flow API guide](https://beatapi.io/blog/google-flow-api) · [Request fields](https://beatapi.io/docs/api-reference/video-api/veo-3-1)

Generate Nano Banana 3 keyframes and Veo 3.1 clips over MCP. One BeatAPI key covers the workflow. Google Flow has no public API. This independent integration uses BeatAPI REST endpoints without Google subscription cookies, browser automation or a Google Cloud billing account.

[Read the Veo 3.1 pricing guide on GitBook](https://wmhub.gitbook.io/beatapi/model-guides/google-flow-api-veo-3-1-alternative-guide) · [Preview episode 13 on Spotify](https://open.spotify.com/embed/episode/6pMTWzcyttHGy3IdKzak3k)

## Budget an eight-second shot

Native audio is included. Prices in USD per clip, checked [December 23, 2026](https://api.beatapi.io/v1/pricing).

| Tier | 720p | 1080p | 4K | 10 clips at 1080p | Vertex AI comparison for 10 |
|---|---:|---:|---:|---:|---:|
| Lite | $0.15 | $0.25 | $0.75 | $2.50 | $6.40 (60.9% less on BeatAPI) |
| Fast | $0.30 | $0.40 | $0.90 | $4.00 | $9.60 (58.3% less on BeatAPI) |

[Comparison assumptions](https://beatapi.io/blog/google-flow-api) exclude image generation. Failed Veo tasks receive a full automatic refund. A local timeout can leave a billable job running. Save the task ID before polling.

## Make a keyframe, then animate it

Install Node.js 22+ and add this stdio server to an MCP client. Pass `BEATAPI_API_KEY` through the client's protected environment for live requests. Estimates work without credentials.

```json
{"mcpServers":{"beatapi-flow":{"command":"npx","args":["-y","@beatapi/google-flow-mcp"]}}}
```

1. Call `veo_estimate` with `{"quality":"fast","resolution":"1080p","clips":10}` to check the $4.00 video budget offline.
2. After approval, call `make_keyframe` with `{"prompt":"Blue glass bottle on wet slate","confirm":true}`. This creates a separately billed Nano Banana 3 image at 2K.
3. Pass the returned ID to `flow_task` as `{"id":"task_..."}`. Respect poll_after_seconds. On success, copy the image URL from output.media.
4. Call `veo_video` with `{"prompt":"Slow dolly toward the bottle","quality":"lite","resolution":"720p","frame":"https://example.org/replace-me.png","confirm":true}`. Replace the URL or omit frame for text-only generation. Poll the new ID with `flow_task`.

Only approve prompts and media you have permission to send. Stop on failed status and review the error before trying another job.

## Glama

[![BeatAPI Google Flow MCP server](https://glama.ai/mcp/servers/BeatAPI/google-flow-mcp/badges/score.svg)](https://glama.ai/mcp/servers/BeatAPI/google-flow-mcp)

[Browse the tools and quality score](https://glama.ai/mcp/servers/BeatAPI/google-flow-mcp) or try the local cost estimator in [MCP Inspector](https://glama.ai/mcp/inspector).

## Local verification

Run `npm test` to launch a local stdio client and check discovery and estimates. No paid rendering is required.

## Video examples

[Veo 3.1 Prompts & Google Flow Video Prompts](https://github.com/BeatAPI/awesome-veo-3-1-prompts) features 220 community video cases, including 40 with creator prompt excerpts.

MIT license.
