<script setup>
    const uslugi = ref([
        {imgURL: '/Partnership/dostawka.svg', title: 'Бесплатная доставка по Москве и МО', body: 'Мы сотрудничаем с проверенными заводами, что гарантирует высокое качество автозапчастей без посредников и наценок.'},
        {imgURL: '/Partnership/assortiment.svg', title: 'Широкий ассортимент', body: 'Поставка оригинальных и аналоговых деталей для всех типов автомобилей — от распространённых моделей до редких транспортных средств.'},
        {imgURL: '/Partnership/indiwidual-podhod.svg', title: 'Индивидуальный подход', body: 'Мы учитываем потребности каждого клиента, предлагая гибкие условия сотрудничества и персонализированные предложения.'},
        {imgURL: '/Partnership/tseny.svg', title: 'Конкурентные цены', body: 'За счёт работы напрямую с производителями мы предлагаем выгодные цены на весь ассортимент.'},
    ])
</script>

<template>
  <div class="Partnership">
    <h2>С нами вы получаете надёжного партнёра, который заботится о вашем комфорте и удовлетворении ваших потребностей</h2>
    <div class="uslugi">
        <div v-for="usluga in uslugi" :key="usluga.title">
            <img :src="usluga.imgURL">
            <h3 class="my-3">{{ usluga.title }}</h3>
            <p>{{ usluga.body }}</p>
        </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.Partnership {
    margin-top: 90px;

    h2{
        font-weight: 600;
        font-size: 1.6rem;
    }

    .uslugi{
        display: flex;
        justify-content: space-between;
        row-gap: 20px;
        flex-wrap: wrap;
        margin-top: 1.6rem;
        width: 100%;
        height: 300px;
        align-items: center;

        div{
           background-color: rgba(247, 247, 252, 1);
           padding: 20px;
           border-radius: 10px;
           width: 280px;
           height: 280px;
           transition: all 0.5s;
           &:hover{
            width: 300px;
            height: 300px;
           }

           h3{
            font-weight: 600;
           }

           p{
            font-size: 0.9rem;
           }

           img{
            width: 60px;
           }
        }

    }
}
</style>