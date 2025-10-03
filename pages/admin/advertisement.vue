<script setup>
  /* Meta Configuration */
definePageMeta({
    middleware: 'auth',
    layout: 'admin',
  })
  
  /* Imports */
  import { ref, onMounted, watch, computed } from 'vue'
  import { useRoute } from 'vue-router'
  
  /* Routing & Local Storage Key */
  const route = useRoute()
  const routeKey = computed(() => `adminData:${route.path}`)
  
  /* State Variables */
  const data = ref([])
  const isTitleModalOpen = ref(false)
  const isModalOpen = ref(false)
  const editingIndex = ref(null)
  const currentEditingId = ref(null)
  
  const newTitle = ref({ title: '' })
  const newItem = ref({ description: '', button: '', photo: '', tag: '' })
  
  /* Load Data on Mount */
  onMounted(() => {
    const stored = localStorage.getItem(routeKey.value)
    if (stored) {
      data.value = JSON.parse(stored)
    }
  })
  
  /* Watch for Data Changes */
  watch(data, (newVal) => {
    localStorage.setItem(routeKey.value, JSON.stringify(newVal))
  }, { deep: true })
  
  /* Handlers */
  
  // Open modal to edit existing title
  const editTitle = (index) => {
    const item = data.value[index]
    editingIndex.value = index
    currentEditingId.value = item.id
    newTitle.value.title = item.title
    isTitleModalOpen.value = true
  }
  
  // Save new or edited title
  const saveTitle = async () => {
    const token = localStorage.getItem('token')
    if (!token) {
      console.error('No token found. Please log in.')
      return
    }
  
    if (!newTitle.value.title) return
  
    const titleData = { 
      adverName: newTitle.value.title,
      adverNameRUS: newTitle.value.title
     }
  
    try {
      let response, saved
  
      if (editingIndex.value !== null && currentEditingId.value !== null) {
        // Update existing title
        response = await fetch(`http://10.192.6.27:8080/api/pages/updateAdvername/${currentEditingId.value}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify(titleData),
        })
  
        if (!response.ok) throw new Error('Failed to update title')
        saved = await response.json()
  
        data.value[editingIndex.value].title = saved.adverName || saved.adverNameRUS || newTitle.value.title
      } else {
        // Add new title
        response = await fetch('http://10.192.6.27:8080/api/pages/', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify(titleData),
        })
  
        if (!response.ok) throw new Error('Failed to save new title')
        saved = await response.json()
  
        data.value.push({
          id: saved.id,
          title: saved.adverName || saved.adverNameRUS || newTitle.value.title,
          items: []
        })
      }
    } catch (error) {
      console.error('Error saving title:', error)
    }
  
    // Reset modal
    newTitle.value.title = ''
    editingIndex.value = null
    currentEditingId.value = null
    isTitleModalOpen.value = false
  }
  
  // Cancel editing
  const cancelEdit = () => {
    isTitleModalOpen.value = false
    isModalOpen.value = false
    newTitle.value.title = ''
    editingIndex.value = null
    currentEditingId.value = null
  }
  
  // Delete a title
  const deleteTitle = async (index) => {
    const token = localStorage.getItem('token')
    const item = data.value[index]
  
    if (!item?.id) {
      console.error('Item or ID not found')
      return
    }
  
    try {
      const response = await fetch(`http://10.192.6.27:8080/api/pages/delete/${item.id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })
  
      if (!response.ok) throw new Error('Failed to delete title')
      data.value.splice(index, 1)
      console.log('Title deleted successfully')
    } catch (error) {
      console.error('Error deleting title:', error)
    }
  }
  
  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => resolve(reader.result)
      reader.onerror = (error) => reject(error)
    })
  }

  const handlePhotoChange = async (e) => {
  const file = e.target.files[0]
  if (file){
    const base64 = await fileToBase64(file)
    newItem.value.photo = base64
  }
}
const removePhoto = () => {
  newItem.value.photo = ''
}

const addItemIndex = ref(null)

const openAddModal = (index) => {
  addItemIndex.value = index
  newItem.value = {description: '', button: '', photo: '', tag: ''}
  isModalOpen = true
}

const saveItem = () => {
  if(addItemIndex === null) return

  const addItem = {
    description: newItem.value.description,
    button: newItem.value.button,
    photo: newItem.value.photo,
    tag: newItem.value.tag,
  }

  if(!data.value[addItemIndex].items){
    data.value[addItemIndex].items = []
  }

  data.value[addItemIndex].items.push(addItem)

  newItem.value = {description: '', button: '', photo: '', tag: ''}
  isModalOpen.value = false
  addItemIndex.value = null
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <!-- Add Title Button -->
    <div class="flex justify-end">
      <button @click="isTitleModalOpen = true" class="bg-blue-800 px-6 py-2 rounded-lg flex items-center gap-3 text-white">
        <span class="text-3xl">+</span> Добавить заголовок
      </button>
    </div>

    <!-- Title Cards -->
    <div v-for="(item, index) in data" :key="index" class="w-full flex flex-col">
      <div class="flex justify-between items-center text-white">
        <h1 class="text-3xl font-semibold break-words w-1/2">{{ item.title }}</h1>
        <div class="flex items-center gap-2">
          <button @click="editTitle(index)" class="bg-green-700 px-4 py-2 rounded-lg text-white text-lg">Изменить</button>
          <button @click="deleteTitle(index)" class="bg-red-700 px-4 py-2 rounded-lg text-white text-lg">Удалить</button>
          <button @click="() => openAddModal(index)" class="bg-blue-800 px-4 py-2 rounded-lg text-white text-lg">Добавить данные</button>
        </div>
      </div>

      <!-- Item Details Header -->
      <div class="secondary-color mt-4 p-4 rounded-lg flex flex-col">
        <div class="flex justify-between gap-10">
          <div class="w-[250px] font-semibold">Описание</div>
          <div class="w-[150px] font-semibold">Кнопка</div>
          <div class="w-[250px] font-semibold">Фото</div>
          <div class="w-[200px] font-semibold">Тэг</div>
          <div class="w-[70px]"></div>
        </div>
        <div class="">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div>
            <img class="w-2/5 cursor-pointer" src="/admin/edit.svg" @click="startEdit(index)">
            <img class="w-2/5 cursor-pointer" src="/admin/delete.svg" @click="deleteItem(index)">
          </div>
        </div>
      </div>
    </div>

    <!-- Title Modal -->
    <div
      v-if="isTitleModalOpen"
      @click.self="cancelEdit"
      class="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
    >
      <div class="primary-color p-6 rounded w-[700px] flex flex-col gap-6">
        <input
          v-model="newTitle.title"
          type="text"
          placeholder="Заголовок"
          @keyup.enter="saveTitle"
          class="secondary-color p-3 rounded-md w-full outline-none"
        />

        <div class="flex justify-end gap-2">
          <button @click="cancelEdit" class="secondary-color py-2 px-4 rounded">Отменить</button>
          <button @click="saveTitle" class="bg-blue-800 text-white py-2 px-4 rounded">Сохранить</button>
        </div>
      </div>
    </div>

    <!-- Title data modal -->
     <div v-if="isModalOpen" @click.self="cancelEdit" class="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div class="primary-color p-6 rounded w-[700px] flex flex-col gap-6">
        <div class="flex gap-4">
          <div class="flex flex-col w-3/5">
            <input class="bg-[rgb(63,63,97)] rounded-md p-2 outline-none mb-2" type="text" placeholder="Описание">
            <input class="bg-[rgb(63,63,97)] rounded-md p-2 outline-none mb-2" type="text" placeholder="Кнопка">
            <input class="bg-[rgb(63,63,97)] rounded-md p-2 outline-none" type="text" placeholder="Тэг">
          </div>

          <div class="w-2/5">
            <div class="flex gap-2  h-full ">
              <label class="cursor-pointer">
                <div class="bg-transparent border border-[rgb(63,63,97)] h-28 w-28 flex flex-col items-center justify-center">
                  <img src="/admin/add-photo.png" class="h-10" alt="Add photo">
                  <p class="text-center">Добавить фото</p>
                </div>
                <input type="file" @change="handlePhotoChange" class="hidden">
              </label>
              <div v-if="newItem.photo" class="relative group">
                <img :src="newItem.photo" class="h-28 w-28 object-cover border border-solid border-[rgb(63,63,97)] rounded-md">
                <button @click="removePhoto" class="absolute inset-0 h-28 w-28 hover:bg-[rgb(0,0,0,0.5)] text-white rounded-bl opacity-0 group-hover:opacity-100 transition">
                <span class="text-4xl">✕</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="flex justify-end gap-2">
          <button @click="cancelEdit" class="secondary-color py-2 px-4 rounded">Отменить</button>
          <button @click="saveItem" class="bg-blue-800 text-white py-2 px-4 rounded">Сохранить</button>
        </div>
      </div>
     </div>
  </div>
</template>
