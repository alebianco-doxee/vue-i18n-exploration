import vueI18n from '@intlify/eslint-plugin-vue-i18n';
import vue from 'eslint-plugin-vue';

export default [
  ...vue.configs['flat/recommended'],
  {
    rules: {
      'vue/max-attributes-per-line': 'off',
    },
  },
  ...vueI18n.configs.recommended,
  {
    rules: {
      '@intlify/vue-i18n/no-dynamic-keys': 'error',
      '@intlify/vue-i18n/no-missing-keys-in-other-locales': [
        'error',
        {
          ignoreLocales: ['en'],
        },
      ],
      '@intlify/vue-i18n/no-unknown-locale': 'error',
      '@intlify/vue-i18n/sfc-locale-attr': ['warn', 'always'],
      '@intlify/vue-i18n/no-unused-keys': [
        'error',
        {
          src: './src',
          extensions: ['.ts', '.vue'],
        },
      ],
    },
    settings: {
      'vue-i18n': {
        localeDir: {
          pattern: './src/locales/*.{json,json5,yaml,yml}',
          localeKey: 'file',
        },

        // Specify the version of `vue-i18n` you are using.
        // If not specified, the message will be parsed twice.
        messageSyntaxVersion: '^11.0.0',
      },
    },
  },
];
