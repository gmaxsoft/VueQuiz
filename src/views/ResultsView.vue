<template>
  <div class="animate-slide-up">
    <div class="text-center mb-10">
      <h1 class="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
        Wyniki Quizu
      </h1>
      <p class="text-slate-600">
        Oto podsumowanie Twoich odpowiedzi
      </p>
    </div>

    <!-- Karta z wynikiem -->
    <div class="bg-white rounded-2xl shadow-xl shadow-indigo-100/50 p-8 mb-8 border border-indigo-50 text-center">
      <div
        class="inline-flex items-center justify-center w-24 h-24 rounded-full text-4xl font-bold mb-4"
        :class="scoreClass"
      >
        {{ quizStore.score }}
      </div>
      <h2 class="text-2xl font-semibold text-slate-800 mb-1">
        {{ scoreMessage }}
      </h2>
      <p class="text-slate-600">
        Zdobyłeś {{ quizStore.score }} punktów z {{ maxPossiblePoints }} możliwych
      </p>
    </div>

    <!-- Lista pytań z odpowiedziami -->
    <div class="space-y-6 mb-10">
      <div
        v-for="(answer, index) in quizStore.userAnswers"
        :key="index"
        class="bg-white rounded-xl shadow-md border border-slate-100 p-6"
      >
        <div class="flex items-start gap-3 mb-4">
          <span
            class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-bold text-sm"
            :class="answer.isCorrect ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'"
          >
            {{ index + 1 }}
          </span>
          <p class="text-slate-800 font-medium">{{ answer.question }}</p>
        </div>
        <div class="space-y-2 pl-11">
          <div v-if="answer.selectedAnswer" class="flex items-center gap-2">
            <span class="text-slate-500 text-sm">Twoja odpowiedź:</span>
            <span
              :class="answer.isCorrect ? 'text-emerald-600' : 'text-red-600'"
            >
              {{ answer.selectedAnswer }}
            </span>
          </div>
          <div
            v-if="!answer.isCorrect"
            class="flex items-center gap-2"
          >
            <span class="text-slate-500 text-sm">Poprawna odpowiedź:</span>
            <span class="text-emerald-600 font-medium">
              {{ answer.correctAnswer }}
            </span>
          </div>
          <div v-if="!answer.selectedAnswer" class="text-amber-600 text-sm">
            Brak odpowiedzi (timeout)
          </div>
        </div>
      </div>
    </div>

    <!-- Przycisk Restart -->
    <div class="text-center">
      <router-link
        to="/"
        @click="restart"
        class="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold shadow-lg shadow-indigo-200 hover:from-indigo-700 hover:to-violet-700 transition-all"
      >
        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          />
        </svg>
        Rozpocznij od nowa
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useQuizStore } from '../stores/quiz'

const quizStore = useQuizStore()

const maxPossiblePoints = computed(() => {
  return quizStore.questions.reduce((sum, q) => {
    const points = q.difficulty === 'hard' ? 3 : q.difficulty === 'medium' ? 2 : 1
    return sum + points
  }, 0)
})

const scorePercentage = computed(() => {
  if (maxPossiblePoints.value === 0) return 0
  return Math.round((quizStore.score / maxPossiblePoints.value) * 100)
})

const scoreMessage = computed(() => {
  const pct = scorePercentage.value
  if (pct >= 90) return 'Doskonale!'
  if (pct >= 70) return 'Bardzo dobrze!'
  if (pct >= 50) return 'Nieźle!'
  return 'Możesz lepiej!'
})

const scoreClass = computed(() => {
  const pct = scorePercentage.value
  if (pct >= 70) return 'bg-emerald-100 text-emerald-700'
  if (pct >= 50) return 'bg-amber-100 text-amber-700'
  return 'bg-red-100 text-red-700'
})

const restart = () => {
  quizStore.resetQuiz()
}
</script>
