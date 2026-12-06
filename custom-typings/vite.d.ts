// Minimal `import.meta.env` declaration. The app only consumes `MODE` (the
// vite replacement for `process.env.NODE_ENV`); `vite/client` is not referenced
// because it declares many members the app does not use.
interface ImportMetaEnv {
  readonly MODE: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
