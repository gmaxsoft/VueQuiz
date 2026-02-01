<template>
  <div class="flex items-center gap-3">
    <div
      class="relative h-12 w-12 flex items-center justify-center rounded-full"
      :class="timerClass"
    >
      <svg class="h-12 w-12 -rotate-90" viewBox="0 0 36 36">
        <path
          class="text-slate-200"
          stroke="currentColor"
          stroke-width="2"
          fill="none"
          d="M18 2.0845
            a 15.9155 15.9155 0 0 1 0 31.831
            a 15.9155 15.9155 0 0 1 0 -31.831"
        />
        <path
          class="text-indigo-500 transition-all duration-1000 ease-linear"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          fill="none"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="strokeDashoffset"
          d="M18 2.0845
            a 15.9155 15.9155 0 0 1 0 31.831
            a 15.9155 15.9155 0 0 1 0 -31.831"
        />
      </svg>
      <span class="absolute text-sm font-bold text-slate-700">{{ seconds }}</span>
    </div>
    <span class="text-sm text-slate-500">sekund</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  seconds: {
    type: Number,
    required: true,
  },
  total: {
    type: Number,
    default: 30,
  },
})

const circumference = 2 * Math.PI * 15.9155

const strokeDashoffset = computed(() => {
  const progress = props.seconds / props.total
  return circumference * (1 - progress)
})

const timerClass = computed(() => {
  if (props.seconds <= 5) return 'text-red-500'
  if (props.seconds <= 10) return 'text-amber-500'
  return 'text-indigo-500'
})
</script>
