<template>
  <div class="login-page d-flex align-items-center justify-content-center">
    <div class="login-card p-5 shadow-lg border-0 bg-white">
      <div class="text-center mb-5">
          <h2 class="font-weight-bold text-moss m-0">Mầm xanh.</h2>
          <p class="text-muted small text-uppercase letter-spacing-2 mt-2">Quản trị viên</p>
      </div>
      
      <form @submit.prevent="handleLogin">
        <div class="form-group mb-4">
          <label class="small font-weight-bold text-muted">MÃ SỐ NHÂN VIÊN (MSNV)</label>
          <input v-model="credentials.MSNV" type="text" class="form-control custom-input" placeholder="Nhập mã của bạn..." required>
        </div>
        <div class="form-group mb-5">
          <label class="small font-weight-bold text-muted">MẬT KHẨU</label>
          <input v-model="credentials.Password" type="password" class="form-control custom-input" placeholder="••••••••" required>
        </div>
        
        <button type="submit" class="btn btn-moss w-100 py-3 font-weight-bold shadow-sm rounded-pill">
            VÀO HỆ THỐNG <i class="fa fa-long-arrow-right ml-2"></i>
        </button>
      </form>
      
      <div class="mt-5 text-center">
        <router-link to="/" class="small text-muted text-decoration-none hover-moss">
            <i class="fa fa-angle-left mr-1"></i> Quay lại trang chủ
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      credentials: {
        MSNV: "",
        Password: ""
      }
    };
  },
  methods: {
    handleLogin() {
      // Logic đơn giản
      if (this.credentials.MSNV && this.credentials.Password) {
          alert("Chào mừng bạn đã trở lại với Mầm xanh! 🌿");
          this.$router.push("/admin");
      }
    }
  }
};
</script>

<style scoped>
.login-page { 
    height: 100vh; 
    background-color: #f8f7f2; 
    background-image: radial-gradient(#606c38 0.5px, #f8f7f2 0.5px); 
    background-size: 20px 20px;
}

.login-card { 
    width: 450px; 
    border-radius: 30px !important; 
}

.text-moss { color: #283618; }

.custom-input { 
    border-radius: 12px; 
    background-color: #f1f3f5; 
    border: 2px solid transparent; 
    padding: 25px 15px; 
    transition: 0.3s;
}

.custom-input:focus { 
    background-color: #fff; 
    border-color: #606c38; 
    box-shadow: none; 
}

.btn-moss { 
    background-color: #283618; 
    color: #fff; 
    border: none; 
    transition: 0.3s;
}

.btn-moss:hover { 
    background-color: #606c38; 
    transform: translateY(-2px); 
    box-shadow: 0 10px 20px rgba(40, 54, 24, 0.2) !important;
}

.hover-moss:hover { color: #606c38 !important; }
.letter-spacing-2 { letter-spacing: 2px; }
</style>