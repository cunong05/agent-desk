import { AsentumClient, TESTNET_CHAIN_ID } from '@asentum/sdk';

const COUNTER = 'ase1d4k4ynef9k5phzz67k3dzry8f09vvau7q8khtw';
const client = new AsentumClient('https://testnet.asentum.com', {
  expectedChainId: TESTNET_CHAIN_ID,
});

const value = await client.view(COUNTER, 'get', []);
console.log(JSON.stringify({ contract: COUNTER, value: String(value) }, null, 2));
