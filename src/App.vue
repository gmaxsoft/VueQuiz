<template>
  <div class="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-violet-50">
    <header class="border-b border-indigo-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
      <div class="max-w-3xl mx-auto px-4 py-4">
        <router-link
          to="/"
          class="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent hover:from-indigo-700 hover:to-violet-700 transition-colors"
        >
          Vue Quiz
        </router-link>
      </div>
    </header>

    <main class="max-w-3xl mx-auto px-4 py-8 md:py-12">
      <router-view v-slot="{ Component }">
        <transition name="quiz-fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup>
// Główny layout aplikacji
</script>
