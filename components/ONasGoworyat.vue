<script setup>
const users = ref([
  {
    img: '/ONasGoworyat/Aleksey.png', 
    name: 'Алексей Патрушевич', 
    work: 'владелец СТО (Москва)', 
    comment: 'Отличный сервис! Всегда нахожу нужные запчасти без проблем. Особенно радуют выгодные условия для партнёров и оперативная доставка. Рекомендую!'
  },
  {
    img: '/ONasGoworyat/Ekaterina.png', 
    name: 'Екатерина Павлович', 
    work: 'Автомагазин (Санкт-Петербург)', 
    comment: 'Сотрудничаем уже несколько месяцев, и ни разу не подвели. Ассортимент широкий, качество на высоте, а цены действительно радуют.'
  },
  {
    img: '/ONasGoworyat/Marina.png', 
    name: 'Марина Кукушкина', 
    work: 'Менеджер СТО (Краснодар)', 
    comment: 'Очень довольна сотрудничеством! Прямые поставки от производителей экономят нам кучу времени и денег. Всё чётко и прозрачно.'
  }
]);

const additionalUsers = ref([
  {
    img: '/ONasGoworyat/user4.jpg', 
    name: 'Дмитрий Соколов', 
    work: 'Технический директор (Казань)', 
    comment: 'Быстрая обработка заказов и отличное качество запчастей. Наш автопарк всегда в отличном состоянии благодаря этому сервису.'
  },
  {
    img: '/ONasGoworyat/user5.jpeg', 
    name: 'Ольга Иванова', 
    work: 'Директор автоцентра (Екатеринбург)', 
    comment: 'Работаем уже более года - ни одной задержки поставки. Персонал вежливый и компетентный, всегда готовы помочь с выбором.'
  },
  {
    img: '/ONasGoworyat/user6.jpg', 
    name: 'Сергей Петров', 
    work: 'Механик (Новосибирск)', 
    comment: 'Отличное соотношение цены и качества. Все детали соответствуют описанию, проблем с установкой никогда не было.'
  },
  {
    img: '/ONasGoworyat/user7.webp', 
    name: 'Анна Сидорова', 
    work: 'Владелец автосервиса (Ростов-на-Дону)', 
    comment: 'Постоянно расширяющийся ассортимент и гибкая система скидок. Наш основной поставщик уже более двух лет.'
  },
  {
    img: '/ONasGoworyat/user8.jpg', 
    name: 'Игорь Николаев', 
    work: 'Автоперевозчик (Владивосток)', 
    comment: 'Даже в нашем отдалённом регионе доставка работает чётко по графику. Это экономит нам огромное количество времени.'
  },
  {
    img: '/ONasGoworyat/user9.jpg', 
    name: 'Наталья Козлова', 
    work: 'Менеджер по закупкам (Самара)', 
    comment: 'Индивидуальный подход к каждому клиенту. Всегда находят решения для сложных запросов и нестандартных деталей.'
  }
]);

const showAll = ref(false);

const toggleUsers = () => {
  showAll.value = !showAll.value;
};
</script>

<template>
  <div class="ONasGoworyat">
    <h2 class="text-3xl mb-4">О нас говорят</h2>
    <div class="users">
      <div class="user" v-for="user in users" :key="user.name">
        <div>
          <img :src="user.img" :alt="user.name">
          <div>
            <h4>{{ user.name }}</h4>
            <p class="mt-1">{{ user.work }}</p>
          </div>
        </div>
        <p class="mt-4">{{ user.comment }}</p>
      </div>
      
      <div class="user" v-for="user in additionalUsers" :key="'add-'+user.name" v-if="showAll">
        <div>
          <img :src="user.img" :alt="user.name">
          <div>
            <h4>{{ user.name }}</h4>
            <p class="mt-1">{{ user.work }}</p>
          </div>
        </div>
        <p class="mt-4">{{ user.comment }}</p>
      </div>
    </div>
    <div class="h-16">
      <button @click="toggleUsers">
      {{ showAll ? 'Скрыть' : 'Показать еще' }}
    </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.ONasGoworyat {
  margin-top: 70px;
  width: 100%;
  h2 {
    font-weight: 600;
  }

  .users {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    column-gap: 25px;
    row-gap: 25px;

    .user {
      background-color: rgba(247, 247, 252, 1);
      border-radius: 10px;
      padding: 25px;
      flex: 1 1 30%;
      min-width: 300px;
      box-sizing: border-box;
      
      div {
        display: flex;
        width: 100%;
        align-items: center;

        img {
          width: 55px;
          height: 55px;
          border-radius: 8px;
          object-fit: cover;
        }

        div {
          display: flex;
          flex-direction: column;
          align-items: start; 
          margin-left: 10px;
          justify-content: center;

          h4 {
            margin-bottom: -4px;
            font-weight: 600;
          }

          p {
            color: rgba(20, 21, 41, 0.6);
            font-size: 0.8rem;
          }
        }
      }

      p {
        font-size: 0.9rem;
        line-height: 1.4rem;
      }
    }
  }

  button {
    background-color: rgba(63, 63, 97, 1);
    color: white;
    border: none;
    padding: 10px 25px;
    border-radius: 10px;
    font-weight: 700;
    font-size: 1rem;
    margin-top: 30px;
    cursor: pointer;
    transition: all 0.3s;

    &:hover {
      background-color: rgba(63, 63, 97, 0.7);
      padding: 15px 30px;
    }
  }
}

@media (max-width: 768px) {
  .ONasGoworyat {
    .users {
      flex-direction: column;
      
      .user {
        min-width: 100%;
      }
    }
  }
}
</style>