<template>
  <div class="flex min-h-80 items-center justify-center bg-white p-8 dark:bg-neutral-950">
    <CanvasText
      text="Aceternity"
      className="text-2xl font-bold md:text-4xl lg:text-6xl"
      backgroundClassName="bg-black dark:bg-neutral-700"
      :colors="[
        '#3b82f6',
        '#0ea5e9',
        '#8b5cf6',
        '#14b8a6',
      ]"
      :lineGap="6"
      :animationDuration="10"
    />
  </div>
</template>

<script setup>
import CanvasText from '~/components/ui/CanvasText.vue'
</script>
