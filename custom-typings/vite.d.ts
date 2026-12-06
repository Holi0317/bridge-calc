interface ImportMeta {
  glob(pattern: string): {
    [path: string]: () => Promise<{ default: unknown }>;
  };
}
