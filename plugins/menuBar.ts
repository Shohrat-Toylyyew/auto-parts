export default defineNuxtPlugin(() => {
  const menuBar = [
    { name: 'Главная', link: '/' },
    { name: 'О нас', link: '/about' },
    { name: 'Продукция', link: '/Produksiya' },
    { name: 'Услуги', link: '/Usluga' },
    { name: 'Контакты', link: '/contacts' },
    { name: 'Партнерство', link: '/partner' },
  ]

  return {
    provide: {
      menuBar
    }
  }
})
