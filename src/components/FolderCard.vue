<template>
  <div
    class="folder-card flex flex-col items-center cursor-pointer group"
    @contextmenu.prevent="handleContextMenu"
    @touchstart.passive="handleTouchStart"
    @touchend.passive="handleTouchEnd"
  >
    <div
      class="relative bg-[#F5F6F7] rounded-[26px] p-3.5 shadow-md transition-transform duration-200 group-hover:scale-105 group-hover:shadow-xl"
      :style="{ width: size + 'px', height: size + 'px' }"
    >
      <div class="grid grid-cols-2 gap-2 w-full h-full">
        <!-- Big icons (first 3) -->
        <div
          v-for="(site, index) in bigIcons"
          :key="index"
          class="big-icon-cell rounded-[22%] overflow-hidden flex items-center justify-center shadow-sm"
          :style="{ backgroundColor: site.bg || '#ffffff' }"
          @click.stop="openUrl(site.url)"
        >
          <img
            v-if="getIconUrl(site) && !iconErrors[index]"
            :src="getIconUrl(site)"
            alt=""
            class="w-full h-full object-contain p-1.5"
            @error="iconErrors[index] = true"
          />
          <span
            v-else
            class="text-lg font-bold text-gray-700"
          >
            {{ getInitial(site.name) }}
          </span>
        </div>
        
        <!-- Small icons cell (4th position with 2x2 grid) -->
        <div class="small-icons-cell rounded-[22%] bg-white/50 p-1 grid grid-cols-2 gap-1">
          <div
            v-for="(site, idx) in smallIcons"
            :key="idx"
            class="mini-icon rounded-lg overflow-hidden flex items-center justify-center"
            :style="{ backgroundColor: site.bg || '#ffffff' }"
            @click.stop="openUrl(site.url)"
          >
            <img
              v-if="getIconUrl(site) && !smallIconErrors[idx]"
              :src="getIconUrl(site)"
              alt=""
              class="w-full h-full object-contain p-0.5"
              @error="smallIconErrors[idx] = true"
            />
            <span
              v-else
              class="text-xs font-bold text-gray-700"
            >
              {{ getInitial(site.name) }}
            </span>
          </div>
        </div>
      </div>
    </div>
    <span class="mt-2 text-sm text-white text-center drop-shadow-md truncate max-w-[80px] px-1">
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

const emit = defineEmits(['edit', 'delete'])

const iconErrors = ref([])
const smallIconErrors = ref([])
const showMenu = ref(false)
const menuX = ref(0)
const menuY = ref(0)
let touchTimer = null

const sites = computed(() => props.item.sites || [])
const bigIcons = computed(() => sites.value.slice(0, 3))
const smallIcons = computed(() => sites.value.slice(3, 7))

const getIconUrl = (site) => {
  if (site.iconUrl) return site.iconUrl
  const domain = extractDomain(site.url)
  return domain ? getFaviconUrl(domain) : ''
}

const openUrl = (url) => {
  window.open(url, '_blank')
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

const closeMenu = () => {
  showMenu.value = false
}

document.addEventListener('click', closeMenu)
document.addEventListener('touchstart', closeMenu)
</script>

<style scoped>
.big-icon-cell {
  aspect-ratio: 1;
}
.mini-icon {
  aspect-ratio: 1;
}
.folder-card {
  -webkit-tap-highlight-color: transparent;
}
</style>
