<script setup>
    const { $menuBar } = useNuxtApp()
    const currentMenu = $menuBar.find(item => item.link === '/Usluga')
    useHead({
      title: currentMenu.name + ' | ' + 'Название компании'
    })
</script>

<template>
  <div class="Usluga">
    <p class="my-12 cl-3"><NuxtLink to="/"><span>{{ $menuBar[0].name }}</span></NuxtLink> / {{ currentMenu?.name }}</p>
    <h1>{{ currentMenu?.name }}</h1>
    <p class="my-4 leading-relaxed">Мы предоставляем комплексные услуги по подбору, заказу и доставке автозапчастей. Благодаря сотрудничеству с ведущими производителями и эффективной логистике, мы гарантируем качественное обслуживание, выгодные условия и оперативную поставку.</p>
    <div class="flex justify-between my-14 gap-x-6">
      <div class="w-1/2"><img class="w-full rounded-lg" src="/Uslugi/detalpodzakaz.png"></div>
      <DetaliPodZakaz/>
    </div>
    <div class="flex justify-between my-20 gap-x-6">
      <Consulting/>
      <div class="w-1/2"><img class="w-full rounded-lg" src="/Uslugi/konsultasiya.png"></div>
    </div>
    <div class="flex justify-between my-14 mb-32 gap-x-6">
      <div class="w-1/2"><img class="w-full rounded-lg" src="/Uslugi/logistika.png"></div>
      <logistics/>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.Usluga {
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
}
</style>