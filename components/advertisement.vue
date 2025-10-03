<script setup>
 import {ref, onMounted} from 'vue'

 const title = ref('')

 const fetchTitle = async() => {
  try {
    const token = localStorage.getItem('token')
    const response = await fetch('http://10.192.6.27:8080/api/pages/',{
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    const result = await response.json()

    if(Array.isArray(result) && result.length > 0){
      title.value = result[result.length - 1].adverName || result[result.length - 1].title || ''
    } else{
      title.value = 'Нет заголовков'
    }
    
  } catch(error){
    console.error('Error fetching title: ', error)
    title.value = 'Ошибка загрузки заголовка'
  }
 }

 onMounted(()=> {
  fetchTitle()
 })
</script>

<template>
  <div class="announcement gap-4">
    <div class="avtozapcasti w-1/2 max-lg:w-full">
      <h1 class="font-bold text-[55px] leading-[4rem] max-lg:text-4xl whitespace-normal break-words">{{ title }}</h1>
      <p class="my-8 w-full">Прямые поставки оригинальных и аналоговых автозапчастей для СТО, автомагазинов и частных клиентов по всей России.</p>
      <button>Оставить заявку</button>
    </div>

    <div class="img-box w-1/2">
      <img src="/announcement-image.jpg" alt="Запчасти">
      
      <div class="label top-right top-10 right-0">
        <img class="h-9 absolute top-0 rotate-180 right-[139px] max-lg:right-[129px] z-30" src="/rounded.svg">
        <h3 class="m-0 text-xl max-lg:text-lg">Быстрая доставка</h3>
        <span>от 1 дня по городу и в регионы</span>
        <img class="h-9 absolute top-[91px] max-lg:top-[68px] rotate-180 left-[97px] max-lg:left-[88px] z-30" src="/rounded.svg">
      </div>
      <div class="label bottom-left flex flex-col justify-center">
        <img class="h-9 absolute -top-[43px] -left-[79px] max-lg:-top-[44px] max-lg:-left-[67px] z-30" src="/rounded.svg">
        <h3 class="m-0 text-4xl max-lg:text-2xl">10 000+</h3>
        <span>наименований деталей</span>
        <img class="h-9 absolute bottom-0 left-[118px] max-lg:left-[108px] z-30" src="/rounded.svg">
      </div>
    </div>
  </div>
</template>


<style lang="scss" scoped>
    $primary-color: rgba(20, 21, 41, 1);
    $secondary-color: rgba(63, 63, 97, 1);

    .announcement{
        margin-top: -20px;
        width: 100%;
        height: fit-content;
        background-color: $primary-color;
        padding: 40px 130px;
        border-bottom-right-radius: 24px;
        border-bottom-left-radius: 24px;
        display: flex;
        justify-content: space-around;
        align-items: center;
    }

    @media (max-width:1024px){
      .announcement{
        flex-direction: column;
        gap: 50px;
        padding: 40px 5%;
        
      }
    }

    .avtozapcasti{
      color: white;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: flex-start;

      p{
        line-height: 26px;
        font-weight: 400;
      }
      
      button{
        background-color: rgba(243, 62, 62, 1);
        border: 2px solid transparent;
        border-radius: 12px;
        padding: 20px 40px; 
        color: white;
        font-weight: 700;
        font-size: 1.2rem;
        transition: all 0.3s;
        &:hover{
          background-color: transparent;
          border: 2px solid rgba(243, 62, 62, 1);

        }
      }
    }

    .img-box {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      height: 100%;
      height: fit-content;
      width: fit-content;

      img {
        width: 600px;
        border-radius: 20px;
      }

      .label {
        position: absolute;
        background-color: rgba(63, 63, 97, 1);
        color: white;
        padding: 16px 20px;
        border: 10px solid $primary-color;
        width: max-content;
        font-weight: 600;
        border-radius: 20px;
        z-index: 1;

        span {
          font-size: 0.8rem;
          font-weight: 400;
        }
      }

      @media (max-width: 1024px){
          .label{
            padding: 4px 10px;
          }
        }

      .top-right {
        top: -10px;
        right: -10px;
        text-align: left;
      }

      .bottom-left {
        bottom: -10px;
        left: -10px;
        text-align: left;
      }
    }

</style>