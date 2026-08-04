<template>
  <div v-if="show" class="fixed top-6 left-1/2 -translate-x-1/2 z-20 w-full px-4">
    <div class="max-w-3xl mx-auto flex items-center gap-3 h-16 rounded-2xl bg-white/55 backdrop-blur-md px-4 shadow-lg">
      <div class="flex items-center gap-2 flex-1">
        <svg class="w-5 h-5 text-orange-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
        <select 
          v-model="localEngine"
          @change="updateEngine"
          class="bg-transparent text-sm text-gray-700 font-medium outline-none cursor-pointer"
        >
          <option value="bing">Bing</option>
          <option value="google">Google</option>
          <option value="baidu">Baidu</option>
          <option value="duckduckgo">DuckDuckGo</option>
        </select>
      </div>
      <input
        ref="inputRef"
        v-model="query"
        @keyup.enter="handleSearch"
        type="text"
        placeholder="Search or enter URL..."
        class="flex-1 bg-transparent outline-none text-gray-800 placeholder-gray-500 text-base"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useConfigStore } from '../store/useConfig'
import { search } from '../utils/search'

const store = useConfigStore()
const { showSearch, searchEngine } = storeToRefs(store)

const show = computed(() => showSearch.value)
const localEngine = ref(searchEngine.value)
const query = ref('')
const inputRef = ref(null)

const updateEngine = () => {
  store.updateSettings({ searchEngine: localEngine.value })
}

const handleSearch = () => {
  if (query.value.trim()) {
    search(query.value.trim(), searchEngine.value)
    query.value = ''
  }
}
</script>
