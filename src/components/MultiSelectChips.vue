<script setup lang="ts" generic="T extends string">
defineProps<{
  options: T[]
  modelValue: T[]
}>()

const emit = defineEmits<{
  'update:modelValue': [value: T[]]
}>()

function toggle(option: T, current: T[]) {
  const next = current.includes(option)
    ? current.filter((v) => v !== option)
    : [...current, option]
  emit('update:modelValue', next)
}
</script>

<template>
  <div class="ci-chips">
    <button
      v-for="opt in options"
      :key="opt"
      type="button"
      class="ci-chip"
      :class="{ 'ci-chip--active': modelValue.includes(opt) }"
      @click="toggle(opt, modelValue)"
    >
      {{ opt.charAt(0).toUpperCase() + opt.slice(1) }}
    </button>
  </div>
</template>
