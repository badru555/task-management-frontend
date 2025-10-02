import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import ContentHeader from './components/ContentHeader.vue'
import Content from './components/Content.vue'

const app = createApp(App)

app.component('content-header', ContentHeader)
app.component('content', Content)

app.use(router)
app.use(store)

app.mount('#app')
