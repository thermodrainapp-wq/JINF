/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional form endpoint (Formspree, Netlify, your own API). Falls back to a mail draft. */
  readonly VITE_CONTACT_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
