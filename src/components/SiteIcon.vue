<template>
  <div
    class="site-icon-container flex flex-col items-center cursor-pointer group"
    :style="{ width: size + 'px' }"
    @click="handleClick"
    @contextmenu.prevent="handleContextMenu"
    @touchstart.passive="handleTouchStart"
    @touchend.passive="handleTouchEnd"
  >
    <div
      class="relative rounded-[22%] overflow-hidden shadow-md transition-transform duration-200 group-hover:scale-105 group-hover:shadow-xl"
      :style="{ 
        width: size + 'px', 
        height: size + 'px',
        backgroundColor: item.bg || '#ffffff'
      }"
    >
      <img
        v-if="iconUrl && !iconError"
        :src="iconUrl"
        :alt="item.name"
        class="w-full h-full object-contain p-3"
        @error="iconError = true"
      />
      <div
        v-else
        class="w-full h-full flex items-center justify-center text-2xl font-bold text-gray-700"
        :style="{ backgroundColor: item.bg || '#ffffff' }"
      >
        {{ initial }}
      </div>
    </div>
    <span class="mt-2 text-sm text-white text-center drop-shadow-md truncate max-w-full px-1">
      {{ item.name }}
    </span>

    <!-- Context Menu -->
    <div
      v-if="showMenu"
      class="fixed bg-white rounded-lg shadow-xl py-2 z-50 min-w-[120px]"
      :style="{ top: menuY + 'px', left: menuX + 'px' }"
      @click.stop
    >
      <button
        @click="emitAction('edit')"
        class="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 text-gray-700"
      >
        Edit
      </button>
      <button
        @click="emitAction('delete')"
        class="w-full px-4 py-2 text-left text-sm hover:bg-red-50 text-red-600"
      >
        Delete
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { getFaviconUrl, extractDomain, getInitial } from '../utils/favicon'

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  size: {
    type: Number,
    default: 80
  }
})

const emit = defineEmits(['click', 'edit', 'delete'])

const iconError = ref(false)
const showMenu = ref(false)
const menuX = ref(0)
const menuY = ref(0)
let touchTimer = null

const iconUrl = computed(() => {
  if (props.item.iconUrl) return props.item.iconUrl
  return getFaviconUrl(extractDomain(props.item.url))
})

const initial = computed(() => getInitial(props.item.name))

const handleClick = () => {
  if (!showMenu.value) {
    window.open(props.item.url, '_blank')
  }
}

const handleContextMenu = (e) => {
  showMenu.value = true
  menuX.value = e.clientX
  menuY.value = e.clientY
}

const handleTouchStart = () => {
  touchTimer = setTimeout(() => {
    showMenu.value = true
    menuX.value = 20
    menuY.value = window.innerHeight - 150
  }, 500)
}

const handleTouchEnd = () => {
  if (touchTimer) clearTimeout(touchTimer)
}

const emitAction = (action) => {
  showMenu.value = false
  emit(action, props.item.id)
}

// Close menu on outside click
const closeMenu = () => {
  showMenu.value = false
}

document.addEventListener('click', closeMenu)
document.addEventListener('touchstart', closeMenu)
</script>

<style scoped>
.site-icon-container {
  -webkit-tap-highlight-color: transparent;
}
</style>
