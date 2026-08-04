<template>
  <div v-if="show" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50" @click.self="close">
    <div class="bg-white rounded-2xl p-6 w-full max-w-md mx-4 shadow-2xl">
      <h3 class="text-xl font-semibold text-gray-800 mb-4">{{ isFolder ? 'Edit Folder' : 'Edit Bookmark' }}</h3>
      
      <!-- Site Form -->
      <div v-if="!isFolder">
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input v-model="formData.name" type="text" class="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-1">URL</label>
          <input v-model="formData.url" type="text" class="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500" placeholder="https://example.com" />
        </div>
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-1">Icon URL (optional)</label>
          <input v-model="formData.iconUrl" type="text" class="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500" placeholder="Leave empty for auto-favicon" />
        </div>
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-1">Background Color</label>
          <input v-model="formData.bg" type="color" class="w-full h-10 px-1 border rounded-lg cursor-pointer" />
        </div>
      </div>

      <!-- Folder Form -->
      <div v-else>
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-1">Folder Name</label>
          <input v-model="formData.name" type="text" class="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-2">Sites</label>
          <div v-for="(site, index) in formData.sites" :key="index" class="flex gap-2 mb-2">
            <input v-model="site.name" type="text" placeholder="Name" class="flex-1 px-2 py-1.5 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500" />
            <input v-model="site.url" type="text" placeholder="URL" class="flex-1 px-2 py-1.5 border rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500" />
            <button @click="removeSite(index)" class="px-2 py-1 text-red-500 hover:bg-red-50 rounded">✕</button>
          </div>
          <button @click="addSite" class="text-sm text-blue-600 hover:text-blue-700 font-medium">+ Add Site</button>
        </div>
      </div>

      <div class="flex justify-end gap-3 mt-6">
        <button @click="close" class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
        <button @click="save" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Save</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useConfigStore } from '../store/useConfig'

const props = defineProps({
  show: Boolean,
  item: Object
})

const emit = defineEmits(['close', 'save'])

const store = useConfigStore()

const formData = ref({
  name: '',
  url: '',
  iconUrl: '',
  bg: '#ffffff',
  sites: []
})

const isFolder = computed(() => props.item?.type === 'folder')

watch(() => props.item, (item) => {
  if (item) {
    formData.value = JSON.parse(JSON.stringify(item))
    if (!formData.value.bg) formData.value.bg = '#ffffff'
    if (!formData.value.sites) formData.value.sites = []
  }
}, { immediate: true })

const addSite = () => {
  formData.value.sites.push({ name: '', url: '' })
}

const removeSite = (index) => {
  formData.value.sites.splice(index, 1)
}

const close = () => {
  emit('close')
}

const save = () => {
  if (!formData.value.name.trim()) return
  
  const data = {
    id: props.item.id,
    type: isFolder.value ? 'folder' : 'site',
    ...formData.value
  }
  
  emit('save', data)
}
</script>
