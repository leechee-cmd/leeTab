<template>
  <div
    class="add-card flex flex-col items-center cursor-pointer"
    @click="$emit('click')"
  >
    <div
      class="flex items-center justify-center border-2 border-dashed border-white/40 rounded-[22%] transition-transform duration-200 hover:scale-105"
      :style="{ width: size + 'px', height: size + 'px' }"
    >
      <svg class="w-8 h-8 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
      </svg>
    </div>
    <span class="mt-2 text-sm text-white text-center drop-shadow-md">Add</span>
  </div>
</template>

<script setup>
defineProps({
  size: {
    type: Number,
    default: 80
  }
})

defineEmits(['click'])
</script>
