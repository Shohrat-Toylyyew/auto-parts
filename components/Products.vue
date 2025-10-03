<script setup>
const carProducts = ref([
  { name: 'Двигатель и компоненты', imageUrl: '/Products/Двигатель.png' },
  { name: 'Подвеска и ходовая часть', imageUrl: '/Products/Подвеска.png' },
  { name: 'Кузовные детали', imageUrl: '/Products/Кузовные-детали.png' },
  { name: 'Автоэлектрика', imageUrl: '/Products/Автоэлектрика.png' },
])
</script>

<template>
  <div class="flex flex-wrap justify-between gap-4 lg:flex-row flex-col w-full max-lg:mt-8">
  <div v-for="product in carProducts" :key="product.name" class="w-full lg:w-[280px]">
    <NuxtLink to="/Produksiya" class="block relative">
      <img :src="product.imageUrl" :alt="product.name" class="w-full object-cover rounded-lg" />
      <div class="absolute bottom-5 left-1/2 -translate-x-1/2 w-[90%] h-[35%] bg-white px-10 py-2 rounded-md font-semibold text-center flex items-center justify-center hover:bg-gray-500 hover:text-white transition max-lg:text-xl">
        {{ product.name }}
      </div>
    </NuxtLink>
  </div>
</div>

</template>