<script setup>
    const items = ref([
        {title: 'Двигатель и компоненты', content: [
            {name: 'Блок цилиндров', price: 'от 30 000 руб.'},
            {name: 'Коленчатый вал', price: 'от 15 000 руб.'},
            {name: 'Поршневые кольца', price: 'от 2 500 руб.'},
            {name: 'Масляный насос', price: 'от 4 000 руб.'},
            {name: 'Топливные форсунки', price: 'от 6 500 руб.'},
            {name: 'Головка блока цилиндров', price: 'от 25 000 руб.'},
            {name: 'Комплект ГРМ', price: 'от 7 500 руб.'},
            {name: 'Прокладка ГБЦ', price: 'от 1 200 руб.'},
        ]},
        {title: 'Кузовные детали', content: [
            {name: 'Капот', price: 'от 20 000 руб.'},
            {name: 'Передний бампер', price: 'от 12 000 руб.'},
            {name: 'Задний бампер', price: 'от 10 500 руб.'},
            {name: 'Фары передние', price: 'от 8 000 руб.'},
            {name: 'Фонари задние', price: 'от 5 500 руб.'},
            {name: 'Зеркала боковые', price: 'от 3 500 руб.'},
            {name: 'Крылья', price: 'от 7 000 руб.'},
            {name: 'Радиаторная решётка', price: 'от 6 500 руб.'},
        ]},
        {title: 'Подвеска и ходовая часть', content: [
            {name: 'Амортизаторы', price: 'от 3 500 руб.'},
            {name: 'Пружины подвески', price: 'от 2 800 руб.'},
            {name: 'Рычаги подвески ', price: 'от 4 200 руб.'},
            {name: 'Ступицы', price: 'от 5 000 руб.'},
            {name: 'Подшипники ступицы', price: 'от 1 500 руб.'},
            {name: 'Сайлентблоки', price: 'от 700 руб.'},
            {name: 'Тяги стабилизатора', price: 'от 1 800 руб.'},
            {name: 'Шаровые опоры', price: 'от 2 300 руб.'},
        ]},
        {title: 'Автоэлектрика', content: [
            {name: 'Стартер', price: 'от 6 500 руб.'},
            {name: 'Генератор', price: 'от 8 000 руб.'},
            {name: 'Аккумулятор', price: 'от 6 000 руб.'},
            {name: 'Датчик давления масла', price: 'от 1 200 руб.'},
            {name: 'Датчик температуры ОЖ', price: 'от 1 500 руб.'},
            {name: 'Замок зажигания', price: 'от 4 500 руб.'},
            {name: 'Реле поворотов', price: 'от 900 руб.'},
            {name: 'Электронный блок управления (ЭБУ)', price: 'от 15 000 руб.'},
        ]},
    ])
</script>

<template>
  <div class="items-prices" v-for="item in items" :key="item.title">
    <h2>{{ item.title }}</h2>
    <div class="item-content">
      <div class="item-row" v-for="itemContent in item.content" :key="itemContent.name">
        <div>
            <span class="item-name">{{ itemContent.name }}</span>
            <span class="line"></span>
        </div>
        <span class="item-price">{{ itemContent.price }}</span>
      </div>
    </div>
  </div>
</template>


<style lang="scss" scoped>
.items-prices {
  background-color: rgba(247, 247, 252, 1);
  width: 100%;
  border-radius: 10px;
  padding: 30px;

  h2 {
    font-weight: 600;
    margin-bottom: 15px;
  }

  .item-content {
    width: 80%;
    .item-row {
      display: flex;
      align-items: center;
      margin: 15px 0;
      height: 20px;

      
      div{
        width: 65%;
        display: flex;

        .item-name {
            margin-right: 10px;
            color: rgba(20, 21, 41, 0.6);
        }

        .line {
            flex-grow: 1;
            height: 1px;
            background-color: rgba(20, 21, 41, 0.3);
            margin-top: 12px;
        }
      }

      .item-price {
        margin-left: 5px;
      }
    }
  }
}

</style>