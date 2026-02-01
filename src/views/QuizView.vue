<template>
  <div class="animate-slide-up">
    <!-- Pasek postępu -->
    <div class="mb-8">
      <div class="flex justify-between items-center mb-2">
        <span class="text-sm font-medium text-slate-600">
          Pytanie {{ quizStore.currentQuestionIndex + 1 }} / {{ quizStore.totalQuestions }}
        </span>
        <Score :score="quizStore.score" />
      </div>
      <div class="h-2 bg-slate-200 rounded-full overflow-hidden">
        <div
          class="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-500"
          :style="{ width: quizStore.progress + '%' }"
        />
      </div>
    </div>

    <!-- Timer i pytanie -->
    <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
      <Timer :seconds="timerSeconds" :total="30" />
    </div>

    <transition name="quiz-fade" mode="out-in">
      <div v-if="quizStore.currentQuestion" :key="quizStore.currentQuestionIndex">
        <Question
          :question="quizStore.currentQuestion"
          :answered="hasAnswered"
          :selected-answer="selectedAnswer"
          @select="onSelectAnswer"
        />

        <!-- Przycisk Dalej (po wyborze odpowiedzi lub timeout) -->
        <div v-if="hasAnswered" class="mt-8 flex justify-end">
          <button
            type="button"
            @click="goNext"
            class="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-300 transition-all"
          >
            {{ quizStore.isLastQuestion ? 'Zobacz wyniki' : 'Następne pytanie' }}
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, watch, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useQuizStore } from '../stores/quiz'
import Question from '../components/Question.vue'
import Timer from '../components/Timer.vue'
import Score from '../components/Score.vue'

const router = useRouter()
const quizStore = useQuizStore()

const timerSeconds = ref(30)
const hasAnswered = ref(false)
const selectedAnswer = ref(null)
let timerInterval = null

const stopTimer = () => {
  if (timerInterval) {
    clearInterval(timerInterval)
    timerInterval = null
  }
}

const handleTimeout = () => {
  stopTimer()
  if (!hasAnswered.value && quizStore.currentQuestion) {
    hasAnswered.value = true
    selectedAnswer.value = null
    quizStore.selectAnswer('') // Pusta odpowiedź = timeout
  }
}

const startTimer = () => {
  stopTimer()
  timerSeconds.value = 30

  timerInterval = setInterval(() => {
    timerSeconds.value--
    if (timerSeconds.value <= 0) {
      handleTimeout()
    }
  }, 1000)
}

// Gdy przechodzimy do następnego pytania, resetuj stan
watch(
  () => quizStore.currentQuestionIndex,
  () => {
    hasAnswered.value = false
    selectedAnswer.value = null
    timerSeconds.value = 30
    startTimer()
  },
  { immediate: true }
)

const onSelectAnswer = (answer) => {
  if (hasAnswered.value) return
  stopTimer()
  hasAnswered.value = true
  selectedAnswer.value = answer
  quizStore.selectAnswer(answer)
}

const goNext = () => {
  if (quizStore.isLastQuestion && hasAnswered.value) {
    router.push('/results')
  } else {
    quizStore.nextQuestion()
  }
}

onUnmounted(() => {
  stopTimer()
})
</script>
