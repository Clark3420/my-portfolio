
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import 'bootstrap/dist/css/bootstrap.min.css'
import './assets/css/variables.css'
import './assets/css/main.css'
import './assets/css/responsive.css'

const app = createApp(App)

app.use(router)

const loader = document.getElementById('initial-loader')

const showTimer = window.setTimeout(() => {
  loader?.classList.add('is-visible')
}, 300)

async function initializeApp() {
  await router.isReady()

  app.mount('#app')

  window.clearTimeout(showTimer)

  if (loader?.classList.contains('is-visible')) {
    loader.classList.add('is-hidden')

    window.setTimeout(() => {
      loader.remove()
    }, 500)
  } else {
    loader?.remove()
  }
}

initializeApp()
