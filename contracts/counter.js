// counter.js: the smallest useful contract
const KEY = 'count';
({
  increment() {
    const n = BigInt(storage.get(KEY) || '0') + 1n;
    storage.set(KEY, n.toString());
    emit('Incremented', { value: n.toString() });
    return n.toString();
  },
  get() {
    return storage.get(KEY) || '0';
  },
});
