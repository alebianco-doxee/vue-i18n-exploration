import { createApp } from 'vue';
import '@/style.css';
import App from '@/App.vue';
import { createI18n } from 'vue-i18n';
import messages from '@intlify/unplugin-vue-i18n/messages';

// NOTE: types seems broken and content doesn't look directly usable as the guide suggest
console.log(messages);

import en from '@/locales/en.json';
import it from '@/locales/it.json';

createApp(App)
  .use(createI18n({ legacy: false, locale: 'it', messages: { en, it } }))
  .mount('#root');
