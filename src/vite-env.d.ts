/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_LOGS_ENDPOINT: string;
  readonly VITE_FILTERS_ENDPOINT: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
