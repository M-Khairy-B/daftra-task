/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL for the PokéAPI (see `.env.example`). */
  readonly VITE_API_BASE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
