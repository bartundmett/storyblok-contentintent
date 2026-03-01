<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  modelValue: string[]
  placeholder?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string[]]
}>()

const input = ref('')

function add(current: string[]) {
  const tag = input.value.trim()
  if (tag && !current.includes(tag)) {
    emit('update:modelValue', [...current, tag])
  }
  input.value = ''
}

function remove(current: string[], index: number) {
  emit('update:modelValue', current.filter((_, i) => i !== index))
}

function onKeydown(e: KeyboardEvent, current: string[]) {
  if (e.key === 'Enter') {
    e.preventDefault()
    add(current)
  } else if (e.key === 'Backspace' && input.value === '' && current.length > 0) {
    remove(current, current.length - 1)
  }
}
</script>

<template>
  <div class="ci-tag-input">
    <span
      v-for="(tag, i) in modelValue"
      :key="tag"
      class="ci-tag"
    >
      {{ tag }}
      <button type="button" class="ci-tag-remove" @click="remove(modelValue, i)">&times;</button>
    </span>
    <input
      v-model="input"
      type="text"
      class="ci-tag-field"
      :placeholder="modelValue.length === 0 ? (placeholder ?? 'Add tag…') : ''"
      @keydown="onKeydown($event, modelValue)"
    />
  </div>
</template>
