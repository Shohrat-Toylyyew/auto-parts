<script setup>
    
</script>

<template>
  <div class="Postawka">
    <div class="contentBox w-1/2">
        <h2>Прямые поставки автозапчастей от производителей по всей России</h2>
        <p class="mt-4">Мы — небольшая, но амбициозная компания, специализирующаяся на поставке автозапчастей напрямую от производителей. Наша цель — сделать процесс поиска и приобретения автозапчастей максимально удобным и выгодным для каждого клиента. Мы сотрудничаем с проверенными заводами-изготовителями и предоставляем оригинальные и аналоговые детали высокого качества по доступным ценам.</p>
        <p class="mb-4">Мы понимаем, что каждая деталь имеет значение, поэтому мы готовы помочь вам найти даже самые редкие запчасти. Наша команда предоставляет полный спектр услуг: от подбора комплектующих и консультаций до быстрой доставки в любой регион России.</p>
        <NuxtLink to="/contacts"><button>Связаться с нами</button></NuxtLink>
    </div>
    <div class="imgBox">
        <img src="/Postawka.jpg">
    </div>
  </div>
</template>

<style lang="scss" scoped>
.Postawka {
    margin-top: 90px;
    display: flex;
    justify-content: space-between;
    column-gap: 35px;


    .contentBox{
        height: 420px;
        h2{
            font-weight: 600;
            font-size: 1.7rem;
            margin-top: 0;
        }

        p{
            line-height: 1.5rem;
            color: rgba(20, 21, 41, 1);
        }

        button{
            background-color: rgba(63, 63, 97, 1);
            border: none;
            color: white;
            border-radius: 8px;
            padding: 13px 25px;
            font-size: 1rem;
            font-weight: 700;
            transition: all 0.5s;
            &:hover{
                padding: 18px 30px;
            }
        }
    }

    .imgBox{
        img{
            width: 550px;
            border-radius: 10px;
        }
    }
}
</style>