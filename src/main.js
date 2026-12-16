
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
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)',
).matches

const loaderStartedAt = performance.now()
const minimumLoadingTime = prefersReducedMotion ? 0 : 1500

async function initializeApp() {
  // Wait until the initial route is ready.
  await router.isReady()

  // Mount the Vue application.
  app.mount('#app')

  // Allow the loading animation to finish.
  const elapsedTime = performance.now() - loaderStartedAt
  const remainingTime = Math.max(0, minimumLoadingTime - elapsedTime)

  window.setTimeout(() => {
    loader?.classList.add('is-hidden')

    // Remove the loader after its fade-out transition.
    window.setTimeout(
      () => loader?.remove(),
      prefersReducedMotion ? 0 : 500,
    )
  }, remainingTime)
}

initializeApp()
