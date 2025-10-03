<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useHead, definePageMeta } from '#imports'

useHead({
  title: 'Логин | Название компании'
})

definePageMeta({
  layout: false
})

const name = ref('')
const password = ref('')
const router = useRouter()
const errorMessage = ref('')

async function login() {
  errorMessage.value = ''

  try {
    const response = await fetch('http://10.192.6.27:8080/auth/sign-in', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        login: name.value,
        password: password.value
      })
    })

    if (!response.ok) {
      const errorData = await response.json()
      errorMessage.value = errorData.message || 'Неправильный логин или пароль'
      return
    }

    const data = await response.json()

    if (data.token) {
      localStorage.setItem('token', data.token)
      localStorage.setItem('isLoggedIn', 'true')
    }

    router.push('/admin')

  } catch (error) {
    console.error('Ошибка входа:', error)
    errorMessage.value = 'Ошибка подключения к серверу'
  }
}
</script>

<template>
  <div class="primary-color w-full h-screen flex flex-col items-center justify-center">
    <form @submit.prevent="login" class="w-2/6 min-w-min h-fit secondary-color rounded-3xl p-8 flex flex-col text-white">
        <NuxtLink to="/" class="mb-4 font-semibold cursor-pointer flex items-center gap-1"><img src="/arrow-left.png" class="w-6">Главная</NuxtLink>
        <div class="flex gap-2 w-full justify-center"> 
            <img src="/logo.svg" alt="Logo">
            <div class="flex flex-col justify-center">
                <h3 class="font-semibold text-xl">Название компании</h3>
                <p>Автозапчасти</p>
            </div>
        </div>
        <h1 class="font-bold text-2xl my-3 hover:text-[27px] duration-300 h-16 flex items-center justify-center text-center align-center w-full">Здраствуйте, <br> Aдминистратор!</h1>
        <p v-if="errorMessage" class="mb-4 text-xl text-yellow-200">{{errorMessage}}</p>
        <label class="text-left">Логин</label>
        <input v-model="name" type="text" placeholder="Введите ваше имя" class="bg-transparent border border-white outline-none rounded-lg p-3 w-full mt-2">
        <label class="mt-4">Пароль</label>
        <input v-model="password" type="password" placeholder="Введите ваш пароль" class="bg-transparent border border-white outline-none rounded-lg p-3 w-full mt-2">
        <button type="submit" class="mt-5 bg-[rgb(243,62,62)] w-full py-3 px-6 rounded-lg hover:bg-transparent hover:border-[rgb(243,62,62)] transition-all duration-300 border-2 border-transparent text-xl font-semibold">Войти</button>
        <p class="text-white mt-4 text-center text-xl">Ещё не зарегистрированы? <NuxtLink to="/sign-up" class="text-[rgb(241,183,183)] font-bold">Зарегистрируйтесь!</NuxtLink></p>
    </form>
    
  </div>
</template>