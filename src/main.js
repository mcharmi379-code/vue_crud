import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import FetchUser from './components/FetchUser.vue'

import App from './App.vue'
import router from './router'

const app = createApp(FetchUser)

app.use(createPinia())
app.use(router)

app.mount('#app')
