<script setup>
    
</script>

<template>
  <div class="KakStatPartner">
    <h2>Как стать нашим партнёром? </h2>
    <p class="my-4">Просто оставьте заявку через форму ниже, и мы свяжемся с вами для обсуждения условий сотрудничества. <br>Присоединяйтесь к нам и получайте выгодные условия для роста и развития вашего бизнеса!</p>
    <NuxtLink to="/partner"><button>Стать партнером</button></NuxtLink>
  </div>
</template>

<style lang="scss" scoped>
.KakStatPartner {
    background-color: rgba(242, 242, 248, 1);
    width: 100%;
    height: fit-content;
    margin-top: 90px;
    border-radius: 10px;
    padding: 50px;

    h2{
        margin-top: 0;
        font-weight: 600;
        font-size: 1.6rem;
    }

    p{
        line-height: 1.5rem;
    }

    button{
        background-color: rgba(243, 62, 62, 1);
        border: 2px solid transparent;
        color: white;
        border-radius: 10px;
        padding: 15px 27px;
        font-weight: 700;
        font-size: 1rem;
        transition: all 0.4s;
        &:hover{
          background-color: transparent;
          color: rgba(243, 62, 62, 1);
          border: 2px solid rgba(243, 62, 62, 1);
        }
    }
}
</style>