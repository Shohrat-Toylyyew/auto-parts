<template>
    <transition name="fade">
      <div
        v-if="show"
        class="fixed inset-0 bg-[#141529] text-white flex flex-col items-center justify-center z-[100]"
      >
        <img src="/logo.svg" alt="Logo" class="h-20 mb-4 animate-pulse" />
        <p class="text-xl font-semibold">Загрузка сайта...</p>
      </div>
    </transition>
  </template>
  
  <script setup>
  const show = ref(true)
  
  onMounted(() => {
    nextTick(() => {
      setTimeout(() => {
        show.value = false
      }, 100) //
    })
  })
  </script>
  
  <style scoped>
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.5s ease;
  }
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
  </style>
  