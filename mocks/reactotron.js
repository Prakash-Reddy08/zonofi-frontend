const noop = () => {};
const chain = () => proxy;

// Proxy to safely absorb any chained calls
const proxy = new Proxy(noop, {
  get: () => chain,
  apply: () => chain,
});

const Reactotron = {
  configure: () => Reactotron,
  useReactNative: () => Reactotron,
  use: () => Reactotron,
  connect: () => Reactotron,
  clear: noop,
  log: noop,
  warn: noop,
  error: noop,
  display: noop,
  onCustomCommand: noop,
  send: noop,
  trackGlobalErrors: noop,
  setAsyncStorageHandler: noop,
};

// Default export (what most setups use)
export default Reactotron;

// Named export support (some setups import like this)
export { Reactotron };
