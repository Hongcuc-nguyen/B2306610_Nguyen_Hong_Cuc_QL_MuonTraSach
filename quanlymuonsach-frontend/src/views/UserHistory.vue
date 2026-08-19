<template>
  <div class="user-history-page pb-5">
    <div class="container py-5">
      <!-- HEADER TRANG LỊCH SỬ -->
      <div class="d-flex justify-content-between align-items-end mb-5">
          <div>
              <h2 class="font-weight-bold text-moss m-0">Chào {{ userName }}, 🌿</h2>
              <p class="text-muted mt-2">Đây là hành trình đọc sách của bạn tại <b class="text-dark">Mầm xanh.</b></p>
          </div>
          <button @click="logout" class="btn btn-outline-moss px-4 rounded-pill font-weight-bold small shadow-none">
              <i class="fa fa-sign-out mr-1"></i> Đăng xuất
          </button>
      </div>

      <!-- BẢNG NHẬT KÝ ĐỌC SÁCH -->
      <div class="table-container bg-white shadow-sm rounded-xl overflow-hidden p-2">
        <table class="table table-hover border-0 mb-0">
          <thead class="bg-light text-muted small text-uppercase letter-spacing-1">
            <tr>
              <th class="border-0 px-4">Ngày mượn</th>
              <th class="border-0">Tên Sách</th>
              <th class="border-0 text-center">Hạn trả</th>
              <th class="border-0 text-center">Trạng thái</th>
              <th class="border-0 text-right px-4">Tiền phạt</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in myHistory" :key="item._id" class="history-row">
              <td class="align-middle px-4 small">{{ formatDate(item.NgayMuon) }}</td>
              <td class="align-middle">
                  <div class="font-weight-bold text-dark">{{ getBookName(item.MaSach) }}</div>
                  <small class="text-muted text-uppercase" style="font-size: 0.65rem;">Mã: {{ item.MaSach }}</small>
              </td>
              <td class="align-middle text-center small">{{ formatDate(item.HanTra) }}</td>
              <td class="align-middle text-center">
                  <span v-if="item.NgayTra" class="badge-custom bg-moss-light text-moss">Đã trả</span>
                  <span v-else class="badge-custom bg-clay-light text-clay">Đang mượn</span>
              </td>
              <td class="align-middle text-right px-4">
                  <span :class="item.Phat > 0 ? 'text-danger font-weight-bold' : 'text-muted small'">
                      {{ item.Phat > 0 ? item.Phat.toLocaleString() + 'đ' : '0đ' }}
                  </span>
              </td>
            </tr>
            <!-- Nếu không có dữ liệu -->
            <tr v-if="myHistory.length === 0">
                <td colspan="5" class="text-center py-5 text-muted">
                    <i class="fa fa-book fa-3x opacity-25 mb-3 d-block"></i>
                    Bạn chưa mượn cuốn nào hết trơn, ghé kệ sách chọn một cuốn nhe!
                </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- NÚT QUAY LẠI KỆ SÁCH -->
      <div class="text-center mt-5">
          <router-link to="/" class="btn btn-moss px-5 py-3 rounded-pill font-weight-bold shadow">
              <i class="fa fa-plus-circle mr-2"></i> MƯỢN THÊM SÁCH MỚI
          </router-link>
      </div>
    </div>
  </div>
</template>

<script>
import MuonSachService from "../services/muonsach.service";
import SachService from "../services/sach.service";

export default {
  data() {
    return {
      myHistory: [], 
      books: [],
      userName: sessionStorage.getItem("userName") || "Bạn đọc"
    };
  },
  methods: {
    formatDate(d) { 
        if(!d || d === '---') return '---';
        return new Date(d).toLocaleDateString('vi-VN'); 
    },
    getBookName(ma) {
        const b = this.books.find(x => x.MaSach === ma);
        return b ? b.TenSach : ma;
    },
    async loadData() {
      const ma = sessionStorage.getItem("userMa");
      // Nếu chưa đăng nhập thì đuổi ra trang login 
      if (!ma) return this.$router.push("/user-login");

      try {
        const [borrows, books] = await Promise.all([
            MuonSachService.getAll(), 
            SachService.getAll()
        ]);
        this.books = books;
        // Chỉ hiện lịch sử của riêng người này 
        this.myHistory = borrows.filter(i => i.MaDocGia === ma).reverse();
      } catch (e) {
        console.log("Lỗi load dữ liệu:", e);
      }
    },
    logout() {
        sessionStorage.clear();
        this.$router.push("/");
    }
  },
  mounted() { 
    this.loadData(); 
  }
}
</script>

<style scoped>
.user-history-page { background-color: #f8f7f2; min-height: 100vh; }
.text-moss { color: #283618 !important; }
.text-clay { color: #bc6c25 !important; }

/* Table Styling */
.rounded-xl { border-radius: 25px !important; }
.table-container { border: 1px solid rgba(0,0,0,0.02); }
.history-row:hover { background-color: #fafaf9; }

/* Custom Badge */
.badge-custom {
    padding: 6px 15px;
    border-radius: 50px;
    font-size: 0.75rem;
    font-weight: bold;
    display: inline-block;
}
.bg-moss-light { background-color: #e9f5db; color: #283618; }
.bg-clay-light { background-color: #fdf2e9; color: #bc6c25; }

/* Buttons */
.btn-moss { background-color: #283618; color: #fff; border: none; transition: 0.3s; }
.btn-moss:hover { background-color: #606c38; transform: translateY(-3px); }

.btn-outline-moss { border: 2px solid #283618; color: #283618; background: transparent; }
.btn-outline-moss:hover { background: #283618; color: #fff; }

.letter-spacing-1 { letter-spacing: 1px; }
</style>