import VueI18nPlugin from '@intlify/unplugin-vue-i18n/rspack';
import { defineConfig } from '@rsbuild/core';
import { pluginVue } from '@rsbuild/plugin-vue';

import { resolve } from 'node:path';

export default defineConfig(({ envMode, env }) => {
  const isDev = env === 'development';

  return {
    html: {
      template: './src/index.html',
    },
    resolve: {
      alias: {
        '@': resolve(__dirname, './src'),
      },
    },
    source: {
      entry: {
        index: './src/main.ts',
      },
    },
    tools: {
      rspack: {
        plugins: [
          VueI18nPlugin({
            include: [resolve(__dirname, './src/locales/*.json')],
          }),
        ],
      },
    },
    plugins: [pluginVue()],
  };
});
