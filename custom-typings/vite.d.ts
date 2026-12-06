// Minimal `import.meta.env` declaration. The app only consumes `MODE` (the
// vite replacement for `process.env.NODE_ENV`); `vite/client` is not referenced
// because its `import.meta.glob` overload does not match how locale modules are
// loaded here.
interface ImportMetaEnv {
  readonly MODE: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
  glob(pattern: string): {
    [path: string]: () => Promise<{ default: unknown }>;
  };
}
