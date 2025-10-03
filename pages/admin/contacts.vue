<script setup>
definePageMeta({
  middleware: 'auth',
  layout: 'admin'
})

import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const isModalOpen = ref(false)
const editIndex = ref(null)

const routeKey = computed(() => `adminData:${route.path}`)

const data = ref([])

onMounted(() => {
  const stored = localStorage.getItem(routeKey.value)
  if (stored) {
    data.value = JSON.parse(stored)
  }
})

watch(data, (newVal) => {
  localStorage.setItem(routeKey.value, JSON.stringify(newVal))
}, { deep: true })


const newItem = ref({
  title: '',
  text: '',
  photos: []
})

const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result)
    reader.onerror = (error) => reject(error)
  })
}

const handlePhotoChange = async (e) => {
  const files = e.target.files
  for (const file of files) {
    const base64 = await fileToBase64(file)
    newItem.value.photos.push(base64)
  }
}

const startEdit = (index) => {
  const item = data.value[index]
  newItem.value = { ...item, photos: [...item.photos] }
  editIndex.value = index
  isModalOpen.value = true
}

const saveItem = () => {
  if (newItem.value.title && newItem.value.text) {
    if (editIndex.value !== null) {
      data.value[editIndex.value] = { ...newItem.value }
      editIndex.value = null
    } else {
      data.value.push({ ...newItem.value })
    }
    newItem.value = { title: '', text: '', photos: [] }
    isModalOpen.value = false
  }
}

const deleteItem = (index) => {
  data.value.splice(index, 1)
}

const cancelEdit = () => {
  isModalOpen.value = false
  newItem.value = { title: '', text: '', photos: [] }
  editIndex.value = null
}

const removePhoto = (index) => {
  newItem.value.photos.splice(index, 1)
}

</script>

<template>
  <div class="flex flex-col gap-6">
   <div class="flex justify-end items-center">
      <button @click="isModalOpen = true" class="bg-blue-800 px-6 py-2 rounded-lg flex items-center gap-3 text-white">
        <span class="text-3xl">+</span> Добавить
      </button>
    </div>

   <div v-if="data.length > 0" v-for="(item, index) in data" :key="index" class="w-full h-fit rounded-2xl flex flex-col secondary-color py-4 px-10">
      <div class="flex justify-between gap-10">
        <div class="w-[150px] h-10"><h1>Текст</h1></div>
        <div class="w-[250px] h-10"><h1>Описание</h1></div>
        <div class="w-[350px] h-10"><h1>Фото</h1></div>
        <div class="w-[70px] h-10"></div>
      </div>
      <div class="flex justify-between gap-10">
        <div class="w-[150px] break-words whitespace-pre-wrap">{{ item.title }}</div>
        <div class="w-[250px] break-words whitespace-pre-wrap">{{ item.text }}</div>
        <div class="w-[350px] flex flex-wrap gap-4">
          <img v-for="(photo, pIndex) in item.photos" :key="pIndex" :src="photo" class="w-40 h-28 object-cover rounded-lg border-2 border-double border-gray-500">
        </div>
        <div class="w-[70px] flex items-center justify-between">
          <img class="w-2/5 cursor-pointer" src="/admin/edit.svg" @click="startEdit(index)">
          <img class="w-2/5 cursor-pointer" src="/admin/delete.svg" @click="deleteItem(index)">
        </div>
      </div>
    </div>

    <div v-if="isModalOpen" @click.self="cancelEdit" class="w-screen h-screen inset-0 fixed bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div class="primary-color flex flex-col rounded w-[700px] h-max p-6 gap-6">
        <div class="flex justify-center h-full w-full gap-4">
          <div class="flex flex-col gap-3 w-3/5">
            <input v-model="newItem.title" class="secondary-color p-3 rounded-md outline-none" placeholder="Текст" type="text">
            <textarea v-model="newItem.text" class="secondary-color scroll-area p-3 rounded-md outline-none h-1/2" placeholder="Описание"></textarea>
          </div>
          <div class="flex flex-wrap gap-2 h-full w-2/5">
            <label class="cursor-pointer">
              <div class="bg-transparent border border-[rgb(63,63,97)] h-28 w-28 flex flex-col items-center justify-center">
                <img src="/admin/add-photo.png" class="h-10" alt="Add photo">
                <p class="text-center">Добавить фото</p>
              </div>
              <input type="file" class="hidden" multiple @change="handlePhotoChange">
            </label>
            <div v-for="(img, index) in newItem.photos" :key="index" class="relative group">
              <img :src="img" class="h-28 w-28 object-cover border border-solid border-[rgb(63,63,97)] rounded-md">
              <button @click="removePhoto(index)" class="absolute inset-0 hover:bg-[rgb(0,0,0,0.5)] text-white text-xs px-1 rounded-bl opacity-0 group-hover:opacity-100 transition">
              <span class="text-4xl">✕</span>
              </button>
            </div>
          </div>
        </div>
        <div class="flex justify-end gap-2 h-fit">
          <button class="secondary-color py-2 px-4 rounded" @click="cancelEdit">Отменить</button>
          <button class="bg-blue-800 text-white py-2 px-4 rounded" @click="saveItem">Сохранить</button>
        </div>
      </div>
    </div>
  </div>
</template>
