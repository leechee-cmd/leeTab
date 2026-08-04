import { defineStore } from 'pinia'

const STORAGE_KEY = 'my-homepage-data'

const defaultData = {
  version: 3,
  settings: {
    showSearch: true,
    searchEngine: 'bing',
    wallpaper: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1920&q=80'
  },
  items: [
    { id: 1, type: 'site', name: 'Google', url: 'https://google.com', iconUrl: '', bg: '#ffffff' },
    { id: 2, type: 'site', name: 'GitHub', url: 'https://github.com', iconUrl: '', bg: '#ffffff' },
    { id: 3, type: 'site', name: 'YouTube', url: 'https://youtube.com', iconUrl: '', bg: '#ffffff' },
    { 
      id: 4, 
      type: 'folder', 
      name: 'Entertainment', 
      sites: [
        { name: 'Netflix', url: 'https://netflix.com' },
        { name: 'Spotify', url: 'https://spotify.com' },
        { name: 'Twitch', url: 'https://twitch.tv' },
        { name: 'Reddit', url: 'https://reddit.com' }
      ]
    },
    { id: 5, type: 'site', name: 'Twitter', url: 'https://twitter.com', iconUrl: '', bg: '#ffffff' },
    { id: 6, type: 'site', name: 'Amazon', url: 'https://amazon.com', iconUrl: '', bg: '#ffffff' }
  ]
}

export const useConfigStore = defineStore('config', {
  state: () => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch (e) {
        console.error('Failed to parse saved data:', e)
      }
    }
    return { ...defaultData }
  },
  
  getters: {
    settings: (state) => state.settings,
    items: (state) => state.items,
    showSearch: (state) => state.settings.showSearch,
    searchEngine: (state) => state.settings.searchEngine,
    wallpaper: (state) => state.settings.wallpaper
  },
  
  actions: {
    save() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.$state))
    },
    
    updateSettings(newSettings) {
      this.settings = { ...this.settings, ...newSettings }
      this.save()
    },
    
    addItem(item) {
      item.id = Date.now()
      this.items.push(item)
      this.save()
    },
    
    updateItem(id, updates) {
      const index = this.items.findIndex(i => i.id === id)
      if (index !== -1) {
        this.items[index] = { ...this.items[index], ...updates }
        this.save()
      }
    },
    
    deleteItem(id) {
      this.items = this.items.filter(i => i.id !== id)
      this.save()
    },
    
    importData(data) {
      this.$state = data
      this.save()
    },
    
    exportData() {
      return JSON.stringify(this.$state, null, 2)
    }
  }
})
