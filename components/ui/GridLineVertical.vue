<template>
  <div
    :style="{
      '--background': '#ffffff',
      '--color': 'rgba(0, 0, 0, 0.2)',
      '--height': '5px',
      '--width': '1px',
      '--fade-stop': '90%',
      '--offset': offset || '150px',
      '--color-dark': 'rgba(255, 255, 255, 0.2)',
      maskComposite: 'exclude',
      WebkitMaskComposite: 'exclude'
    }"
    :class="cn(
      'absolute top-[calc(var(--offset)/2*-1)] h-[calc(100%+var(--offset))] w-[var(--width)]',
      'bg-[linear-gradient(to_bottom,var(--color),var(--color)_50%,transparent_0,transparent)]',
      '[background-size:var(--width)_var(--height)]',
      '[mask:linear-gradient(to_top,var(--background)_var(--fade-stop),transparent),_linear-gradient(to_bottom,var(--background)_var(--fade-stop),transparent),_linear-gradient(black,black)]',
      'z-30',
      'dark:bg-[linear-gradient(to_bottom,var(--color-dark),var(--color-dark)_50%,transparent_0,transparent)]',
      className
    )"
  ></div>
</template>

<script setup>
import { cn } from '@/lib/utils'

defineProps({
  className: String,
  offset: String
})
</script>
