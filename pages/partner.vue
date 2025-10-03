<script setup>
    import OurPartners from '~/components/partner/our-partners.vue';
    const { $menuBar } = useNuxtApp()
    const currentMenu = $menuBar.find(item => item.link === '/partner')
    useHead({
      title: currentMenu.name + ' | ' + 'Название компании'
    })
</script>

<template>
  <div class="partner">
    <p class="my-12 cl-3"><NuxtLink to="/"><span>{{ $menuBar[0].name }}</span></NuxtLink> / {{ currentMenu?.name }}</p>
    <h1>{{ currentMenu?.name }}</h1>
    <OurPartners/>
    <PartnerHowToBePartner/>
  </div>
</template>

<style lang="scss" scoped>
.partner {
    margin: 0 90px;
    p{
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

      h1{
        font-size: 2.7rem;
        font-weight: 600;
        margin: 0;
      }
}
</style>