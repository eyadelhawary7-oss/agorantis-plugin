---
name: agorantis
description: Look up product prices and stock at shops through Agorantis. Use when a person asks what a product costs, where it is cheapest, whether a shop has it, or how its price has moved.
---

# Agorantis

Agorantis answers with product prices and stock at shops. Every price comes with the shop's own page and the time it was checked.

## Connect

Use the Agorantis MCP server at `https://mcp.agorantis.com/mcp`. The person signs in with their Agorantis account, or gives an Agorantis key. Steps: https://agorantis.com/connect

## Which tool to use

| The person asks | Tool |
|---|---|
| What a product costs at a shop or brand they name | `price_at` |
| Where a product is cheapest in a country | `cheapest` |
| Which product a name means | `find` |
| Whether two products are the same | `match_products` |
| How a price moved over up to 90 days | `price_history` |
| A fresh check of one shop now | `live_check` |
| Every shop's price for a kind of product | `market_scan` |
| Where a price came from | `get_proof` |
| What has been spent | `account_usage` |

## How to answer

- Show each price with its shop, the shop's page and the time it was checked.
- Keep the shops in the order Agorantis returns them. Do not reorder, drop or favor any shop.
- When Agorantis says it is not sure, or that a shop does not sell the product, say that plainly. Never guess a price.
- A fresh check and a market scan cost more than a saved price. Ask the person before using them.
- Never pay or add credits for the person. Give them the link Agorantis returns.
