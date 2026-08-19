<script setup>
import { RouterView } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<template>
  <div id="app">
    <AppHeader v-if="!$route.path.includes('admin')" />
    
    <!-- Nơi nội dung các trang (Home, Login...) sẽ hiện ra -->
    <RouterView />

    <AppFooter v-if="!$route.path.includes('admin')" />
  </div>
</template>

<style>
/* CSS dùng chung cho toàn bộ app */
@import 'bootstrap/dist/css/bootstrap.min.css';
@import 'font-awesome/css/font-awesome.min.css';
</style>