<template>
  <div class="admin-layout d-flex">
    <!-- SIDEBAR -->
    <div class="sidebar p-4 d-flex flex-column text-white">
      <div class="logo-area mb-5">
        <h3 class="m-0 font-weight-bold">Mầm xanh.</h3>
        <small class="opacity-50 text-uppercase letter-spacing-1">Hệ thống quản trị</small>
      </div>
      
     <nav class="nav flex-column flex-grow-1">
        <router-link to="/admin" class="nav-link"><i class="fa fa-th-large mr-3"></i> Tổng quan</router-link>
        <router-link to="/admin/sach" class="nav-link"><i class="fa fa-book mr-3"></i> Kho sách</router-link>
        <router-link to="/admin/docgia" class="nav-link"><i class="fa fa-users mr-3"></i> Độc giả</router-link>
        <router-link to="/admin/muon" class="nav-link"><i class="fa fa-retweet mr-3"></i> Mượn & trả</router-link>
        <router-link to="/admin/nxb" class="nav-link"><i class="fa fa-building mr-3"></i> Nhà xuất bản</router-link>
        <router-link to="/admin/nhanvien" class="nav-link"><i class="fa fa-user-secret mr-3"></i> Nhân viên</router-link>
      </nav>

      <div class="sidebar-footer">
          <router-link to="/" class="logout-link small opacity-75"><i class="fa fa-sign-out mr-2"></i> Rời hệ thống</router-link>
      </div>
    </div>

    <!-- NỘI DUNG CHÍNH -->
    <div class="main-content flex-grow-1 p-5">
      <div class="top-header d-flex justify-content-between mb-5">
          <h4 class="font-weight-bold">Chào buổi sáng, Hồng Cúc 🌿</h4>
          <div class="date-tag small">{{ new Date().toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) }}</div>
      </div>

      <!-- CÁC THẺ THỐNG KÊ CƠ BẢN -->
      <div class="row mb-5">
          <div class="col-md-4">
              <div class="stat-box box-clay text-white">
                  <span class="small opacity-75 text-uppercase">Tổng số đầu sách</span>
                  <div class="display-4 font-weight-bold">{{ stats.books }}</div>
                  <i class="fa fa-bookmark icon-bg"></i>
              </div>
          </div>
          <div class="col-md-4">
              <div class="stat-box box-moss text-white">
                  <span class="small opacity-75 text-uppercase">Lượt mượn trả</span>
                  <div class="display-4 font-weight-bold">{{ stats.borrows }}</div>
                  <i class="fa fa-exchange icon-bg"></i>
              </div>
          </div>
          <div class="col-md-4">
              <div class="stat-box box-dark shadow-sm border-0">
                  <span class="small opacity-50 text-uppercase">Độc giả hệ thống</span>
                  <div class="display-4 font-weight-bold text-moss">{{ stats.readers }}</div>
                  <i class="fa fa-users icon-bg opacity-10"></i>
              </div>
          </div>
      </div>

      <!-- PHẦN THỐNG KÊ CHI TIẾT  -->
      <div class="row mb-5">
          <!-- Sách mượn nhiều nhất -->
          <div class="col-md-4">
              <div class="ranking-card bg-white p-4 rounded-xl shadow-sm h-100 border-0">
                  <h6 class="text-muted small font-weight-bold mb-3"><i class="fa fa-trophy text-warning mr-2"></i>SÁCH "HOT" NHẤT</h6>
                  <div v-if="topBook" class="d-flex align-items-center">
                      <img :src="topBook.HinhAnh" class="rounded mr-3 shadow-sm" style="width: 50px; height: 70px; object-fit: cover;">
                      <div>
                          <p class="m-0 font-weight-bold text-truncate" style="max-width: 150px;">{{ topBook.TenSach }}</p>
                          <small class="text-moss font-weight-bold">{{ topBook.count }} lượt mượn</small>
                      </div>
                  </div>
                  <small v-else class="text-muted">Đang cập nhật...</small>
              </div>
          </div>

          <!-- Độc giả tích cực nhất -->
          <div class="col-md-4">
              <div class="ranking-card bg-white p-4 rounded-xl shadow-sm h-100 border-0">
                  <h6 class="text-muted small font-weight-bold mb-3"><i class="fa fa-star text-warning mr-2"></i>BẠN ĐỌC CHĂM CHỈ</h6>
                  <div v-if="topReader" class="d-flex align-items-center">
                      <div class="avatar-circle mr-3">{{ topReader.Ten.charAt(0) }}</div>
                      <div>
                          <p class="m-0 font-weight-bold">{{ topReader.Ten }}</p>
                          <small class="text-moss font-weight-bold">{{ topReader.count }} lần mượn sách</small>
                      </div>
                  </div>
                  <small v-else class="text-muted">Đang cập nhật...</small>
              </div>
          </div>

          <!-- Sách mượn ít nhất -->
          <div class="col-md-4">
              <div class="ranking-card bg-white p-4 rounded-xl shadow-sm h-100 border-0">
                  <h6 class="text-muted small font-weight-bold mb-3"><i class="fa fa-leaf text-success mr-2"></i>SÁCH ĐANG CHỜ ĐỢI</h6>
                  <div v-if="leastBook" class="d-flex align-items-center">
                      <img :src="leastBook.HinhAnh" class="rounded mr-3 shadow-sm" style="width: 50px; height: 70px; object-fit: cover; opacity: 0.7;">
                      <div>
                          <p class="m-0 font-weight-bold text-truncate" style="max-width: 150px;">{{ leastBook.TenSach }}</p>
                          <small class="text-muted">{{ leastBook.count }} lượt mượn (ít nhất)</small>
                      </div>
                  </div>
                  <small v-else class="text-muted">Đang cập nhật...</small>
              </div>
          </div>
      </div>

      
      <!-- PHẦN HOẠT ĐỘNG CHI TIẾT -->
<div class="activity-section">
    <div class="d-flex justify-content-between align-items-end mb-4">
        <div>
            <h5 class="font-weight-bold mb-1">Nhật ký hoạt động hệ thống</h5>
            <p class="text-muted small">Theo dõi mọi biến động của kho sách và độc giả</p>
        </div>
        
        <!-- THANH LỌC (FILTER) -->
        <div class="d-flex flex-wrap shadow-sm bg-white p-2 rounded-xl border">
            <div class="filter-group mr-3">
                <small class="d-block text-muted ml-2">Ngày thực hiện</small>
                <input type="date" v-model="filters.date" class="form-control form-control-sm border-0 bg-light shadow-none">
            </div>
            <div class="filter-group mr-3">
                <small class="d-block text-muted ml-2">Loại hoạt động</small>
                <select v-model="filters.type" class="form-control form-control-sm border-0 bg-light shadow-none">
                    <option value="">Tất cả hoạt động</option>
                    <option value="MUON">Mượn sách</option>
                    <option value="TRA">Trả sách</option>
                    <option value="MAT_HONG">Sự cố (Mất/Hỏng)</option>
                    <option value="THEM_MOI">Thêm mới (Sách/Độc giả)</option>
                </select>
            </div>
            <div class="filter-group">
                <small class="d-block text-muted ml-2">Tìm kiếm nhanh</small>
                <input type="text" v-model="filters.search" placeholder="Mã độc giả, tên sách..." class="form-control form-control-sm border-0 bg-light shadow-none">
            </div>
            <button @click="resetFilters" class="btn btn-sm btn-link text-muted mt-3">Xóa lọc</button>
        </div>
    </div>

    <div class="custom-card shadow-sm border-0 bg-white rounded-xl overflow-hidden">
        <div class="table-responsive">
            <table class="table table-hover mb-0">
                <thead class="bg-light">
                    <tr class="small text-uppercase">
                        <th class="border-0 pl-4">Thời gian</th>
                        <th class="border-0">Hoạt động</th>
                        <th class="border-0">Đối tượng</th>
                        <th class="border-0 text-right pr-4">Trạng thái</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(act, idx) in filteredActivities" :key="idx">
                        <td class="pl-4 py-3">
                            <span class="font-weight-bold d-block">{{ formatDate(act.timestamp) }}</span>
                            <small class="text-muted">{{ formatTime(act.timestamp) }}</small>
                        </td>
                        <td>
                            <div class="d-flex align-items-center">
                                <div :class="['icon-circle mr-3', getIconClass(act.type)]">
                                    <i :class="getIcon(act.type)"></i>
                                </div>
                                <div>
                                    <div class="font-weight-bold">{{ act.action }}</div>
                                    <small class="text-muted">{{ act.details }}</small>
                                </div>
                            </div>
                        </td>
                        <td>
    <span class="target-tag">{{ act.target }}</span>
</td>
                        <td class="text-right pr-4">
                            <span :class="['status-dot', getStatusColor(act.type)]"></span>
                            <small class="font-weight-bold">{{ act.typeLabel }}</small>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        
        <div v-if="filteredActivities.length === 0" class="p-5 text-center text-muted bg-white">
            <img src="https://cdn-icons-png.flaticon.com/512/6134/6134065.png" style="width: 80px; opacity: 0.3;" class="mb-3">
            <p>Không tìm thấy hoạt động nào phù hợp bà ơi. 🌿</p>
        </div>
    </div>
</div>
    </div>
  </div>
</template>

<script>
import SachService from "../services/sach.service";
import DocGiaService from "../services/docgia.service";
import MuonSachService from "../services/muonsach.service";
import NhanVienService from "../services/nhanvien.service";

export default {
  data() {
    return {
      stats: { books: 0, readers: 0, borrows: 0, employees: 0 },
      allActivities: [], // Đây là nơi chứa tất cả lịch sử
      filters: {
        date: '',
        type: '',
        search: ''
      },
      topBook: null,
      leastBook: null,
      topReader: null
    };
  },
  computed: {
    // Hàm này tự động lọc dữ liệu khi nhập vào ô tìm kiếm hoặc chọn ngày
    filteredActivities() {
      return this.allActivities.filter(act => {
        const matchDate = this.filters.date ? act.timestamp.includes(this.filters.date) : true;
        const matchType = this.filters.type ? act.category === this.filters.type : true;
        const matchSearch = this.filters.search 
            ? (act.action + act.target + act.details).toLowerCase().includes(this.filters.search.toLowerCase())
            : true;
        return matchDate && matchType && matchSearch;
      });
    }
  },
  methods: {
    formatDate(d) { return d ? new Date(d).toLocaleDateString('vi-VN') : '---'; },
    formatTime(d) { return d ? new Date(d).toLocaleTimeString('vi-VN', {hour: '2-digit', minute:'2-digit'}) : ''; },
    
    resetFilters() {
      this.filters = { date: '', type: '', search: '' };
    },

    async fetchStats() {
      try {
        const [books, readers, borrows, employees] = await Promise.all([
          SachService.getAll(), 
          DocGiaService.getAll(), 
          MuonSachService.getAll(), 
          NhanVienService.getAll()
        ]);
        
        // 1. Gán thống kê tổng quát
        this.stats = { 
          books: books.length, 
          readers: readers.length, 
          borrows: borrows.length, 
          employees: employees.length 
        };

        // 2. TẠO NHẬT KÝ TỔNG HỢP
        const logs = [];
        
        // Lấy lịch sử mượn và trả
        borrows.forEach(b => {
          // Log lúc mượn
          logs.push({
            timestamp: b.NgayMuon,
            action: "Mượn sách",
            details: `Sách mã: ${b.MaSach}`,
            target: `Độc giả: ${b.MaDocGia}`,
            category: "MUON",
            typeLabel: "Hoàn tất"
          });
          // Log lúc trả (nếu đã có ngày trả)
          if(b.NgayTra) {
            const isLost = b.GhiChu && (b.GhiChu.toLowerCase().includes("mất") || b.GhiChu.toLowerCase().includes("hỏng"));
            logs.push({
              timestamp: b.NgayTra,
              action: "Trả sách",
              details: b.GhiChu || "Đã trả lại kho",
              target: `Độc giả: ${b.MaDocGia}`,
              category: isLost ? "MAT_HONG" : "TRA",
              typeLabel: isLost ? "Sự cố" : "Đã trả"
            });
          }
        });

        // Lấy thêm log khi có Sách mới hoặc Độc giả mới (lấy 5 cái mới nhất)
        books.slice(-5).forEach(s => {
          logs.push({
            timestamp: new Date().toISOString(), // Thực tế nên lấy NgayNhap từ DB
            action: "Nhập sách mới",
            details: s.TenSach,
            target: "Kho sách",
            category: "THEM_MOI",
            typeLabel: "Hệ thống"
          });
        });

        // Sắp xếp nhật ký: Cái gì mới làm thì hiện lên đầu
        this.allActivities = logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

        // 3. Logic tính toán Sách Hot / Bạn đọc chăm chỉ
        if (borrows.length > 0) {
            const bookCounts = {};
            const readerCounts = {};
            borrows.forEach(b => {
                bookCounts[b.MaSach] = (bookCounts[b.MaSach] || 0) + 1;
                readerCounts[b.MaDocGia] = (readerCounts[b.MaDocGia] || 0) + 1;
            });
            const sortedBookIds = Object.entries(bookCounts).sort((a, b) => b[1] - a[1]);
            const sortedReaderIds = Object.entries(readerCounts).sort((a, b) => b[1] - a[1]);

            const topBookData = books.find(s => s.MaSach === sortedBookIds[0][0]);
            if (topBookData) this.topBook = { ...topBookData, count: sortedBookIds[0][1] };

            const leastBookData = books.find(s => s.MaSach === sortedBookIds[sortedBookIds.length - 1][0]);
            if (leastBookData) this.leastBook = { ...leastBookData, count: sortedBookIds[sortedBookIds.length - 1][1] };

            const topReaderData = readers.find(r => r.MaDocGia === sortedReaderIds[0][0]);
            if (topReaderData) this.topReader = { ...topReaderData, count: sortedReaderIds[0][1] };
        }

      } catch (e) { console.log("Lỗi fetch dữ liệu:", e); }
    },

    // Các hàm phụ trợ để hiển thị icon và màu sắc cho đẹp
    getIcon(type) {
      const map = { MUON: 'fa-upload', TRA: 'fa-download', MAT_HONG: 'fa-exclamation-triangle', THEM_MOI: 'fa-plus' };
      return 'fa ' + (map[type] || 'fa-info-circle');
    },
    getIconClass(type) {
      const map = { MUON: 'icon-muon', TRA: 'icon-tra', MAT_HONG: 'icon-mat', THEM_MOI: 'icon-them' };
      return map[type];
    },
    getStatusColor(type) {
      const map = { MUON: 'bg-primary', TRA: 'bg-success', MAT_HONG: 'bg-danger', THEM_MOI: 'bg-warning' };
      return map[type];
    }
  },
  mounted() { 
    this.fetchStats(); 
  }
};
</script>

<style scoped>

.admin-layout { background-color: #f8f7f2; min-height: 100vh; color: #2d3436; }
.sidebar { width: 250px; background-color: #283618; color: #fefae0; height: 100vh; position: sticky; top: 0; }

.divider { width: 30px; height: 3px; background-color: #bc6c25; margin-top: 10px; }
.nav-link { color: rgba(254, 250, 224, 0.5) !important; padding: 15px 0; font-size: 0.9rem; transition: 0.3s; }
.nav-link i { width: 25px; }
.nav-link:hover, .nav-link.active { color: #fefae0 !important; font-weight: bold; }

.stat-box { padding: 30px; border-radius: 24px; position: relative; overflow: hidden; }
.box-clay { background-color: #bc6c25; }
.box-moss { background-color: #606c38; }
.box-dark { background-color: #fff; }

.icon-bg { position: absolute; right: -10px; bottom: -10px; font-size: 5rem; opacity: 0.15; transform: rotate(-15deg); }

/* STYLE CHO PHẦN TOP VINH DANH */
.rounded-xl { border-radius: 20px !important; }
.ranking-card { transition: 0.3s; }
.ranking-card:hover { transform: translateY(-5px); }

.avatar-circle {
    width: 50px; height: 50px; 
    background-color: #e9f5db; 
    color: #606c38; 
    border-radius: 50%; 
    display: flex; align-items: center; justify-content: center;
    font-weight: bold; font-size: 1.2rem;
}

.activity-item { padding: 18px 25px; border-bottom: 1px solid #f8f9fa; transition: 0.2s; }
.activity-item:hover { background-color: #fcfcf9; }
.dot { width: 10px; height: 10px; background: #bc6c25; border-radius: 50%; }
.text-moss { color: #606c38; }
.date-tag { background: #fff; padding: 5px 15px; border-radius: 50px; border: 1px solid #e9e9e2; }
.filter-group input, .filter-group select {
    font-size: 0.85rem;
    color: #606c38;
}

.icon-circle {
    width: 40px; height: 40px;
    border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    font-size: 1rem;
}

/* Màu sắc theo tone Mầm Xanh */
.icon-muon { background-color: #e9f5db; color: #606c38; }
.icon-tra { background-color: #fefae0; color: #bc6c25; }
.icon-mat { background-color: #ffe5d9; color: #d62828; }
.icon-them { background-color: #d8e2dc; color: #2f3e46; }

.status-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    display: inline-block;
    margin-right: 5px;
}

.table th { 
    font-weight: bold; 
    color: #606c38; 
    text-transform: uppercase;
    font-size: 0.8rem;
    letter-spacing: 1px;
}
.target-tag {
    background-color: #f0f2ea; 
    color: #283618;            
    padding: 6px 12px;
    border-radius: 8px;
    font-size: 0.85rem;
    font-weight: 600;          
    display: inline-block;
    border: 1px solid #e2e8ce; 
}


.table td {
    color: #2d3436; 
}
.rounded-xl { border-radius: 20px !important; }
</style>