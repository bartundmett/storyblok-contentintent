<script setup lang="ts" generic="T extends string">
defineProps<{
  options: T[]
  modelValue: T | null
  placeholder?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: T | null]
}>()

function onChange(e: Event) {
  const val = (e.target as HTMLSelectElement).value
  emit('update:modelValue', (val || null) as T | null)
}
</script>

<template>
  <div class="ci-select-wrap">
    <select
      class="ci-select"
      :value="modelValue ?? ''"
      @change="onChange"
    >
      <option value="">{{ placeholder ?? 'Select…' }}</option>
      <option v-for="opt in options" :key="opt" :value="opt">
        {{ opt.charAt(0).toUpperCase() + opt.slice(1) }}
      </option>
    </select>
    <svg class="ci-select-chevron" viewBox="0 0 20 20" fill="currentColor">
      <path
        fill-rule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
        clip-rule="evenodd"
      />
    </svg>
  </div>
</template>
