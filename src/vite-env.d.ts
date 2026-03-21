/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_LOGS_ENDPOINT: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
