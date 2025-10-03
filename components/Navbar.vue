<script setup>
    import {useRouter} from 'vue-router';
    import { ref, onMounted, onBeforeUnmount } from 'vue';

    const { $menuBar } = useNuxtApp()
    const route = useRoute()
    const router = useRouter();
    const clickCount = ref(0)
    let clickTimeout= null

    const handleLogoClick = () => {
        clickCount.value++

        clearTimeout(clickTimeout)

        if(clickCount.value === 3){
            clickCount.value = 0
            router.push('/admin')
        } 

        clickTimeout = setTimeout(() => {
        if (clickCount.value === 1 || clickCount.value === 2) {
        window.location.href = '/'
        }
        clickCount.value = 0
    }, 400)
    }

    const dropDownMenu = ref(false)
    const dropdownRef = ref(null);

    const openMenu = () => {
        dropDownMenu.value = !dropDownMenu.value
    }

    const handleClickOutside = (event) => {
    if (
        dropDownMenu.value && dropdownRef.value && !dropdownRef.value.contains(event.target)
    ) {
        dropDownMenu.value = false;
    }
    };

    onMounted(() => {
    document.addEventListener('click', handleClickOutside);
    });

    onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside);
    });
</script>

<template>
  <div>
    <nav>
        <div class="sticky-nav gap-2">
            <ul class="flex items-center max-lg:w-8/12">
                <li v-for="menu in $menuBar" :key="menu.name" 
                :class="[
                'h-full items-center flex px-2 mx-[2px] max-lg:hidden',
                route.path === menu.link ? 'bg-[rgb(80,80,122)]' : 'hover:bg-[rgb(80,80,122)]'
            ]"><NuxtLink :to="menu.link" class="menu h-full flex items-center">{{ menu.name }}</NuxtLink></li>
            
            <li @click="openMenu" class="h-10 pl-3 lg:hidden cursor-pointer" ref="dropdownRef">
                <img src="/menu-three-lines.png" class="h-full">
            </li>

            <div v-if="dropDownMenu" class="absolute top-[78px] left-0 secondary-color shadow-[0_0_10px_rgba(0,0,0,0.5)] rounded-lg p-4 flex flex-col gap-2">
                <NuxtLink v-for="menu in $menuBar" :to="menu.link" :key="menu.name">{{ menu.name }}</NuxtLink>
            </div>
            </ul>
            
           <button class="py-3 px-10 max-lg:px-4">Связаться с нами</button>
        </div>

        <div class="logo-contact">
            <div class="logo-box cursor-pointer">
                <img @click="handleLogoClick" src="/logo.svg" alt="Logo">
                <div>
                    <h3 class="font-semibold text-xl mb-1">Название компании</h3>
                    <p>Автозапчасти</p>
                </div>
            </div>

            <div class="contact-box">
                <h3 class="flex">+7 (000) 000-00-00 <img src="/telegram.svg" height="30px"><img src="/whatsapp.svg" height="30px"></h3>
                <p>г. Москва, ул. Ленинская, дом 0, корп 0, офис 0</p>
            </div>
        </div>
    </nav>
  </div>
</template>

<style lang="scss" scoped>
    $primary-color: rgba(20, 21, 41, 1);
    $secondary-color: rgba(63, 63, 97, 1);
    
    .sticky-nav{
        display: flex;
        position: fixed;
        top: 20px;
        z-index: 100;
        width: 80%;
        justify-content: space-between;
        font-weight: 600;
        
        ul{
        list-style-type: none;
        margin: 0;
        color: white;
        background-color: $secondary-color;
        display: flex;
        border-radius: 12px;
        flex-wrap: wrap;
        width: 79%;

        li{
            font-size: 1rem;

            &:nth-child(1){
                margin-left: 20px;
            }
            .menu{
                color: white;
                text-decoration: none;
            }
        }
        }
        
        button{
            background-color: $secondary-color;
            border: none;
            font-weight: 600;
            color: white;
            border-radius: 12px;
            outline: none;
            font-size: 1rem;
            transition: all 0.3s;
            &:hover{
                background-color: rgb(80,80,122);
            }
        }
    }

    nav{
        background-color: $primary-color;
        width: 100%;
        height: 200px;
        border-bottom-right-radius: 24px;
        border-bottom-left-radius: 24px;
        padding: 12px;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        
        .logo-contact{
            display: flex;
            justify-content: space-between;
            width: 80vw;
            height: 55%;

            .logo-box{
                display: flex;

                img{
                    width: 65px;
                }

                div{
                    margin-left: 5px;
                    color: white;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                }
            }
        }
    }

    .contact-box{
        color: white;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: flex-end;
        
        img{
                vertical-align: middle;
            }
        h3, p{
            margin: 2px;
        }

        @media (max-width: 1024px) {
            display: none;
        }
    }
</style>