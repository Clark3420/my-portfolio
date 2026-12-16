
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTheme } from '@/composables/useTheme'
import { MotionConfig } from 'motion-v'

useTheme()

const router = useRouter()

const isNavigating = ref(false)
const isNavigationComplete = ref(false)

let showTimer
let hideTimer

router.beforeEach(() => {
  window.clearTimeout(showTimer)
  window.clearTimeout(hideTimer)

  isNavigationComplete.value = false

  // Only show the indicator if navigation takes longer than 120ms.
  showTimer = window.setTimeout(() => {
    isNavigating.value = true
  }, 120)
})

function finishNavigation() {
  window.clearTimeout(showTimer)

  // Avoid showing the indicator for fast navigation.
  if (!isNavigating.value) return

  isNavigationComplete.value = true

  hideTimer = window.setTimeout(() => {
    isNavigating.value = false
    isNavigationComplete.value = false
  }, 250)
}

router.afterEach(finishNavigation)

router.onError(() => {
  window.clearTimeout(showTimer)
  window.clearTimeout(hideTimer)

  isNavigating.value = false
  isNavigationComplete.value = false
})
</script>

<template>
  <MotionConfig reducedMotion="user">
    <div>
      <div
        v-if="isNavigating"
        class="navigation-progress"
        :class="{ 'is-complete': isNavigationComplete }"
      >
        <div class="navigation-progress-bar"></div>
      </div>

      <RouterView />
    </div>
  </MotionConfig>
</template>
