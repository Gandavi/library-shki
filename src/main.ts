import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import { createRouter } from 'vue-router'
import router from './router'

createApp(App).mount('#app')
App.use(createPinia())
App.use(router)