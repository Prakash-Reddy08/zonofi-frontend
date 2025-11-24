export function createLazyStringsObject<T extends Record<string, any>>(
  getter: () => T
): T {
  return new Proxy({} as T, {
    get(_target, prop) {
      const obj = getter();
      return obj[prop as keyof T];
    },
    ownKeys() {
      return Reflect.ownKeys(getter());
    },
    getOwnPropertyDescriptor(_target, prop) {
      const obj = getter();
      return Object.getOwnPropertyDescriptor(obj, prop);
    },
    has(_target, prop) {
      const obj = getter();
      return prop in obj;
    },
  });
}

export function createLazyStringsArray<T extends any[]>(getter: () => T): T {
  return new Proxy([] as any as T, {
    get(_target, prop) {
      const arr = getter();
      // Handle numeric indices
      if (typeof prop === 'string' && !isNaN(Number(prop))) {
        return arr[Number(prop)];
      }
      // Handle array properties and methods
      if (prop === 'length') return arr.length;
      return (arr as any)[prop];
    },
    ownKeys() {
      const arr = getter();
      return Reflect.ownKeys(arr);
    },
    getOwnPropertyDescriptor(_target, prop) {
      const arr = getter();
      return Object.getOwnPropertyDescriptor(arr, prop);
    },
    has(_target, prop) {
      const arr = getter();
      return prop in arr;
    },
  });
}
