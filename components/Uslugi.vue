<script setup>
    const uslugi = ref([
        {img: '/Uslugi/detalpodzakaz.png', title: 'Детали под заказ'},
        {img: '/Uslugi/konsultasiya.png', title: 'Консультации'},
        {img: '/Uslugi/logistika.png', title: 'Логистика'},
    ])
</script>

<template>
  <div class="Uslugi">
    <h2 class="text-3xl font-semibold my-6">Предоставляемые услуги</h2>
    <div class="usluga-cards-box">
        <div class="usluga-card" v-for="usluga in uslugi" :key="usluga.title">
        <NuxtLink to="/Usluga" class="nuxt-link">
            <img :src="usluga.img" :alt="usluga.title">
            <h3 class="font-semibold text-xl mt-4">{{ usluga.title }}</h3>
        </NuxtLink>
    </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.Uslugi {
    margin-top: 90px;
    width: 100%;

    .usluga-cards-box{
        display: flex;
        width: 100%;
        justify-content: space-between;


        .usluga-card{
            display: flex;
            justify-content: center;
            background-color: rgba(247, 247, 252, 1);
            padding: 25px;
            row-gap: 20px;
            border-radius: 8px;
            text-decoration: none;

            .nuxt-link{
                text-decoration: none;
            }

            img{
                width: 330px;
                border-radius: 8px;
            }

            h3{
                font-weight: 600;
                color: rgba(20, 21, 41, 1);
            }
    }
    }
}
</style>