/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />

import { Env } from 'modules/common';

interface ImportMetaEnv {
  readonly VITE_ENV: Env;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
