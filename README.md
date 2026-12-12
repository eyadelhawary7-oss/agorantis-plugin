# Agorantis

Product prices and stock at shops, each with the shop's own page and the time it was checked. Shops are ordered by price and check time only. No one can pay to rank higher, and no one gets hidden.

This repository holds only the files an AI agent needs to connect to Agorantis.

## Connect

MCP server (remote, streamable HTTP):

```
https://mcp.agorantis.com/mcp
```

Sign in with your Agorantis account when your agent asks, or send an Agorantis key as a bearer token. Steps for each assistant: https://agorantis.com/connect

## What is here

| File | For |
|---|---|
| `.mcp.json` | Grok Build and other agents that read this file |
| `mcp.json` and `.cursor-plugin/plugin.json` | Cursor |
| `skills/agorantis/SKILL.md` | Agents that use skills, such as Hermes and OpenClaw |
| `gemini-extension.json` | Gemini CLI |
| `examples/price-agent/` | A small example agent built on Agorantis |

## Gemini CLI

```
gemini extensions install https://github.com/Agorantis/agorantis-plugin
```

Gemini CLI reads `gemini-extension.json` and connects to the Agorantis MCP server. Sign in with your Agorantis account when it asks.

## Example agent

`examples/price-agent` is a small agent that answers "where is this cheapest, in stock, right now?" Every price comes with its store, check time and proof link. It can only read saved prices: it cannot buy, run live checks or change your account. Your keys stay in your own environment. Steps are in its README.

## Help

support@agorantis.com
