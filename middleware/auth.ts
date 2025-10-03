export default defineNuxtRouteMiddleware((to, from) => {
  if (process.client) {
    const isLoggedIn = localStorage.getItem('isLoggedIn')
    if (isLoggedIn !== 'true') {
      return navigateTo('/login-to-admin')
    }
  }
})
