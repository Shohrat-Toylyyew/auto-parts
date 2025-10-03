<script setup>
  const { $menuBar } = useNuxtApp()
  useHead({
      title: $menuBar[0].name + ' | ' + 'Название компании'
    })
</script>

<template>
  <div class="main">
    <Advertisement/>
    <div class="content">
      <Products/>
      <Partnership/>
      <Postawka/>
      <Uslugi/>
      <OurPartners/>
      <PossibilityPartner/>
      <KakStatPartner/>
      <ONasGoworyat/>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .content{
    padding: 90px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  @media (max-width: 1024px){
    .content{
      padding: 20px;
    }
  }
</style>