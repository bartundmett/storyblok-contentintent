<script setup lang="ts">
import { computed } from 'vue'
import { useFieldPlugin } from '@storyblok/field-plugin/vue3'
import { createDefault, validateContent } from '../defaults'
import {
  PURPOSE_OPTIONS,
  FUNNEL_STAGE_OPTIONS,
  TONE_OPTIONS,
} from '../types'
import type { ContentIntent, Purpose, FunnelStage, Tone } from '../types'
import SingleSelect from './SingleSelect.vue'
import MultiSelectChips from './MultiSelectChips.vue'
import TagInput from './TagInput.vue'
import ConstraintsField from './ConstraintsField.vue'

const plugin = useFieldPlugin<ContentIntent>({
  validateContent,
})

const model = computed<ContentIntent>(() => {
  if (plugin.type === 'loaded') {
    return plugin.data.content
  }
  return createDefault()
})

function update(patch: Partial<ContentIntent>) {
  if (plugin.type === 'loaded') {
    plugin.actions.setContent({ ...model.value, ...patch })
  }
}
</script>

<template>
  <div v-if="plugin.type === 'loaded'" class="ci-root">
    <div class="ci-field">
      <label class="ci-label">Purpose</label>
      <SingleSelect
        :options="PURPOSE_OPTIONS"
        :model-value="model.purpose"
        placeholder="Select purpose…"
        @update:model-value="(v: Purpose | null) => update({ purpose: v })"
      />
    </div>

    <div class="ci-field">
      <label class="ci-label">Audience</label>
      <TagInput
        :model-value="model.audience"
        placeholder="Add persona tag…"
        @update:model-value="(v: string[]) => update({ audience: v })"
      />
    </div>

    <div class="ci-field">
      <label class="ci-label">Funnel Stage</label>
      <SingleSelect
        :options="FUNNEL_STAGE_OPTIONS"
        :model-value="model.funnelStage"
        placeholder="Select stage…"
        @update:model-value="(v: FunnelStage | null) => update({ funnelStage: v })"
      />
    </div>

    <div class="ci-field">
      <label class="ci-label">Tone</label>
      <MultiSelectChips
        :options="TONE_OPTIONS"
        :model-value="model.tone"
        @update:model-value="(v: Tone[]) => update({ tone: v })"
      />
    </div>

    <div class="ci-field">
      <label class="ci-label">Constraints</label>
      <ConstraintsField
        :model-value="model.constraints"
        placeholder="Any constraints or guidelines…"
        @update:model-value="(v: string) => update({ constraints: v })"
      />
    </div>
  </div>
</template>
