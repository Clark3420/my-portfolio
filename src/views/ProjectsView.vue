
<script setup>
import { Motion } from 'motion-v'
</script>
<template>
  <div class="projects-page">
    <Motion
      as="section"
      class="projects-intro container-custom py-5"
      :initial="{ opacity: 0, y: 35 }"
      :while-in-view="{ opacity: 1, y: 0 }"
      :viewport="{ once: true, amount: 0.3 }"
      :transition="{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }"
    >
      <p class="section-eyebrow">SELECTED WORK</p>
      <h1>Projects & explorations.</h1>
      <p class="projects-lead">
        A collection of work, ideas, and things I've built.
      </p>
    </Motion>

    <Motion
      as="section"
      class="projects-empty container-custom py-5"
      :initial="{ opacity: 0, y: 25 }"
      :while-in-view="{ opacity: 1, y: 0 }"
      :viewport="{ once: true, amount: 0.2 }"
      :transition="{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }"
    >
      <div class="empty-content">
        <Motion
          as="div"
          class="empty-icon"
          :initial="{ opacity: 0, scale: 0.85 }"
          :while-in-view="{ opacity: 1, scale: 1 }"
          :viewport="{ once: true }"
          :transition="{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }"
        >
          <span>CO.</span>
        </Motion>

        <p class="section-eyebrow">CURRENTLY IN PROGRESS</p>
        <h2>Currently curating my work.</h2>
        <p>
          I'm preparing a collection of projects that reflect my skills,
          experience, and approach to development.
          Check back soon.
        </p>
      </div>
    </Motion>
  </div>
</template>

<style scoped>
.projects-empty {
  display: flex;
  min-height: 420px;
  align-items: center;
  justify-content: center;
  border-top: 1px solid var(--color-border);
}

.empty-content {
  display: flex;
  max-width: 480px;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.empty-icon {
  display: flex;
  width: 76px;
  height: 76px;
  margin-bottom: 2rem;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-border);
  border-radius: 50%;
  color: var(--color-secondary);
  font-family: var(--font-heading);
  font-size: 1.5rem;
}

.empty-content h2 {
  margin-bottom: 1rem;
}

.empty-content > p:last-child {
  max-width: 420px;
  color: var(--color-text-muted);
  line-height: 1.8;
}

@media (max-width: 767.98px) {
  .projects-empty {
    min-height: 360px;
    padding-top: 3rem !important;
    padding-bottom: 3rem !important;
  }

  .empty-content {
    padding: 0 0.5rem;
  }
}
</style>
