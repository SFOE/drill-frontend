<template>
  <!--
    Shown for every result with a canton config, including 98 (cantonal
    geoservice unavailable / geo-blocked): the cantonal geoportal and energy
    service are separate websites and usually still reachable by the user.
  -->
  <div v-if="wmsConfig" class="geoportal-link-container">
    <p class="infobox-information-title">{{ t('infobox_information_title') }}:</p>
    <div class="link-list">
      <a
        v-if="wmsConfig.cantonal_energy_service_url"
        :href="wmsConfig.cantonal_energy_service_url"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ t('cantonal_energy_service_call_to_action') }}
      </a>
      <a
        v-if="wmsConfig.thematic_geoportal_url"
        :href="wmsConfig.thematic_geoportal_url"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ t('thematic_geoportal_call_to_action') }}
      </a>
      <a :href="t('suitability_heating_url')" target="_blank" rel="noopener noreferrer">
        {{ t('suitability_heating_call_to_action') }}
      </a>
      <!-- For 98, source_values is a technical placeholder, not cantonal data -->
      <p v-if="sourceValues && harmonizedValue !== 98" class="source-values">
        {{ t('source_values') }}: "{{ sourceValues }}"
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { CantonWmsConfig } from '@/types/wms'

const { t } = useI18n()

defineProps<{
  harmonizedValue: number
  wmsConfig: CantonWmsConfig | null
  sourceValues?: string
}>()
</script>

<style scoped>
.source-values {
  font-size: 0.75rem;
  color: var(--color-muted);
  margin-top: 0.5rem;
}

@media (max-width: 768px) {
  .link-list {
    width: 100%;
    align-items: center;
    text-align: center;
  }
}
</style>
