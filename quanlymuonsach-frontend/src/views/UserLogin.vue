<template>
  <div class="user-login-page d-flex align-items-center justify-content-center">
    <div class="login-card p-5 shadow-lg border-0 bg-white">
      <div class="text-center mb-5">
          <h2 class="font-weight-bold text-moss m-0">Mầm xanh.</h2>
          <p class="text-muted small text-uppercase letter-spacing-2 mt-2">Tra cứu lịch sử đọc sách</p>
      </div>
      
      <form @submit.prevent="handleLogin">
        <div class="form-group mb-4">
          <label class="small font-weight-bold text-muted">MÃ ĐỘC GIẢ (IN TRÊN THẺ)</label>
          <input v-model="maDocGia" type="text" class="form-control custom-input" placeholder="Ví dụ: DG01" required>
        </div>
        <div class="form-group mb-5">
          <label class="small font-weight-bold text-muted">SỐ ĐIỆN THOẠI ĐĂNG KÝ</label>
          <input v-model="phone" type="password" class="form-control custom-input" placeholder="••••••••" required>
        </div>
        
        <button type="submit" class="btn btn-moss w-100 py-3 font-weight-bold shadow-sm rounded-pill">
            XEM LỊCH SỬ MƯỢN <i class="fa fa-history ml-2"></i>
        </button>
      </form>
      
      <div class="mt-5 text-center">
        <router-link to="/" class="small text-muted text-decoration-none hover-moss">
            <i class="fa fa-angle-left mr-1"></i> Quay lại kệ sách
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
import DocGiaService from "../services/docgia.service";

export default {
  data() {
    return {
      maDocGia: "",
      phone: ""
    };
  },
  methods: {
    async handleLogin() {
      try {
        const readers = await DocGiaService.getAll();
        // Kiểm tra xem có độc giả nào khớp mã và số điện thoại ko
        const user = readers.find(r => r.MaDocGia === this.maDocGia && r.DienThoai === this.phone);
        
        if (user) {
          alert(`Chào ${user.Ten}! Mầm xanh đang lấy lại nhật ký đọc sách của bạn nhe. 🌿`);
          sessionStorage.setItem("userMa", this.maDocGia);
          sessionStorage.setItem("userName", user.Ten);
          this.$router.push("/user-history");
        } else {
          alert("Thông tin không đúng rồi bạn ơi, bạn kiểm tra lại trên thẻ nhe!");
        }
      } catch (e) { 
        alert("Có lỗi kết nối hệ thống rồi!"); 
      }
    }
  }
}
</script>

<style scoped>
.user-login-page { 
    height: 90vh; 
    background-color: #f8f7f2; 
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
    background-color: #606c38; 
    color: #fff; 
    border: none; 
    transition: 0.3s;
}

.btn-moss:hover { 
    background-color: #283618; 
    transform: translateY(-2px); 
    box-shadow: 0 10px 20px rgba(40, 54, 24, 0.2) !important;
}

.hover-moss:hover { color: #606c38 !important; }
.letter-spacing-2 { letter-spacing: 2px; }
</style>