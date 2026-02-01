import { defineStore } from 'pinia'
import axios from 'axios'
import { decodeHtmlEntities } from '../utils/decodeHtml'
import { shuffleArray } from '../utils/shuffle'

const API_BASE = 'https://opentdb.com/api.php'

export const useQuizStore = defineStore('quiz', {
  state: () => ({
    categories: [
      { id: null, name: 'Dowolna kategoria' },
      { id: 9, name: 'General Knowledge' },
      { id: 10, name: 'Entertainment: Books' },
      { id: 11, name: 'Entertainment: Film' },
      { id: 12, name: 'Entertainment: Music' },
      { id: 13, name: 'Entertainment: Musicals & Theatres' },
      { id: 14, name: 'Entertainment: Television' },
      { id: 15, name: 'Entertainment: Video Games' },
      { id: 16, name: 'Entertainment: Board Games' },
      { id: 17, name: 'Science & Nature' },
      { id: 18, name: 'Science: Computers' },
      { id: 19, name: 'Science: Mathematics' },
      { id: 20, name: 'Mythology' },
      { id: 21, name: 'Sports' },
      { id: 22, name: 'Geography' },
      { id: 23, name: 'History' },
      { id: 24, name: 'Politics' },
      { id: 25, name: 'Art' },
      { id: 26, name: 'Celebrities' },
      { id: 27, name: 'Animals' },
      { id: 28, name: 'Vehicles' },
      { id: 29, name: 'Entertainment: Comics' },
      { id: 30, name: 'Science: Gadgets' },
      { id: 31, name: 'Entertainment: Japanese Anime & Manga' },
      { id: 32, name: 'Entertainment: Cartoon & Animations' },
    ],
    questions: [],
    currentQuestionIndex: 0,
    userAnswers: [],
    score: 0,
    timerSeconds: 30,
    isLoading: false,
    error: null,
    quizSettings: {
      category: null,
      difficulty: 'easy',
      amount: 10,
    },
  }),

  getters: {
    currentQuestion(state) {
      return state.questions[state.currentQuestionIndex] || null
    },

    totalQuestions(state) {
      return state.questions.length
    },

    isLastQuestion(state) {
      return state.currentQuestionIndex >= state.questions.length - 1
    },

    hasQuestions(state) {
      return state.questions.length > 0
    },

    progress(state) {
      if (state.questions.length === 0) return 0
      return Math.round(((state.currentQuestionIndex + 1) / state.questions.length) * 100)
    },
  },

  actions: {
    setQuizSettings({ category, difficulty, amount }) {
      this.quizSettings = {
        category: category ?? this.quizSettings.category,
        difficulty: difficulty ?? this.quizSettings.difficulty,
        amount: amount ?? this.quizSettings.amount,
      }
    },

    processQuestion(rawQuestion) {
      const incorrect = rawQuestion.incorrect_answers.map((a) => decodeHtmlEntities(a))
      const correct = decodeHtmlEntities(rawQuestion.correct_answer)
      const allAnswers = shuffleArray([...incorrect, correct])

      return {
        question: decodeHtmlEntities(rawQuestion.question),
        correctAnswer: correct,
        options: allAnswers,
        category: rawQuestion.category,
        difficulty: rawQuestion.difficulty,
      }
    },

    async fetchQuestions() {
      this.isLoading = true
      this.error = null

      try {
        const params = new URLSearchParams({
          amount: this.quizSettings.amount,
          difficulty: this.quizSettings.difficulty,
          type: 'multiple',
        })
        if (this.quizSettings.category) {
          params.append('category', this.quizSettings.category)
        }

        const response = await axios.get(`${API_BASE}?${params}`)
        const data = response.data

        if (data.response_code !== 0) {
          throw new Error(
            data.response_code === 1
              ? 'Za mało pytań w tej kategorii. Spróbuj inną kombinację.'
              : 'Nie udało się pobrać pytań. Spróbuj ponownie.'
          )
        }

        if (!data.results || data.results.length === 0) {
          throw new Error('Brak pytań dla wybranych kryteriów. Zmień kategorię lub trudność.')
        }

        this.questions = data.results.map((q) => this.processQuestion(q))
        this.currentQuestionIndex = 0
        this.userAnswers = []
        this.score = 0
        this.timerSeconds = 30
      } catch (err) {
        this.error = err.response?.data?.message || err.message || 'Wystąpił błąd podczas pobierania pytań.'
        this.questions = []
      } finally {
        this.isLoading = false
      }
    },

    selectAnswer(selectedAnswer) {
      const question = this.currentQuestion
      if (!question) return

      const isCorrect = selectedAnswer === question.correctAnswer
      this.userAnswers.push({
        question: question.question,
        correctAnswer: question.correctAnswer,
        selectedAnswer: selectedAnswer || null,
        isCorrect,
      })

      if (isCorrect) {
        const points = question.difficulty === 'hard' ? 3 : question.difficulty === 'medium' ? 2 : 1
        this.score += points
      }
    },

    nextQuestion() {
      if (this.currentQuestionIndex < this.questions.length - 1) {
        this.currentQuestionIndex++
        this.timerSeconds = 30
      }
    },

    resetTimer() {
      this.timerSeconds = 30
    },

    setTimerSeconds(seconds) {
      this.timerSeconds = seconds
    },

    resetQuiz() {
      this.questions = []
      this.currentQuestionIndex = 0
      this.userAnswers = []
      this.score = 0
      this.timerSeconds = 30
      this.error = null
    },
  },
})
