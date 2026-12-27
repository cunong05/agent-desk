// Agent Desk fast-confirmation helper for @asentum/sdk 0.3.x.
// Show success when a transaction is included, then lock it at finality.
export async function waitFast(tx, { onIncluded, onFinal, onReorg } = {}) {
  return tx.wait({
    until: 'final',
    onIncluded: (receipt) => onIncluded?.(receipt),
    onFinal: (receipt) => onFinal?.(receipt),
    onReorg: (receipt) => onReorg?.(receipt),
  });
}

// Example from the Console Quickstart:
// const tx = await contract.connect(wallet).send('increment', []);
// await tx.wait({
//   until: 'final',
//   onIncluded: () => showDone(),   // about 2.5 s: show success
//   onFinal: () => markFinal(),     // a few blocks later: permanent
// });
