<template>
  <p><strong>SFC with i18n custom block from external file</strong></p>
  <p />
  <p>with tag: <i18n-t keypath="local2" /></p>
  <p>with interpolation: {{ t('local2') }}</p>
  <p>missing key: {{ t('missing') }}</p>
  <!-- NOTE: using global keys with i18n-t tag messes up the "used key" evaluation of eslint? -->
  <p>fallback tag: <i18n-t keypath="global" scope="global" /></p>
  <p>fallback interpolation: {{ t('global') }}</p>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
const { t, messages } = useI18n();

/**
  NOTE:
  I would expect the local useI18n instance to have the messages loaded
  from the external files of the i18n blocks.
  With the vite plugin it works as expected. with rspack it doesn't.
 */
console.log('external', messages.value);
</script>

<i18n locale="it" src="./it.json" />
<i18n locale="en" src="./en.json" />
