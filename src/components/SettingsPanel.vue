<template>
  <div v-if="show" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50" @click.self="close">
    <div class="bg-white rounded-2xl p-6 w-full max-w-md mx-4 shadow-2xl">
      <h3 class="text-xl font-semibold text-gray-800 mb-4">Settings</h3>
      
      <!-- Search Bar Toggle -->
      <div class="flex items-center justify-between py-3 border-b">
        <span class="text-gray-700">Show Search Bar</span>
        <button 
          @click="toggleSearch"
          :class="settings.showSearch ? 'bg-blue-600' : 'bg-gray-300'"
          class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
        >
          <span 
            :class="settings.showSearch ? 'translate-x-5' : 'translate-x-1'"
            class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
          />
        </button>
      </div>

      <!-- Search Engine -->
      <div class="py-3 border-b">
        <label class="block text-gray-700 mb-2">Default Search Engine</label>
        <select 
          v-model="localEngine"
          @change="updateEngine"
          class="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="bing">Bing</option>
          <option value="google">Google</option>
          <option value="baidu">Baidu</option>
          <option value="duckduckgo">DuckDuckGo</option>
        </select>
      </div>

      <!-- Wallpaper URL -->
      <div class="py-3 border-b">
        <label class="block text-gray-700 mb-2">Wallpaper URL</label>
        <input 
          v-model="localWallpaper"
          type="text"
          class="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 mb-2"
          placeholder="https://..."
        />
        <button @click="resetWallpaper" class="text-sm text-blue-600 hover:text-blue-700">Reset to Default</button>
      </div>

      <!-- Data Export/Import -->
      <div class="py-3">
        <label class="block text-gray-700 mb-2">Data Management</label>
        <div class="flex gap-2">
          <button @click="exportData" class="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
            Export JSON
          </button>
          <label class="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 cursor-pointer text-center">
            Import JSON
            <input type="file" accept=".json" @change="importData" class="hidden" />
          </label>
        </div>
      </div>

      <div class="flex justify-end mt-6">
        <button @click="close" class="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">Close</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useConfigStore } from '../store/useConfig'
import { exportData as exportDataUtil, importData as importDataUtil } from '../utils/storage'

const store = useConfigStore()
const { settings } = storeToRefs(store)

const show = defineModel('show')
const localEngine = ref(settings.value.searchEngine)
const localWallpaper = ref(settings.value.wallpaper)

const toggleSearch = () => {
  store.updateSettings({ showSearch: !settings.value.showSearch })
}

const updateEngine = () => {
  store.updateSettings({ searchEngine: localEngine.value })
}

const resetWallpaper = () => {
  const defaultWallpaper = 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1920&q=80'
  localWallpaper.value = defaultWallpaper
  store.updateSettings({ wallpaper: defaultWallpaper })
}

const exportData = () => {
  exportDataUtil(store.exportData())
}

const importData = async (e) => {
  const file = e.target.files[0]
  if (!file) return
  try {
    const data = await importDataUtil(file)
    store.importData(data)
    alert('Data imported successfully!')
    close()
  } catch (err) {
    alert('Failed to import: ' + err.message)
  }
  e.target.value = ''
}

const close = () => {
  show.value = false
}
</script>
