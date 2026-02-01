<template>
  <div class="animate-slide-up">
    <div class="text-center mb-10">
      <h1 class="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
        Witaj w Vue Quiz
      </h1>
      <p class="text-slate-600 max-w-md mx-auto">
        Wybierz ustawienia i rozpocznij quiz. Masz 30 sekund na każde pytanie!
      </p>
    </div>

    <div class="bg-white rounded-2xl shadow-xl shadow-indigo-100/50 p-6 md:p-8 border border-indigo-50">
      <form @submit.prevent="startQuiz" class="space-y-6">
        <!-- Kategoria -->
        <div>
          <label for="category" class="block text-sm font-medium text-slate-700 mb-2">
            Kategoria
          </label>
          <select
            id="category"
            v-model="settings.category"
            class="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
          >
            <option
              v-for="cat in quizStore.categories"
              :key="cat.id"
              :value="cat.id"
            >
              {{ cat.name }}
            </option>
          </select>
        </div>

        <!-- Trudność -->
        <div>
          <label for="difficulty" class="block text-sm font-medium text-slate-700 mb-2">
            Trudność
          </label>
          <select
            id="difficulty"
            v-model="settings.difficulty"
            class="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
          >
            <option value="easy">Łatwy</option>
            <option value="medium">Średni</option>
            <option value="hard">Trudny</option>
          </select>
        </div>

        <!-- Liczba pytań -->
        <div>
          <label for="amount" class="block text-sm font-medium text-slate-700 mb-2">
            Liczba pytań
          </label>
          <input
            id="amount"
            v-model.number="settings.amount"
            type="number"
            min="5"
            max="20"
            class="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
          />
          <p class="mt-1 text-xs text-slate-500">Od 5 do 20 pytań</p>
        </div>

        <!-- Błąd API -->
        <div
          v-if="quizStore.error"
          class="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm"
        >
          {{ quizStore.error }}
        </div>

        <!-- Przycisk Start -->
        <button
          type="submit"
          :disabled="quizStore.isLoading"
          class="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold text-lg shadow-lg shadow-indigo-200 hover:from-indigo-700 hover:to-violet-700 focus:ring-4 focus:ring-indigo-300 disabled:opacity-70 disabled:cursor-not-allowed transition-all active:scale-[0.99]"
        >
          <span v-if="quizStore.isLoading" class="flex items-center justify-center gap-2">
            <svg
              class="animate-spin h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              />
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Pobieranie pytań...
          </span>
          <span v-else>Start Quiz</span>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useQuizStore } from '../stores/quiz'

const router = useRouter()
const quizStore = useQuizStore()

const settings = reactive({
  category: null,
  difficulty: 'easy',
  amount: 10,
})

const startQuiz = async () => {
  settings.amount = Math.max(5, Math.min(20, settings.amount || 10))
  quizStore.setQuizSettings(settings)
  await quizStore.fetchQuestions()

  if (quizStore.hasQuestions) {
    router.push('/quiz')
  }
}
</script>
