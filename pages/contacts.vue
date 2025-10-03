<script setup>
    const { $menuBar } = useNuxtApp()
    const currentMenu = $menuBar.find(item => item.link === '/contacts')
    useHead({
      title: currentMenu.name + ' | ' + 'Название компании'
    })
</script>

<template>
  <div class="contacts">
    <p class="my-12 cl-3"><NuxtLink to="/"><span>{{ $menuBar[0].name }}</span></NuxtLink> / {{ currentMenu?.name }}</p>
    <h1>{{ currentMenu?.name }}</h1>
    <div class="flex justify-between w-full my-16 mb-24">
      <div class="w-2/5">
        <h3 class="flex items-center font-semibold text-lg mb-6" >+7 (000) 000-00-00 <img class="h-8 ml-2" src="public/usluga-whatsapp.svg"> <img class="h-8 ml-1" src="public/usluga-telegram.svg"></h3>
        <p class="mb-4">Пн—Пт с 11:00 до 21:00</p>
        <p class="mb-4">Сб—Вс Выходной</p>
        <p class="mb-4">г. Москва, ул. Ленинская, дом 0, корп 0, офис 0</p>
        <NuxtLink to="https://mail.ru" target="_blank"><p class="email mb-4">mail@company.ru</p></NuxtLink>
        <p class="mb-4">ИНН 000000000 ОГРН 000000000</p>
        <p class="flex">
          <NuxtLink to="https://vk.com" target="_blank"><img src="/vk.svg" height="40px" class="mr-2"></NuxtLink> 
          <NuxtLink to="https://ok.ru" target="_blank"><img src="/odnoklassniki.svg" height="40px" class="mr-2"></NuxtLink>
          <NuxtLink to="https://rutube.ru/" target="_blank"><img src="/R.svg" class="h-11 rounded-lg"></NuxtLink>
        </p>
      </div>
      <div class="w-3/4 rounded-lg overflow-hidden h-[400px]">
        <iframe class="w-full h-full" src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1122.4743457354916!2d37.620189538841416!3d55.759393502469585!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNTXCsDQ1JzMzLjgiTiAzN8KwMzcnMTcuMyJF!5e0!3m2!1sru!2sus!4v1748872833716!5m2!1sru!2sus" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.contacts {
    margin: 0 90px;
    p{
      &:first-child{

      span{
        color: rgba(243, 62, 62, 1);
        position: relative;
        font-weight: 600;
        
        &::after{
          content: '';
          position: absolute;
          left: 0;
          bottom: -4px;
          width: 100%;
          height: 1px;
          background-color: currentColor;
        }
      }
    }
    }

      h1{
        font-size: 2.7rem;
        font-weight: 600;
        margin: 0;
      }

      .email{
        color: rgba(243, 62, 62, 1)
      }
}
</style>