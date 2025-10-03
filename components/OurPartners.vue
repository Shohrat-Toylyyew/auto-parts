<script setup>
    const partners = ref([
        {img: '/OurPartners/a1e307a8632c9d00334d99d2a13b40f98b8069ce.png', title: 'СТО «АвтоПрофи»', content: 'Специализируется на техническом обслуживании и ремонте легковых автомобилей.'},
        {img: '/OurPartners/86c9147107db24df33c066c2e43c68eee1177c05.png', title: 'Сеть СТО «ТехСервис»', content: 'Комплексный автосервис с услугами диагностики, ремонта и установки автозапчастей.'},
        {img: '/OurPartners/3094ca474e59c57a8f73e0085fbd4a42c0648c88.png', title: 'Автосервис «ТурбоСервис»', content: 'Диагностика и ремонт турбонаддувов, с использованием оригинальных запчастей.'},
        {img: '/OurPartners/d70c1de19e908fbd99778090c9db15e5757f5fe6.png', title: 'Магазин «ЗапчастиЭксперт»', content: 'Продажа автозапчастей и аксессуаров для иномарок.'},
    ])
</script>

<template>
  <div class="OurPartners">
    <h2>Наши партнеры</h2>
    <p class="my-6">Мы приглашаем к сотрудничеству СТО, автомагазины и частных предпринимателей, заинтересованных в качественных и надёжных поставках автозапчастей напрямую от производителей.</p>
    <div class="partners-box">
        <div v-for="partner in partners" :key="partner.title" class="partner-card"> 
            <img :src="partner.img" :alt="partner.title">
            <h3 class="my-2 text-lg">{{ partner.title }}</h3>
            <p>{{ partner.content }}</p>
    </div>
    </div>
  </div>     
</template>

<style lang="scss" scoped>
.OurPartners {
    margin-top: 60px;
    h2{
        font-size: 1.6rem;
        font-weight: 600;
    }

    .partners-box{
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;
        .partner-card{
            background-color: rgba(247, 247, 252, 1);
            padding: 20px;
            border-radius: 10px;
            width: 280px;   

            img{
            width: 100%;
            border-radius: 10px;
            }

            h3{
                font-weight: 600;
            }
            p{
                font-size: 0.9rem;
                margin: 0;
            }
        }
    }
}
</style>