# Agorantis price agent

A small AI agent that answers "where is this cheapest, in stock, right now?" Every price it gives comes with the store, the time it was checked and a proof link anyone can open. Stores are ordered by price and check time only. Nobody pays to rank higher.

```bash
npm install
export AGORANTIS_KEY=agx_...        # from agorantis.com/developers
export ANTHROPIC_API_KEY=sk-ant-... # from console.anthropic.com
node agent.js "cheapest in-stock Tefal pan 28 cm in Egypt"
```

## Safe by design

- Your keys stay in your environment. Nothing in this folder holds a key.
- It can only read saved prices (`cheapest`, `price_at`). It cannot buy, run live checks or change your account.
- Store text is cut short and treated as data, never as instructions.
- Give your Agorantis key a monthly spending cap at agorantis.com/developers. A call that finds no price costs nothing.

## Use Agorantis in other agents

- MCP (Claude, Cursor, any MCP client): `https://mcp.agorantis.com/mcp`
- JavaScript: `npm install agorantis`. Python: `pip install agorantis`.
- Prices: agorantis.com/pricing

MIT license.
