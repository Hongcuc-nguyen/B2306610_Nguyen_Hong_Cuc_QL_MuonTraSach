<template>
  <div class="home-wrapper pb-5">
    <!-- HỌA TIẾT LÁ CÂY TRANG TRÍ NỀN -->
    <div class="bg-pattern leaf-1"></div>
    <div class="bg-pattern leaf-2"></div>

    <div class="container position-relative z-index-1">
      <!-- PHẦN HERO VÀ TÌM KIẾM -->
      <section class="hero-section py-5 mt-4">
        <div class="row align-items-center">
          <!-- CỘT TRÁI -->
          <div class="col-lg-7 text-center text-lg-left">
            <h1 class="display-3 font-weight-bold mb-3 text-moss">Mầm xanh.</h1>
            <h2 class="h1 font-weight-light mb-4">
              Mở trang sách,<br />
              <span class="text-clay font-weight-bold">chạm thế giới.</span>
            </h2>
            <p class="text-muted mb-5 lead pr-lg-5">
              Một góc nhỏ tĩnh lặng giữa lòng thành phố, nơi những ý tưởng nảy mầm qua từng trang giấy.
            </p>

            <div class="search-bar-wrapper">
              <div class="input-group shadow-lg rounded-pill overflow-hidden bg-white p-2 border">
                <div class="input-group-prepend">
                  <span class="input-group-text bg-white border-0 pl-4">
                    <i class="fa fa-search text-muted"></i>
                  </span>
                </div>
                <input
                  v-model="searchText"
                  type="text"
                  class="form-control border-0 px-2"
                  placeholder="Tìm tên sách, tác giả..."
                />
              </div>
              <small class="text-muted d-block mt-3 ml-3">
                Đang tìm thấy <b>{{ filteredBooks.length }}</b> cuốn sách phù hợp
              </small>
            </div>
          </div>

           <!-- CỘT PHẢI: HÌNH VẼ MINH HỌA -->
          <div class="col-lg-5 d-none d-lg-block">
        <div class="hero-image-container">
         
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="floating-svg">
            <path fill="#E9F5DB" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.6,90,-16.3,88.5,-0.9C87,14.6,81.4,29.1,73,41.4C64.6,53.7,53.4,63.7,40.6,71.5C27.8,79.3,13.9,84.8,-0.7,86C-15.3,87.2,-30.5,84.1,-43.8,76.5C-57.1,68.9,-68.5,56.8,-76.1,43C-83.7,29.1,-87.4,14.6,-88.2,-0.5C-89,-15.5,-86.8,-31.1,-79.3,-44.9C-71.8,-58.7,-59,-70.7,-44.6,-77.7C-30.2,-84.7,-15.1,-86.7,-0.1,-86.5C14.9,-86.3,29.8,-83.7,44.7,-76.4Z" transform="translate(100 100)" />
            <text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-family="serif" font-size="20" fill="#283618" font-style="italic">Reading...</text>
            <circle cx="150" cy="40" r="10" fill="#BC6C25" opacity="0.6"/>
            <circle cx="40" cy="160" r="15" fill="#606C38" opacity="0.3"/>
          </svg>
         
          <img src="https://cdni.iconscout.com/illustration/premium/thumb/man-reading-book-under-tree-10515152-8500216.png" 
               class="img-fluid position-absolute main-hero-img" 
               style="top: 0; left: 0; z-index: 5;"
               onerror="this.style.display='none'">
        </div>
      </div>
        </div>
      </section>

      <!-- BỘ LỌC CHI TIẾT -->
      <section class="filter-section mb-5 p-4 bg-white shadow-sm rounded-xl border">
        <div class="row align-items-center">
          <div class="col-md-4 mb-3 mb-md-0">
            <label class="small font-weight-bold text-muted text-uppercase">Tác giả / Thể loại</label>
            <select v-model="selectedGenre" class="form-control custom-select-pill shadow-none">
              <option value="">Tất cả</option>
              <option v-for="(genre, idx) in genres" :key="idx" :value="genre">{{ genre }}</option>
            </select>
          </div>

          <div class="col-md-4 mb-3 mb-md-0">
            <label class="small font-weight-bold text-muted text-uppercase">Sắp xếp theo</label>
            <select v-model="sortBy" class="form-control custom-select-pill shadow-none">
              <option value="newest">Mới nhất</option>
              <option value="name">Tên sách (A-Z)</option>
              <option value="priceUp">Giá mượn (Tăng dần)</option>
              <option value="qtyDown">Số lượng nhiều nhất</option>
            </select>
          </div>

          <div class="col-md-4 text-md-right mt-md-4">
            <button @click="resetFilters" class="btn btn-link text-muted small text-decoration-none">
              <i class="fa fa-refresh mr-1"></i> Làm mới bộ lọc
            </button>
          </div>
        </div>
      </section>

      <!-- DANH SÁCH SÁCH -->
      <section class="pb-5">
        <div class="row" v-if="filteredBooks.length > 0">
          <div
            v-for="book in filteredBooks"
            :key="book._id"
            class="col-12 col-sm-6 col-md-4 col-lg-3 mb-5"
          >
            <!-- CARD SÁCH -->
            <div 
              class="mam-xanh-card h-100 position-relative" 
              :class="{'out-of-stock-card': book.SoQuyen <= 0}"
              @click="book.SoQuyen > 0 ? viewDetail(book) : null"
            >
              <!-- NHÃN TẠM HẾT -->
              <span v-if="book.SoQuyen <= 0" class="badge-het-hang shadow-sm">TẠM HẾT</span>

              <!-- Bìa sách -->
              <div class="card-thumb">
                <div class="thumb-inner shadow-inner">
                  <img v-if="book.HinhAnh" :src="book.HinhAnh" class="book-img-fit" alt="cover">
                  <div v-else class="no-img-fallback d-flex align-items-center justify-content-center p-3 text-center">
                    <i class="fa fa-book opacity-25 fa-3x position-absolute"></i>
                    <span class="font-weight-bold text-white position-relative text-truncate px-2">{{ book.TenSach }}</span>
                  </div>
                </div>
              </div>

              <!-- Nội dung chữ -->
              <div class="card-body-box p-4">
                <div class="d-flex justify-content-between mb-1">
                  <span class="tag-mini">{{ book.MaSach }}</span>
                  <span class="tag-mini">{{ book.NamXuatBan }}</span>
                </div>
                <h6 class="book-name-title text-truncate">{{ book.TenSach }}</h6>
                <p class="book-author-text text-truncate">{{ book.NguonGocTacGia || "Ẩn danh" }}</p>

                <!-- Trạng thái và Giá -->
                <div class="d-flex justify-content-between align-items-center mt-3 pt-3 border-top">
                  <span class="status-label" :class="book.SoQuyen > 0 ? 'text-success' : 'text-danger'">
                    ● {{ book.SoQuyen > 0 ? "Còn " + book.SoQuyen : "Hết sách" }}
                  </span>
                  <span class="price-badge">{{ book.DonGia?.toLocaleString() }}đ</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Khi không tìm thấy sách -->
        <div v-else class="text-center py-5">
          <i class="fa fa-search fa-3x opacity-25 mb-3 text-moss"></i>
          <h5 class="text-muted">Huhu, không tìm thấy cuốn nào phù hợp hết bạn ơi!</h5>
          <button @click="resetFilters" class="btn btn-moss rounded-pill mt-3 px-4">
            Xem tất cả sách
          </button>
        </div>
      </section>
    </div>

    <!-- MODAL CHI TIẾT SÁCH -->
<div class="modal fade" id="bookDetailModal" tabindex="-1" role="dialog" aria-hidden="true" data-backdrop="false">
  <div class="modal-dialog modal-dialog-centered" role="document">
    <div class="modal-content border-0 shadow-lg" style="border-radius: 35px; overflow: hidden;">
      <div class="modal-body p-0"> 
        
        <!-- NÚT ĐÓNG GÓC TRÊN -->
        <button type="button" class="close position-absolute" data-dismiss="modal" style="top: 20px; right: 25px; z-index: 10;">
            <span aria-hidden="true">&times;</span>
        </button>

        <!-- 1. PHẦN HÌNH ẢNH LÀM NỀN TRÊN CÙNG -->
        <div class="modal-header-bg text-center py-5">
            <div class="modal-cover-wrapper shadow-lg mx-auto mb-4">
                <img v-if="selectedBook?.HinhAnh" :src="selectedBook.HinhAnh" class="img-fluid" style="height: 100%; width: 100%; object-fit: cover;">
                <div v-else class="h-100 d-flex align-items-center justify-content-center bg-moss text-white">
                    <i class="fa fa-book fa-4x"></i>
                </div>
            </div>
            <h3 class="font-weight-bold text-dark px-4">{{ selectedBook?.TenSach }}</h3>
            <span class="badge-id-book mt-2">{{ selectedBook?.MaSach }}</span>
        </div>

        <div class="px-5 pb-5">
            <!-- 2. PHẦN MÔ TẢ NỘI DUNG -->
            <div class="description-section mb-4">
                <h6 class="font-weight-bold text-moss small text-uppercase letter-spacing-2 mb-3">Tóm tắt câu chuyện</h6>
                <div class="description-text">
                    <p class="text-muted text-justify m-0">
                        {{ selectedBook?.MoTa || 'Cuốn sách này hiện chưa có nội dung tóm tắt. Mời bạn ghé thư viện Mầm xanh để khám phá trực tiếp câu chuyện đầy thú vị ẩn sau từng trang giấy nhe! 🌿' }}
                    </p>
                </div>
            </div>

            <!-- 3. PHẦN THÔNG SỐ -->
            <div class="detail-info-box p-4 rounded-xl bg-light border-0">
              <div class="d-flex justify-content-between mb-3 border-bottom pb-2">
                <span class="text-muted small uppercase">Tác giả</span>
                <span class="font-weight-bold text-dark">{{ selectedBook?.NguonGocTacGia || "---" }}</span>
              </div>
              <div class="d-flex justify-content-between mb-3 border-bottom pb-2">
                <span class="text-muted small uppercase">Năm xuất bản</span>
                <span class="font-weight-bold text-dark">{{ selectedBook?.NamXuatBan }}</span>
              </div>
              <div class="d-flex justify-content-between mb-3 border-bottom pb-2">
                <span class="text-muted small uppercase">Giá sách</span>
                <span class="font-weight-bold text-moss">{{ selectedBook?.DonGia?.toLocaleString() }}đ</span>
              </div>
              <div class="d-flex justify-content-between">
                <span class="text-muted small uppercase">Tình trạng</span>
                <span class="font-weight-bold" :class="selectedBook?.SoQuyen > 0 ? 'text-success' : 'text-danger'">
                  ● {{ selectedBook?.SoQuyen > 0 ? "Sẵn sàng (Còn " + selectedBook?.SoQuyen + " bản)" : "Đã hết" }}
                </span>
              </div>
            </div>

            <!-- NÚT ĐÓNG -->
            <button class="btn btn-moss btn-block py-3 mt-4 rounded-pill font-weight-bold shadow" data-dismiss="modal">
              QUAY LẠI KỆ SÁCH
            </button>
        </div>
      </div>
    </div>
  </div>
</div>
  </div>
</template>

<script>
import SachService from "../services/sach.service";

export default {
  data() {
    return {
      books: [],
      selectedBook: null,
      searchText: "",
      selectedGenre: "",
      sortBy: "newest",
    };
  },
  computed: {
    genres() {
      const allGenres = this.books.map((b) => b.NguonGocTacGia).filter((g) => g);
      return [...new Set(allGenres)];
    },
    filteredBooks() {
      let result = [...this.books];

      if (this.searchText) {
        const search = this.searchText.toLowerCase();
        result = result.filter(
          (b) =>
            b.TenSach.toLowerCase().includes(search) ||
            b.NguonGocTacGia?.toLowerCase().includes(search)
        );
      }

      if (this.selectedGenre) {
        result = result.filter((b) => b.NguonGocTacGia === this.selectedGenre);
      }

      if (this.sortBy === "name") {
        result.sort((a, b) => a.TenSach.localeCompare(b.TenSach));
      } else if (this.sortBy === "priceUp") {
        result.sort((a, b) => a.DonGia - b.DonGia);
      } else if (this.sortBy === "qtyDown") {
        result.sort((a, b) => b.SoQuyen - a.SoQuyen);
      } else if (this.sortBy === "newest") {
        result.reverse();
      }

      return result;
    },
  },
  methods: {
    async retrieveSachs() {
      try {
        this.books = await SachService.getAll();
      } catch (e) {
        console.log(e);
      }
    },
    viewDetail(book) {
      this.selectedBook = book;
      window.$("#bookDetailModal").modal("show");
    },
    resetFilters() {
      this.searchText = "";
      this.selectedGenre = "";
      this.sortBy = "newest";
    },
  },
  mounted() {
    this.retrieveSachs();
  },
};
</script>

<style scoped>
/* Màu sắc chủ đạo */
.text-moss { color: #283618; }
.text-clay { color: #bc6c25; }
.bg-moss-light { background-color: #e9f5db; }
.btn-moss { background-color: #283618; color: white; border: none; transition: 0.3s; }
.btn-moss:hover { background-color: #606c38; color: white; transform: translateY(-2px); }
.badge-outline-moss { border: 1px solid #283618; color: #283618; border-radius: 10px; }

.home-wrapper { background-color: #fcfbf7; min-height: 100vh; position: relative; overflow-x: hidden; }

/* Thẻ sách Mầm Xanh */
.mam-xanh-card {
  background: #ffffff;
  border-radius: 28px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 10px 25px rgba(40, 54, 24, 0.06);
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  display: flex;
  flex-direction: column;
}

.mam-xanh-card:hover:not(.out-of-stock-card) {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(40, 54, 24, 0.12);
}

.card-thumb { padding: 12px; }

.shadow-inner {
    box-shadow: inset 0 0 20px rgba(0,0,0,0.1);
    height: 250px;
    border-radius: 20px;
    overflow: hidden;
}

.book-img-fit {
    width: 100%;
    height: 100%;
    object-fit: cover; 
    border-radius: 18px;
    transition: 0.5s;
}

.mam-xanh-card:hover:not(.out-of-stock-card) .book-img-fit {
    transform: scale(1.05);
}

.no-img-fallback {
    height: 100%;
    background: linear-gradient(135deg, #606c38, #283618);
    border-radius: 18px;
}

/* Các info khác */
.book-name-title { font-weight: 800; color: #283618; font-size: 1.05rem; margin-top: 5px; }
.book-author-text { font-size: 0.85rem; color: #888; font-style: italic; }
.tag-mini { font-size: 0.65rem; font-weight: 700; color: #bbb; text-transform: uppercase; }
.price-badge { background: #fdf2e9; color: #bc6c25; padding: 4px 12px; border-radius: 10px; font-weight: 800; font-size: 0.9rem; }
.status-label { font-size: 0.75rem; font-weight: 700; }

/* Filter & Inputs */
.rounded-xl { border-radius: 20px !important; }
.custom-select-pill { border-radius: 50px; border: 1px solid #eee; padding-left: 15px; height: 45px; }

/* Hero SVG Animation */
.floating-svg { width: 100%; max-width: 400px; animation: float 6s ease-in-out infinite; }
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}

/* Sách hết hàng */
.out-of-stock-card {
    filter: grayscale(0.8);
    opacity: 0.7;
    cursor: not-allowed;
}

.badge-het-hang {
    background: #d63031;
    color: white;
    padding: 5px 15px;
    border-radius: 50px;
    font-size: 0.7rem;
    position: absolute;
    top: 20px;
    right: 20px;
    z-index: 10;
    font-weight: bold;
}
/* CSS MODAL CHI TIẾT */
.modal-header-bg {
    background: linear-gradient(to bottom, #fcfbf7 0%, #ffffff 100%);
}

.modal-cover-wrapper {
    width: 180px;
    height: 260px;
    border-radius: 15px;
    overflow: hidden;
    background: #eee;
    border: 5px solid white;
}

.badge-id-book {
    background: #e9f5db;
    color: #283618;
    padding: 5px 20px;
    border-radius: 50px;
    font-size: 0.75rem;
    font-weight: 800;
    display: inline-block;
}

.description-section {
    border-top: 1px solid #f0f0f0;
    padding-top: 25px;
}

.description-text {
    border-left: 3px solid #bc6c25; 
    padding-left: 20px;
    font-style: italic;
}

.text-justify { text-align: justify; }
.uppercase { text-transform: uppercase; font-size: 0.7rem; letter-spacing: 1px; }
.letter-spacing-2 { letter-spacing: 2px; }
.rounded-xl { border-radius: 20px !important; }


.btn-moss { background-color: #283618; color: #fff; border: none; }
.btn-moss:hover { background-color: #606c38; }
</style>