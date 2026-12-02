/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ALGOLIA_APP_ID: string;\n  readonly VITE_CONDUIT_APP_KEY: string;
  readonly VITE_ALGOLIA_SEARCH_API_KEY: string;
  readonly VITE_ALGOLIA_INDEX_NAME: string;
  readonly VITE_ALGOLIA_AGENT_ID: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
