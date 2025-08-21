declare module '*.vue' {
  import { DefineComponent } from 'vue';
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/ban-types
  const component: DefineComponent<{}, {}, any>;
  export default component;
}

declare module '*.json' {
  const value: any;
  export default value;
}

declare module 'vue-i18n' {
  import messages from '@/locales/messages.en.json';

  type Translation = string | { [key: string]: Translation };

  export type DefineLocaleMessage = typeof messages & Translation;
}
