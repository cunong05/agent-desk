# Agent Desk

Agent Desk is an AI-assisted Asentum testnet dashboard for deploying JavaScript contracts, monitoring wallet and contract activity, tracking daily XP quests, and managing RPC usage through the Asentum Developer Console and MCP.

The first version uses the public Asentum testnet, a Telegram wallet, and free-tier Developer RPC.

## Live testnet contract

- Counter: `ase1d4k4ynef9k5phzz67k3dzry8f09vvau7q8khtw`
- Chain ID: `1423`
- Source: [`contracts/counter.js`](contracts/counter.js)

## Current pieces

- `contracts/counter.js` is the exact JavaScript source read back from the deployed Counter contract.
- `src/fast-confirmation.mjs` shows transaction success at inclusion, then locks the result at finality.
- `src/read-counter.mjs` reads the live Counter value through the public testnet RPC.

## Run the read check

```bash
npm install
npm run read-counter
```

No private key, Console token, or RPC API key is stored in this repository.
