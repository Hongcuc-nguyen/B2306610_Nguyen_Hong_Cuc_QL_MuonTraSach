<template>
  <div class="admin-layout d-flex">
    <!-- SIDEBAR MẦM XANH  -->
    <div class="sidebar p-4 d-flex flex-column text-white">
      <div class="logo-area mb-5">
        <h3 class="m-0 font-weight-bold">Mầm xanh.</h3>
        <small class="opacity-50 text-uppercase letter-spacing-1">Hệ thống quản trị</small>
      </div>
      
      <nav class="nav flex-column flex-grow-1">
        <router-link v-for="(item, idx) in menu" :key="idx" :to="item.link" class="nav-link" :class="{active: $route.path === item.link}">
          <i :class="item.icon" class="mr-3"></i> {{ item.text }}
        </router-link>
      </nav>

      <div class="sidebar-footer">
          <router-link to="/" class="logout-link small opacity-75"><i class="fa fa-sign-out mr-2"></i>Rời hệ thống</router-link>
      </div>
    </div>

    <!-- NỘI DUNG CHÍNH -->
    <div class="main-content flex-grow-1 p-5">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 class="font-weight-bold m-0 text-moss">Theo dõi Mượn & Trả</h3>
            <p class="text-muted small">Quản lý thời hạn và xử lý các trường hợp hư hỏng, mất sách.</p>
        </div>
        <button class="btn btn-moss shadow-sm px-4 font-weight-bold" data-toggle="modal" data-target="#borrowModal">
          + Ghi nhận lượt mượn
        </button>
      </div>

       <section class="filter-section p-4 mb-4 bg-white shadow-sm rounded-xl border">
          <div class="row">
              <!-- 1. Tìm theo tên/mã -->
              <div class="col-md-3 mb-3">
                  <label class="small font-weight-bold text-muted">TÌM ĐỘC GIẢ / SÁCH</label>
                  <input v-model="filters.keyword" type="text" class="form-control custom-input" placeholder="Nhập mã hoặc tên...">
              </div>
              <!-- 2. Lọc theo ngày mượn -->
              <div class="col-md-2 mb-3">
                  <label class="small font-weight-bold text-muted">NGÀY MƯỢN</label>
                  <input v-model="filters.dateBorrow" type="date" class="form-control custom-input">
              </div>
              <!-- 3. Lọc theo ngày trả -->
              <div class="col-md-2 mb-3">
                  <label class="small font-weight-bold text-muted">NGÀY TRẢ</label>
                  <input v-model="filters.dateReturn" type="date" class="form-control custom-input">
              </div>
              <!-- 4. Lọc theo trạng thái -->
              <div class="col-md-3 mb-3">
                  <label class="small font-weight-bold text-muted">TRẠNG THÁI</label>
                  <select v-model="filters.status" class="form-control custom-input">
                      <option value="">Tất cả trạng thái</option>
                      <option value="borrowing">Đang mượn</option>
                      <option value="overdue">Đang trễ hạn</option>
                      <option value="returned">Đã trả sách</option>
                  </select>
              </div>
              <!-- 5. Nút làm mới -->
              <div class="col-md-2 text-right mt-4">
                  <button @click="resetFilters" class="btn btn-link text-moss font-weight-bold small text-decoration-none">
                      Làm mới lọc
                  </button>
              </div>
          </div>
      </section>

      <!-- BẢNG DỮ LIỆU ĐÃ LỌC -->
      <div class="table-container shadow-sm bg-white rounded-xl overflow-hidden">
        <table class="table table-hover mb-0 border-0">
          <thead class="bg-light">
            <tr class="text-uppercase small font-weight-bold text-muted">
              <th class="border-0 px-4 py-3">Độc giả</th>
              <th class="border-0 py-3">Mã Sách</th>
              <th class="border-0 py-3 text-center">Hạn trả</th>
              <th class="border-0 py-3 text-center">Ngày mượn</th>
              <th class="border-0 py-3 text-center">Ngày trả</th>
              <th class="border-0 py-3 text-center">Trạng thái</th>
              <th class="border-0 py-3 text-center">Phạt</th>
              <th class="border-0 py-3 text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in filteredBorrowList" :key="item._id" :class="{'bg-light opacity-75': item.NgayTra}">
              <td class="align-middle px-4 font-weight-bold text-dark">{{ item.MaDocGia }}</td>
              <td class="align-middle text-muted">{{ item.MaSach }}</td>
              <td class="align-middle text-center" :class="{'text-danger font-weight-bold': isOverdue(item)}">{{ formatDate(item.HanTra) }}</td>
              <td class="align-middle text-center small">{{ formatDate(item.NgayMuon) }}</td>
              <td class="align-middle text-center small text-moss font-weight-bold">{{ item.NgayTra ? formatDate(item.NgayTra) : '---' }}</td>
              <td class="align-middle text-center">
                <span :class="getStatus(item).class" class="badge-custom">
                  {{ getStatus(item).text }}
                </span>
              </td>
              <td class="align-middle text-center">
                <span :class="item.Phat > 0 ? 'text-danger' : 'text-muted'" class="font-weight-bold small">
                    {{ getFineLabel(item) }}
                </span>
              </td>
              <td class="align-middle text-center">
                <div v-if="!item.NgayTra">
                  <button @click="handleReturn(item)" class="btn btn-action-green mr-2 shadow-none">Trả</button>
                  <button @click="openRenewModal(item)" class="btn btn-action-orange shadow-none">Gia hạn</button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredBorrowList.length === 0">
                <td colspan="8" class="text-center py-5 text-muted">Không tìm thấy lượt mượn nào phù hợp bà ơi! 🌿</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    </div>

    <!-- MODAL MƯỢN SÁCH -->
    <div class="modal fade" id="borrowModal" data-backdrop="false" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow-lg" style="border-radius: 25px;">
          <div class="modal-header border-0 p-4 pb-0">
            <h5 class="modal-title font-weight-bold text-moss">Lập phiếu mượn mới</h5>
            <button type="button" class="close" data-dismiss="modal"><span>&times;</span></button>
          </div>
          <div class="modal-body p-4">
            <form @submit.prevent="handleBorrow">
              <div class="form-group mb-3">
                <label class="small font-weight-bold text-muted">NGƯỜI MƯỢN</label>
                <select v-model="newBorrow.MaDocGia" class="form-control custom-input" required>
                  <option value="" disabled>-- Chọn bạn đọc --</option>
                  <option v-for="r in readers" :key="r.MaDocGia" :value="r.MaDocGia">{{ r.MaDocGia }} - {{ r.Ten }}</option>
                </select>
              </div>
              <div class="form-group mb-4">
                <label class="small font-weight-bold text-muted">SÁCH MƯỢN</label>
                
<select v-model="newBorrow.MaSach" class="form-control custom-input" required>
  <option value="" disabled>-- Chọn tên sách --</option>
  
  <!-- CHỈ HIỆN SÁCH CÓ SỐ QUYỂN > 0  -->
  <option v-for="b in books.filter(x => x.SoQuyen > 0)" :key="b.MaSach" :value="b.MaSach">
    {{ b.MaSach }} - {{ b.TenSach }} (Còn {{ b.SoQuyen }})
  </option>
</select>
              </div>
              <button type="submit" class="btn btn-moss btn-block py-3 font-weight-bold shadow-sm rounded-pill">XÁC NHẬN MƯỢN NGAY</button>
            </form>
          </div>
        </div>
      </div>
    </div>

    <!-- MODAL XÁC NHẬN TRẢ KÈM TÌNH TRẠNG -->
    <div class="modal fade" id="confirmReturnModal" tabindex="-1" data-backdrop="false">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow-lg" style="border-radius: 25px;">
          <div class="modal-body p-5">
            <div class="text-center mb-4">
                <div class="icon-circle-lg bg-light text-moss mx-auto mb-3"><i class="fa fa-check fa-2x"></i></div>
                <h4 class="font-weight-bold m-0">Xác nhận trả sách</h4>
                <p class="text-muted small">Vui lòng kiểm tra kỹ tình trạng sách trước khi xác nhận nhe.</p>
            </div>

            <div class="form-group mb-4">
              <label class="small font-weight-bold text-muted text-uppercase">Tình trạng sách khi nhận lại</label>
              <select v-model="selectedReturnStatus" class="form-control custom-input">
                <option value="BinhThuong">Sách còn tốt (Bình thường)</option>
                <option value="Hong">Sách bị hư hỏng (Phạt 30%)</option>
                <option value="Mat">Mất sách (Phạt 100%)</option>
              </select>
            </div>

            <div class="bg-light p-3 rounded-lg text-center mb-4">
              <span class="text-danger font-weight-bold">{{ getFineLabelForSelection() }}</span>
            </div>

            <div class="row">
                <div class="col-6">
                    <button type="button" class="btn btn-light btn-block py-3 rounded-pill font-weight-bold" data-dismiss="modal">Hủy</button>
                </div>
                <div class="col-6">
                    <button @click="executeReturn" class="btn btn-moss btn-block py-3 rounded-pill font-weight-bold shadow-sm">XÁC NHẬN</button>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- MODAL GIA HẠN THỦ CÔNG -->
    <div class="modal fade" id="renewModal" data-backdrop="false" tabindex="-1">
      <div class="modal-dialog modal-sm modal-dialog-centered">
        <div class="modal-content border-0 shadow-lg" style="border-radius: 25px;">
          <div class="modal-header border-0 p-4 pb-0 text-center">
            <h5 class="modal-title font-weight-bold w-100 text-moss">Gia hạn trả sách</h5>
            <button type="button" class="close" data-dismiss="modal"><span>&times;</span></button>
          </div>
          <div class="modal-body p-4">
            <div class="form-group mb-4">
              <label class="small font-weight-bold text-muted">CHỌN NGÀY HẸN TRẢ MỚI</label>
              <input v-model="manualRenewDate" type="date" class="form-control custom-input py-4">
            </div>
            <button @click="executeManualRenew" class="btn btn-warning btn-block py-3 font-weight-bold shadow-sm text-white rounded-pill">CẬP NHẬT HẠN MỚI</button>
          </div>
        </div>
      </div>
    </div>


</template>

<script>
import MuonSachService from "../services/muonsach.service";
import SachService from "../services/sach.service";
import DocGiaService from "../services/docgia.service";
import Swal from "sweetalert2"; 

export default {
  data() {
    return {
      borrowList: [], books: [], readers: [],
      selectedBorrowId: null,
      selectedReturnStatus: 'BinhThuong',
      manualRenewDate: "",
      newBorrow: { MaDocGia: "", MaSach: "", NgayMuon: new Date().toISOString().split('T')[0] },
      // BIẾN CHỨA DỮ LIỆU LỌC
      filters: {
          keyword: "",
          dateBorrow: "",
          dateReturn: "",
          status: ""
      },
      menu: [
          { text: 'Tổng quan', link: '/admin', icon: 'fa fa-th-large' },
          { text: 'Kho sách', link: '/admin/sach', icon: 'fa fa-book' },
          { text: 'Độc giả', link: '/admin/docgia', icon: 'fa fa-users' },
          { text: 'Mượn & trả', link: '/admin/muon', icon: 'fa fa-retweet' },
          { text: 'Nhà xuất bản', link: '/admin/nxb', icon: 'fa fa-building' },
          { text: 'Nhân viên', link: '/admin/nhanvien', icon: 'fa fa-user-secret' }
      ]
    };
  },
  computed: {
    // HÀM XỬ LÝ LỌC THÔNG MINH
    filteredBorrowList() {
        let result = [...this.borrowList];

        // 1. Lọc theo từ khóa (Mã độc giả hoặc Mã sách)
        if (this.filters.keyword) {
            const k = this.filters.keyword.toLowerCase();
            result = result.filter(i => i.MaDocGia.toLowerCase().includes(k) || i.MaSach.toLowerCase().includes(k));
        }

        // 2. Lọc theo ngày mượn
        if (this.filters.dateBorrow) {
            result = result.filter(i => i.NgayMuon === this.filters.dateBorrow);
        }

        // 3. Lọc theo ngày trả
        if (this.filters.dateReturn) {
            result = result.filter(i => i.NgayTra === this.filters.dateReturn);
        }

        // 4. Lọc theo trạng thái
        if (this.filters.status) {
            if (this.filters.status === 'returned') {
                result = result.filter(i => i.NgayTra);
            } else if (this.filters.status === 'overdue') {
                result = result.filter(i => !i.NgayTra && this.isOverdue(i));
            } else if (this.filters.status === 'borrowing') {
                result = result.filter(i => !i.NgayTra && !this.isOverdue(i));
            }
        }

        return result;
    }
  },
  methods: {
    addDays(dateString, days) {
      if (!dateString) return '';
      const date = new Date(`${dateString}T00:00:00`);
      date.setDate(date.getDate() + days);
      return date.toISOString().split('T')[0];
    },
    formatDate(dateString) {
      if (!dateString || dateString === '---') return '---';
      const date = new Date(`${dateString}T00:00:00`);
      return date.toLocaleDateString('vi-VN');
    },
    getStatus(item) {
      if (item.NgayTra) return { text: 'Đã trả', class: 'bg-moss text-white' };
      if (this.isOverdue(item)) return { text: 'Trễ hạn', class: 'bg-danger text-white' };
      return { text: 'Đang mượn', class: 'bg-warning text-white' };
    },
    isOverdue(item) {
      if (item.NgayTra) return false;
      const today = new Date().toISOString().split('T')[0];
      return today > item.HanTra;
    },
    getFineLabel(item) {
      if (item.NgayTra) {
        const money = Number(item.Phat || 0).toLocaleString() + "đ";
        return item.TinhTrangSach !== 'BinhThuong' ? `Lỗi: ${money}` : money;
      }
      return this.isOverdue(item) ? "Đang trễ hạn" : "0đ";
    },
    // HÀM TÍNH TIỀN PHẠT 
    calculateFine(item, tinhTrang, ngayTraThucTe) {
        let fine = 0;
        
        // 1. Phạt trễ hạn (Ví dụ: 5,000đ mỗi ngày trễ)
        const dateLimit = new Date(item.HanTra);
        const dateActual = new Date(ngayTraThucTe);
        const diffTime = dateActual - dateLimit;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays > 0) {
            fine += diffDays * 5000; 
        }

        // 2. Phạt tình trạng sách (Dựa trên đơn giá sách)
        const book = this.books.find(b => b.MaSach === item.MaSach);
        const price = book ? (book.DonGia || 0) : 0;

        if (tinhTrang === 'Hong') fine += price * 0.3; // Phạt 30% giá trị
        if (tinhTrang === 'Mat') fine += price * 2;    // Phạt 200% giá trị

        return fine;
    },
    //HÀM HIỂN THỊ TRÊN MODAL TRẢ
    getFineLabelForSelection() {
        const item = this.borrowList.find(i => i._id === this.selectedBorrowId);
        if (!item) return "---";
        const today = new Date().toISOString().split('T')[0];
        const amount = this.calculateFine(item, this.selectedReturnStatus, today);
        return amount > 0 ? `Tiền phạt dự kiến: ${amount.toLocaleString()}đ` : "Không có phí phạt ✨";
    },
    async initData() {
      try {
        const [borrows, books, readers] = await Promise.all([
            MuonSachService.getAll(), SachService.getAll(), DocGiaService.getAll()
        ]);
        this.borrowList = borrows.map(i => ({...i, HanTra: i.HanTra || this.addDays(i.NgayMuon, 7)}));
        this.books = books; this.readers = readers;
      } catch (e) { console.log(e); }
    },
    resetFilters() {
        this.filters = { keyword: "", dateBorrow: "", dateReturn: "", status: "" };
    },
    async handleBorrow() {
      try {
        const payload = { ...this.newBorrow, HanTra: this.addDays(this.newBorrow.NgayMuon, 7) };
        await MuonSachService.create(payload);
        
        Swal.fire({
          icon: 'success',
          title: 'Đã mượn sách!',
          text: 'Hệ thống đã ghi nhận lượt mượn mới nhe bà 🌿',
          confirmButtonColor: '#283618'
        });

        window.$('#borrowModal').modal('hide');
        await this.initData();
      } catch (e) { 
        Swal.fire('Lỗi!', 'Hông mượn được rồi, bạn check lại nhe!', 'error'); 
      }
    },

    handleReturn(item) {
      this.selectedBorrowId = item._id;
      this.selectedReturnStatus = 'BinhThuong';
      window.$('#confirmReturnModal').modal('show');
    },

    async executeReturn() {
      try {
        const item = this.borrowList.find(record => record._id === this.selectedBorrowId);
        const ngayTra = new Date().toISOString().split('T')[0];
        const phat = this.calculateFine(item, this.selectedReturnStatus, ngayTra);
        
        await MuonSachService.updateReturn(this.selectedBorrowId, {
          NgayTra: ngayTra, 
          TinhTrangSach: this.selectedReturnStatus, 
          Phat: phat
        });

        Swal.fire({
          icon: 'success',
          title: 'Đã trả sách!',
          text: 'Ghi nhận ngày trả và tiền phạt xong rồi nhe ✨',
          confirmButtonColor: '#283618'
        });

        window.$('#confirmReturnModal').modal('hide');
        await this.initData();
      } catch (error) { 
          Swal.fire('Lỗi!', 'Lỗi khi trả sách rồi bà ơi!', 'error'); 
      }
    },

    openRenewModal(item) {
        this.selectedBorrowId = item._id;
        this.manualRenewDate = item.HanTra;
        window.$('#renewModal').modal('show');
    },

    async executeManualRenew() {
        if (!this.manualRenewDate) {
            return Swal.fire({
                icon: 'warning',
                title: 'Bà ơi...',
                text: 'Chưa chọn ngày hẹn trả mới kìa bà!',
                confirmButtonColor: '#bc6c25'
            });
        }
        try {
            await MuonSachService.renew(this.selectedBorrowId, { HanTra: this.manualRenewDate });
            
            Swal.fire({
                icon: 'success',
                title: 'Gia hạn xong!',
                text: 'Bạn đọc có thêm thời gian đọc sách rồi nhe 🥳',
                confirmButtonColor: '#283618'
            });

            window.$('#renewModal').modal('hide');
            await this.initData();
        } catch (e) { 
            Swal.fire('Lỗi!', 'Lỗi gia hạn Backend rồi!', 'error'); 
        }
    }
  },
  mounted() { this.initData(); }
};
</script>

<style scoped>
.admin-layout { min-height: 100vh; background-color: #f8f7f2; }
.sidebar { width: 280px; background-color: #283618; height: 100vh; position: fixed; top: 0; left: 0; }
.main-content { margin-left: 280px; width: calc(100% - 280px); }

.nav-link { color: rgba(255,255,255,0.5) !important; padding: 15px 20px; border-radius: 15px; margin-bottom: 5px; transition: 0.3s; }
.nav-link:hover, .nav-link.active { background-color: rgba(255,255,255,0.1); color: #fff !important; font-weight: bold; }
.logout-link { text-decoration: none; color: #dda15e !important; }

.text-moss { color: #606c38; }
.bg-moss { background-color: #606c38 !important; }
.btn-moss { background-color: #606c38; color: #fff; border-radius: 12px; }
.btn-moss:hover { background-color: #4a5d23; color: #fff; }

.table-container { border-radius: 20px; background: #fff; }
.rounded-xl { border-radius: 20px !important; }
.custom-input { border-radius: 12px; background-color: #f1f3f5; border: none; padding: 12px 15px; }

/* Trạng thái */
.badge-custom { padding: 8px 12px; border-radius: 8px; font-size: 0.75rem; font-weight: bold; }
.icon-circle-lg { width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }

/* Nút thao tác gọn gàng */
.btn-action-green { color: #28a745; background: #e8f5e9; border: none; border-radius: 8px; padding: 5px 12px; font-weight: bold; font-size: 0.8rem; }
.btn-action-orange { color: #fd7e14; background: #fff3e0; border: none; border-radius: 8px; padding: 5px 12px; font-weight: bold; font-size: 0.8rem; }
.letter-spacing-1 { letter-spacing: 2px; }
</style>