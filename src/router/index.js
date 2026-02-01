import { createRouter, createWebHistory } from 'vue-router'
import StartView from '../views/StartView.vue'
import QuizView from '../views/QuizView.vue'
import ResultsView from '../views/ResultsView.vue'
import { useQuizStore } from '../stores/quiz'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'start',
      component: StartView,
      meta: { title: 'Start - Vue Quiz' },
    },
    {
      path: '/quiz',
      name: 'quiz',
      component: QuizView,
      meta: { title: 'Quiz - Vue Quiz', requiresQuiz: true },
    },
    {
      path: '/results',
      name: 'results',
      component: ResultsView,
      meta: { title: 'Wyniki - Vue Quiz', requiresResults: true },
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'Vue Quiz'

  if (to.meta.requiresQuiz) {
    const quizStore = useQuizStore()
    if (!quizStore.hasQuestions) {
      next({ name: 'start' })
    } else {
      next()
    }
  } else if (to.meta.requiresResults) {
    const quizStore = useQuizStore()
    if (quizStore.userAnswers.length === 0 && quizStore.questions.length === 0) {
      next({ name: 'start' })
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router
