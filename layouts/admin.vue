<script setup>
    import { useRouter, useRoute  } from 'vue-router'
    import { computed } from 'vue'

    const router = useRouter()
    const route = useRoute()

    const logout = () => {
    localStorage.removeItem('isLoggedIn')
    router.push('/')
}
    useHead({
          title: 'Панель администратора | Название компании'
        })

    const sideBar = ref([
      {icon: '/admin/about.svg', name: 'О нас', link: '/admin/about'},
      {icon: '/admin/services.png', name: 'Услуги', link: '/admin/uslugi'},
      {icon: '/admin/production.png', name: 'Продукция', link: '/admin/production'},
      {icon: '/admin/contacts.png', name: 'Контакты', link: '/admin/contacts'},
      {icon: '/admin/partner.svg', name: 'Партнерство', link: '/admin/partnership'},
      {icon: '/admin/statistics.svg', name: 'Реклама', link: '/admin/advertisement'},
    ])

    const currentPageTitle = computed(() => {
      const current = sideBar.value.find(item => route.path.startsWith(item.link))
      return current ? current.name : 'О нас'
    })

</script>

<template>
  <div class="secondary-color w-full h-screen flex text-white p-6 fixed overflow-hidden">
    <div class="flex flex-col justify-between w-1/5">
      <div class="flex gap-2 w-full items-center"> 
          <img class="h-14" src="/logo.svg" alt="Logo">
          <div class="flex flex-col justify-center">
              <h3 class="font-semibold text-lg">Название компании</h3>
              <p class="text-sm">Автозапчасти</p>
          </div>
      </div>
      <div class="flex flex-col">
        <NuxtLink v-for="sBar in sideBar" :key="sBar.name" :to="sBar.link" class="font-semibold hover:bg-[rgba(20,21,41,1)] p-3 m-1 w-4/5 rounded-lg flex items-center gap-3"
        :class="{
          'bg-[rgba(20,21,41,1)]': route.path.startsWith(sBar.link),
          'hover:bg-[rgba(20,21,41,1)]': !route.path.startsWith(sBar.link)
        }"
        >
          <img class="h-[30px]" :src="sBar.icon" :alt="sBar.name">
          {{ sBar.name }}
        </NuxtLink>
      </div>
      <div @click="logout" class="font-semibold hover:bg-[rgba(20,21,41,1)] p-3 w-4/5 rounded-lg flex items-center gap-3 cursor-pointer"><img src="/admin/Logout.svg" alt="logout">
        <h1>Выйти</h1>
      </div>
    </div>

    <div class="flex flex-col w-10/12 gap-4">
      <div class="px-5">
        <h1 class="font-semibold text-[30px]">{{ currentPageTitle }}</h1>
      </div>
      <div class="primary-color w-full h-full rounded-tl-3xl rounded-tr-3xl p-6 flex-1 overflow-auto scroll-area">
        <slot></slot>
      </div>
    </div>

  </div>
</template>
