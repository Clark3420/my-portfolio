<script setup>
import { useTheme } from '@/composables/useTheme'
import { MotionConfig } from 'motion-v'

useTheme()
</script>

<template>
  <MotionConfig reducedMotion="user">
    <RouterView />
  </MotionConfig>
</template>