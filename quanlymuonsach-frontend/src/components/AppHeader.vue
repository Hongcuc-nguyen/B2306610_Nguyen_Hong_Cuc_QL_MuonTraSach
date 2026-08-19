<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-transparent py-4">
    <div class="container">
      <router-link class="navbar-brand font-weight-bold" to="/">Thư viện<span class="small font-weight-light text-muted"> Mầm xanh</span></router-link>
      
      <div class="ml-auto d-flex align-items-center">
        <!-- Trong AppHeader.vue -->
        <router-link to="/about" class="nav-link text-dark mx-2">Về Mầm xanh</router-link>
        
        <!-- Nút Lịch sử cho Khách -->
        <router-link to="/user-login" class="nav-link text-dark mx-2">
            <i class="fa fa-history mr-1"></i> Lịch sử mượn
        </router-link>

        <router-link to="/login" class="btn btn-outline-dark rounded-pill ml-3">Dành cho nhân viên →</router-link>
      </div>
    </div>
  </nav>
</template>