<script setup>
  const { $menuBar } = useNuxtApp()
  const currentMenu = $menuBar.find(item => item.link === '/Produksiya')
  useHead({
      title: currentMenu.name + ' | ' + 'Название компании'
    })
</script>

<template>
  <div class="Produksiya">
    <p class="my-12 cl-3"><NuxtLink to="/"><span>{{ $menuBar[0].name }}</span></NuxtLink> / {{ currentMenu?.name }}</p>
    <h1>{{ currentMenu?.name }}</h1>
    <p class="l-height-6 mt-2">Мы предлагаем широкий ассортимент автозапчастей напрямую от производителей. В нашем каталоге вы найдёте оригинальные и аналоговые детали для
различных марок и моделей автомобилей, включая легковые, грузовые и коммерческие транспортные средства. <br><br>Мы тщательно подбираем поставщиков, чтобы гарантировать высокое качество продукции, конкурентные цены и надёжные поставки. Независимо от того,
ищете ли вы запчасти для ремонта, технического обслуживания или модернизации автомобиля, у нас есть всё необходимое.</p>
      <div class="items-component mt-8"><ItemPrices/></div>
      <p class="l-height-6 my-8">Благодаря прямому сотрудничеству с производителями мы предлагаем выгодные условия как для частных клиентов, так и для СТО, автомагазинов и
      корпоративных заказчиков. Если вам нужна помощь в подборе деталей, наши специалисты всегда готовы проконсультировать вас и предложить
      наилучшее решение.</p>
      <div class="contact bg-gray p-8 rounded-lg mb-12 ">
        <p>Для уточнения стоимости и наличия свяжитесь с нашими специалистами!</p>
        <p class="mt-4"><strong>Нужна помощь в подборе деталей? </strong> Наши эксперты помогут вам выбрать оптимальные запчасти с учётом вашего бюджета и требований. </p>
        <NuxtLink to="/contacts"><button class="color text-white py-2 px-6 rounded-lg mt-6">Связаться со мной</button></NuxtLink>
      </div>
  </div>
</template>

<style lang="scss" scoped>
.Produksiya {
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

      .items-component{
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 30px;
      }

      .contact{
        width: 100%;
        background-color: rgba(247, 247, 252, 1);
        button{
          background-color: rgba(243, 62, 62, 1);
        }
      }
}
</style>