<template>
  <div class="grid grid-cols-4 gap-x-9 gap-y-10 max-w-4xl mx-auto px-4 py-8">
    <!-- Site Icons -->
    <SiteIcon
      v-for="item in items"
      :key="item.id"
      v-if="item.type === 'site'"
      :item="item"
      :size="iconSize"
      @edit="handleEdit"
      @delete="handleDelete"
    />
    
    <!-- Folder Cards -->
    <FolderCard
      v-for="item in items"
      :key="item.id"
      v-if="item.type === 'folder'"
      :item="item"
      :size="iconSize"
      @edit="handleEdit"
      @delete="handleDelete"
    />
    
    <!-- Add Card -->
    <AddCard :size="iconSize" @click="showAddMenu = true" />
    
    <!-- Quick Add Menu -->
    <div
      v-if="showAddMenu"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      @click.self="showAddMenu = false"
    >
      <div class="bg-white rounded-2xl p-6 w-full max-w-xs mx-4 shadow-2xl">
        <h3 class="text-lg font-semibold text-gray-800 mb-4">Add New</h3>
        <button 
          @click="startAdd('site')"
          class="w-full py-3 mb-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Bookmark
        </button>
        <button 
          @click="startAdd('folder')"
          class="w-full py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
        >
          Folder
        </button>
      </div>
    </div>

    <!-- Edit Modal -->
    <EditModal
      :show="showEditModal"
      :item="editingItem"
      @close="closeEditModal"
      @save="handleSave"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useConfigStore } from '../store/useConfig'
import SiteIcon from './SiteIcon.vue'
import FolderCard from './FolderCard.vue'
import AddCard from './AddCard.vue'
import EditModal from './EditModal.vue'

const store = useConfigStore()
const { items } = storeToRefs(store)

const showAddMenu = ref(false)
const showEditModal = ref(false)
const editingItem = ref(null)
const iconSize = ref(80)

// Responsive icon size
const updateIconSize = () => {
  if (window.innerWidth < 640) {
    iconSize.value = 60
  } else {
    iconSize.value = 80
  }
}

onMounted(() => {
  updateIconSize()
  window.addEventListener('resize', updateIconSize)
})

const startAdd = (type) => {
  showAddMenu.value = false
  const newItem = {
    id: Date.now(),
    type,
    name: type === 'folder' ? 'New Folder' : 'New Bookmark',
    url: type === 'site' ? 'https://' : undefined,
    iconUrl: '',
    bg: '#ffffff',
    sites: type === 'folder' ? [{ name: '', url: '' }] : undefined
  }
  editingItem.value = newItem
  showEditModal.value = true
}

const handleEdit = (id) => {
  const item = items.value.find(i => i.id === id)
  if (item) {
    editingItem.value = JSON.parse(JSON.stringify(item))
    showEditModal.value = true
  }
}

const handleDelete = (id) => {
  if (confirm('Are you sure you want to delete this?')) {
    store.deleteItem(id)
  }
}

const handleSave = (data) => {
  if (data.id && items.value.find(i => i.id === data.id)) {
    store.updateItem(data.id, data)
  } else {
    store.addItem(data)
  }
  closeEditModal()
}

const closeEditModal = () => {
  showEditModal.value = false
  editingItem.value = null
}
</script>
