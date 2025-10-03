<script setup>
    const strengthes = ref([
      {bold: 'Прямые поставки', content: 'мы работаем напрямую с ведущими заводами, что позволяет избежать наценок и гарантировать подлинность деталей.'},
      {bold: 'Гибкая система ценообразования', content: ' специальные предложения и скидки для постоянных клиентов.'},
      {bold: 'Широкий ассортимент', content: 'детали для различных марок и моделей автомобилей, от массовых до редких.'},
      {bold: 'Оперативная логистика', content: ' доставка по всей России в кратчайшие сроки.'},
      {bold: 'Индивидуальный подход', content: ' персональные условия сотрудничества и консультации экспертов.'},
    ])

    const { $menuBar } = useNuxtApp()

    const currentMenu = $menuBar.find(item => item.link === '/about')

    useHead({
      title: currentMenu.name + ' | ' + 'Название компании'
    })
</script>

<template>
  <div class="about">
    <p><NuxtLink to="/"><span>{{ $menuBar[0].name }}</span></NuxtLink> / {{ currentMenu?.name }}</p>
    <h1>{{ currentMenu?.name }}</h1>
    <p class="my-4 mb-16">Добро пожаловать в нашу компанию – надёжного поставщика автозапчастей напрямую от производителей! Мы создаём удобные решения для СТО, автомагазинов и частных клиентов, предлагая широкий ассортимент оригинальных и аналоговых деталей для автомобилей различных марок. <br><br>Мы стремимся создать удобный сервис для покупки автозапчастей, обеспечивая надёжные поставки и лучшие условия для наших партнёров. Мы уверены, что качественные детали и честные цены — основа долгосрочного сотрудничества.</p>

    <div class="strengthes">
      <div>
        <div v-for="strength in strengthes.slice(0,2)" :key="strength.bold" class="strength">
          <img class="h-9" src="/pticka.svg">
          <p><strong>{{ strength.bold }}</strong> - {{ strength.content }}</p>
        </div>
      </div>
      <div>
          <div v-for="strength in strengthes.slice(2,5)" :key="strength.bold" class="strength">
          <img class="h-9" src="/pticka.svg" height="35px">
          <p><strong>{{ strength.bold }}</strong> - {{ strength.content }}</p>
        </div>
      </div>
    </div>

    <div class="nasha-kompaniya">
      <div class="content w-1/2">
        <p>Наша компания предлагает Вам купить готовый шаблон интернет-магазина автозапчастей. Заказывайте сайт прямо сейчас, вы получите уникальный дизайн, простую и удобную систему управления, а главное готовый продающий интернет-магазин с уже оптимизированной структурой. <br><br>Большое количество имеющихся в наличии запчастей гарантия того, что вы обязательно найдете у нас подходящую запасную часть. Если же для ремонта или проведения технического обслуживания вашего автомобиля потребуются индивидуальные компоненты, то у нас вы сможете заказать и их. В этой категории мы можем предложить большой ассортимент наименований. <br><br>В наших каталогах вы можете найти как расходные детали и мелкие крепежные элементы: фильтры, прокладки, болты, шланги, подшипники и т.д., так и крупные узлы в сборе: амортизационные стойки, двигатель и пр. <br><br>Мы предоставляем только надежные запчасти для иномарок от ведущих производителей, которые имеют соответствующие сертификаты. При этом высоким качеством по европейским стандартам отличаются как оригинальные автозапчасти, так и предлагаемые нами аналоги.</p>
        <NuxtLink to="/Produksiya"><button class="mb-20">Смотреть каталог</button></NuxtLink>
      </div>
      <div class="image-box">
        <img src="/11891965871f2dd998470c92dff58d6bffea2916.jpg">
      </div>
    </div>

  </div>
</template>

<style lang="scss" scoped>
.about {
    margin: 0 90px;

    p{
      &:first-child{
        color: rgba(63, 63, 97, 1);
        margin: 50px 0;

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

      &:last-child{
        line-height: 1.5rem;
      }
      
    }

      h1{
        font-size: 2.7rem;
        font-weight: 600;
        margin: 0;
      }
    
      .strengthes{
        background-color: rgba(242, 242, 248, 1);
        padding: 40px 55px;      
        border-radius: 8px;
        display: flex;
        flex-direction: row;
        justify-content: space-between;

        div{
          display: flex;
          flex-direction: column;
          width: 95%;

          .strength{
            display: flex;
            flex-direction: row;
            align-items: start;
            
          }

          p{
            margin: 0 0 15px 15px;

          }
        }
      }

      .nasha-kompaniya{
        margin: 90px 0 30px 0; 
        display: flex;
        .content{
          p{
            margin: 0 20px 20px 0;
            line-height: 1.5rem;
            font-size: 15px;

          }
          button{
            background-color: rgba(63, 63, 97, 1);
            color: white;
            border-radius: 8px;
            padding: 15px 25px;
            font-size: 1rem;
            border: none;
            font-weight: 600;
          }
        }
        .image-box{
          img{
            width: 550px;
            height: 400px;
            object-fit: cover;
            border-radius: 10px;
          }
        }
      }
}
</style>