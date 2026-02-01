<template>
  <div class="space-y-6">
    <div class="bg-white rounded-2xl shadow-lg shadow-indigo-100/50 p-6 md:p-8 border border-indigo-50">
      <p
        class="text-sm font-medium text-indigo-600 uppercase tracking-wider mb-2"
        v-if="question?.category"
      >
        {{ question.category }}
      </p>
      <h2 class="text-xl md:text-2xl font-semibold text-slate-800 leading-relaxed">
        {{ question?.question }}
      </h2>
    </div>

    <div class="grid gap-3 sm:grid-cols-2">
      <button
        v-for="(option, index) in question?.options"
        :key="index"
        type="button"
        :disabled="answered"
        :class="[
          'p-4 rounded-xl text-left font-medium transition-all duration-200 border-2',
          getOptionClass(option),
        ]"
        @click="selectOption(option)"
      >
        <span class="flex items-center gap-3">
          <span
            class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 font-bold text-sm"
          >
            {{ String.fromCharCode(65 + index) }}
          </span>
          {{ option }}
        </span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  question: {
    type: Object,
    default: null,
  },
  answered: {
    type: Boolean,
    default: false,
  },
  selectedAnswer: {
    type: String,
    default: null,
  },
})

const emit = defineEmits(['select'])

const getOptionClass = (option) => {
  if (!props.answered) {
    return 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/50 text-slate-700 active:scale-[0.98]'
  }

  const isCorrect = option === props.question?.correctAnswer
  const isSelected = option === props.selectedAnswer

  if (isCorrect) {
    return 'border-emerald-300 bg-emerald-50 text-emerald-800'
  }
  if (isSelected && !isCorrect) {
    return 'border-red-300 bg-red-50 text-red-800'
  }
  return 'border-slate-100 bg-slate-50 text-slate-400 cursor-not-allowed'
}

const selectOption = (option) => {
  if (!props.answered) {
    emit('select', option)
  }
}
</script>
