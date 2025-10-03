<script setup>
    const possibilities = ref([
        {img: '/Possibilities/uslowiya.svg', title: 'Индивидуальные условия', content: 'Гибкая система скидок и специальные цены для постоянных клиентов.'},
        {img: '/Possibilities/dostup.svg', title: 'Приоритетный доступ к редким деталям', content: 'Ваши заказы всегда в приоритете.'},
        {img: '/Possibilities/menejer.svg', title: 'Персональный менеджер', content: 'Поддержка на всех этапах сотрудничества и помощь в решении любых вопросов.'},
        {img: '/Possibilities/nadezhnost.svg', title: 'Прозрачность и надёжность', content: 'Чёткие договорённости, стабильные поставки и отслеживание заказов в режиме реального времени.'},
    ])
</script>

<template>
  <div class="PossibilityPartner">
    <div class="image-box">
        <img src="/b3444262e6b078635d63681514a1e8bf1b91bebb.png">
    </div>
    <div class="content">
        <h2 class="mb-6">Возможности партнёрства:</h2>
        <div class="possibilities">
            <div class="possibility" v-for="possibility in possibilities" :key="possibility.title">
                <img :src="possibility.img" :alt="possibility.title">
                <h3 class="my-4 font-semibold text-xl">{{ possibility.title }}</h3>
                <p>{{ possibility.content }}</p>
            </div>
        </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.PossibilityPartner {
    margin-top: 90px;
    display: flex;
    justify-content: space-between;
    width: 100%;
    column-gap: 24px;

    .image-box{
        img{
            width: 350px;
            height: 550px;
            object-fit: cover;
            border-radius: 10px;
        } 
    }

    .content{
            width: 100%;    

            h2{
                margin-top: 0;
                font-weight: 600;
                font-size: 1.7rem;
            }

            .possibilities{
            display: grid;
            grid-template-columns: 1fr 1fr;
            grid-template-rows: 230px 230px;
            gap: 24px;
}

            .possibility{
                background-color: rgba(247, 247, 252, 1);
                padding: 20px;
                border-radius: 10px;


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