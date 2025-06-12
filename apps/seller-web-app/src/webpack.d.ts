declare const __webpack_init_sharing__: (scope: string) => Promise<void>;
declare const __webpack_share_scopes__: {
  default: unknown;
};

interface __WebpackModuleContainer {
  init(shareScope: unknown): Promise<void>;
  get(module: string): Promise<() => any>;
}

interface Window {
  [key: string]: any;
}
