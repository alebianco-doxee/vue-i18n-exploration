<template>
  <p><strong>SFC with i18n custom block embedded</strong></p>
  <p />
  <p>with tag: <i18n-t keypath="local" /></p>
  <p>with interpolation: {{ t('local') }}</p>
  <p>missing key: {{ t('missing') }}</p>
  <!-- NOTE: using global keys with i18n-t tag messes up the "used key" evaluation of eslint? -->
  <p>fallback tag: <i18n-t keypath="global" scope="global" /></p>
  <p>fallback interpolation: {{ t('global') }}</p>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
const { t, messages } = useI18n();

console.log('embedded', messages.value);
</script>

<i18n locale="en" lang="json">
{
  "local": "🇬🇧 local value"
}
</i18n>

<i18n locale="it" lang="json">
{
  "local": "🇮🇹 valore locale"
}
</i18n>
