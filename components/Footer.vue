<script setup>
import { computed } from 'vue'

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const currentYear = computed(() => new Date().getFullYear())
</script>


<template>
  <div>
    <footer>
        <div class="info">
            <div class="vertical-boxes">
                <div>
                    <p class="p-500">г. Москва</p>
                    <p class="p-400">ул. Ленинская, дом 0, корп. 0, офис 0</p>
                </div>
                <div>
                    <p class="p-500">график работы</p>
                    <p class="p-400">Пн-Пт: с 09:00 до 17:00</p>
                    <p class="p-400">Суббота: с 11:00 до 15:00</p>
                </div>
            </div>

            <div class="vertical-boxes">
                <div>
                    <p class="p-500">офис г. Москва</p>
                    <h3>+7 (000) 000-00-00</h3>
                    <h3 class="flex"><img src="/telegram.svg" height="30px"><img src="/whatsapp.svg" height="30px"></h3>
                </div>
                <div>
                    <p class="p-500">офис г. Санкт-Петербург</p>
                    <h3>+7 (000) 000-00-00</h3>
                    <h3 class="flex"><img src="/telegram.svg" height="30px"><img src="/whatsapp.svg" height="30px"></h3>
                </div>
            </div>

            <div class="vertical-boxes">
                <div>
                    <p class="p-500">для партнеров</p>
                    <h4>Vasha@pochta.com</h4>
                </div>
                <div>
                    <p class="p-500">для справок</p>
                    <h4>Vasha@pochta.com</h4>
                </div>
            </div>

            <div class="vertical-boxes">
                <div>
                    <p class="p-500">Мы в соц. сетях</p>
                    <p class="flex">
                        <NuxtLink to="https://ok.ru" target="_blank"><img src="/odnoklassniki.svg" height="40px"> </NuxtLink>
                        <NuxtLink to="https://vk.com" target="_blank"><img src="/vk.svg" height="40px"></NuxtLink>
                        <NuxtLink to="https://dzen.ru/" target="_blank"><img src="/dzen.svg" height="40px"></NuxtLink>
                    </p>
                </div>
            </div>

            <div class="vertical-boxes">
                <button @click="scrollToTop" class="flex w-30 items-center">Наверх <img src="/arrow-up.svg" class="ml-2 h-2"></button>
            </div>
        </div>
        <div class="copyright">Copyright © {{ currentYear }} Название компании</div>
    </footer>
  </div>
</template>

<style lang="scss" scoped>
    $primary-color: rgba(20, 21, 41, 1);
    $secondary-color: rgba(63, 63, 97, 1);

    *{
        padding: 0;
    }

    footer{
        background-color: $primary-color;
        height: 400px;
        position: relative;
        bottom: 0;
        left: 0;
        right: 0;
        border-top-left-radius: 24px;
        border-top-right-radius: 24px;
        display: flex;
        justify-content: center;
        flex-direction: column;
        align-items: center;
        color: white;

        .copyright{
            width: 85%;
            font-weight: 400;
            font-size: 1rem;
        }

        .info{
            display: flex;
            width: 85%;
            justify-content: space-between;

            .vertical-boxes{
                display: flex;
                flex-direction: column;
                row-gap: 30px;
                
                .p-400{
                    font-weight: 400;
                    font-size: 1rem;
                    margin-bottom: 10px;
                }

                .p-500{
                    font-weight: 500;
                    font-size: 0.9rem;
                    margin-bottom: 10px;
                }

                h3{
                    margin-bottom: 10px;
                }

                p img{
                    margin-right: 5px;
                }

                
            }
            
            .vertical-boxes:last-child{
                display: flex;
                flex-direction: column;
                justify-content: flex-end;

                    button{
                        background-color: $secondary-color;
                        color: white;
                        padding: 10px 15px;
                        border: none;
                        border-radius: 8px;
                        
                    }
                }
        }
    }
</style>