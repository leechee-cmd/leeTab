<template>
  <div 
    class="fixed inset-0 bg-cover bg-center transition-all duration-500"
    :style="{ backgroundImage: `url(${wallpaper})` }"
    @error="handleError"
  >
    <div class="absolute inset-0 bg-black/25"></div>
  </div>
  <div 
    v-if="loadFailed"
    class="fixed inset-0 bg-gradient-to-br from-slate-900 to-slate-800 -z-10"
  ></div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useConfigStore } from '../store/useConfig'

const store = useConfigStore()
const { wallpaper } = storeToRefs(store)

const loadFailed = ref(false)

const handleError = () => {
  loadFailed.value = true
}

watch(wallpaper, () => {
  loadFailed.value = false
})
</script>
