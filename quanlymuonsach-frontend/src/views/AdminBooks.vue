<template>
  <div class="admin-layout d-flex">
    <!-- SIDEBAR MẦM XANH -->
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
    
    <!-- NỘI DUNG KHO SÁCH -->
    <div class="main-content flex-grow-1 p-5">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 class="font-weight-bold m-0 text-moss">Quản lý Kho sách</h3>
            <p class="text-muted small">Bạn có thể tìm kiếm, thêm mới hoặc điều chỉnh thông tin sách tại đây.</p>
        </div>
        <button class="btn btn-moss shadow-sm px-4 font-weight-bold" data-toggle="modal" data-target="#bookModal" @click="openAddModal">
          + Thêm sách mới
        </button>
      </div>

      <!-- THANH TÌM KIẾM -->
      <div class="search-section mb-4">
          <div class="input-group shadow-sm rounded-xl overflow-hidden">
              <div class="input-group-prepend">
                  <span class="input-group-text border-0 bg-white px-4 text-muted">
                      <i class="fa fa-search"></i>
                  </span>
              </div>
              <input v-model="searchText" type="text" class="form-control border-0 py-4" 
                     placeholder="Tìm kiếm theo mã sách, tên sách hoặc tác giả...">
          </div>
      </div>

      <div class="table-container shadow-sm bg-white rounded-xl overflow-hidden">
        <table class="table table-hover mb-0 border-0">
          <thead class="bg-light">
            <tr class="text-uppercase small font-weight-bold text-muted">
              <th class="border-0 px-4 py-3">Ảnh</th>
              <th class="border-0 py-3">Mã sách</th>
              <th class="border-0 py-3">Tên sách</th>
              <th class="border-0 py-3">Tác giả</th>
              <th class="border-0 py-3">Số quyển</th>
              <th class="border-0 py-3">Đơn giá</th>
              <th class="border-0 py-3 text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody>
           
            <tr v-for="book in filteredBooks" :key="book._id">
              <td class="align-middle px-4">
                  <img :src="book.HinhAnh || 'https://via.placeholder.com/40x60?text=No+Img'" 
                       style="width: 40px; height: 55px; object-fit: cover; border-radius: 5px;">
              </td>
              <td class="align-middle">{{ book.MaSach }}</td>
              <td class="align-middle font-weight-bold text-dark">{{ book.TenSach }}</td>
              <td class="align-middle text-muted">{{ book.NguonGocTacGia || '---' }}</td>
              <td class="align-middle" min="0">
                  <span class="badge-mam-xanh">{{ book.SoQuyen }} bản</span>
              </td>
              <td class="align-middle font-weight-bold text-moss">{{ book.DonGia?.toLocaleString() }}đ</td> 
              <td class="align-middle text-center">
                <button @click="openEditModal(book)" class="btn btn-action text-primary mr-2" data-toggle="modal" data-target="#bookModal">
                    <i class="fa fa-pencil-square-o"></i>
                </button>
                <button @click="deleteBook(book._id)" class="btn btn-action text-danger">
                    <i class="fa fa-trash-o"></i>
                </button>
              </td>
            </tr>
            <!-- Dòng thông báo khi không tìm thấy kết quả -->
            <tr v-if="filteredBooks.length === 0">
                <td colspan="7" class="text-center py-5 text-muted">Không tìm thấy cuốn sách nào phù hợp! 🌿</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- MODAL THÊM/SỬA SÁCH -->
    <div class="modal fade" id="bookModal" data-backdrop="static" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content border-0 shadow-lg" style="border-radius: 25px;">
          <div class="modal-header border-0 p-4 pb-0">
            <h5 class="modal-title font-weight-bold text-moss">
                {{ isEditMode ? 'Cập nhật thông tin sách' : 'Thêm sách vào kho' }}
            </h5>
            <button type="button" class="close" data-dismiss="modal"><span>&times;</span></button>
          </div>
          <div class="modal-body p-4">
            <form @submit.prevent="saveBook">
              <div class="row">
                <div class="col-md-8">
                    <div class="row">
                        <div class="col-md-6 form-group">
                        <label class="small font-weight-bold text-muted">MÃ SÁCH</label>
                        <input v-model="newBook.MaSach" type="text" class="form-control custom-input" required>
                        </div>
                        <div class="col-md-6 form-group">
                        <label class="small font-weight-bold text-muted">SỐ QUYỂN</label>
                        <input v-model.number="newBook.SoQuyen" type="number" class="form-control custom-input" min="0" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="small font-weight-bold text-muted">TÊN SÁCH</label>
                        <input v-model="newBook.TenSach" type="text" class="form-control custom-input" required>
                    </div>
                    <div class="form-group">
                        <label class="small font-weight-bold text-muted">TÁC GIẢ / NGUỒN GỐC</label>
                        <input v-model="newBook.NguonGocTacGia" type="text" class="form-control custom-input">
                    </div>
                    <div class="form-group">
                        <label class="small font-weight-bold text-muted text-uppercase">Link hình ảnh bìa sách</label>
                        <input v-model="newBook.HinhAnh" type="text" class="form-control custom-input" placeholder="Dán link ảnh vào đây nhe...">
                    </div>
                
<div class="form-group">
  <label class="small font-weight-bold text-muted text-uppercase">Tóm tắt nội dung sách</label>
  <textarea v-model="newBook.MoTa" class="form-control custom-input" rows="4" placeholder="Viết vài dòng giới thiệu về cuốn sách này nhe..."></textarea>
</div>
                    <div class="row">
                        <div class="col-md-6 form-group">
                        <label class="small font-weight-bold text-muted">ĐƠN GIÁ (VND)</label>
                        <input v-model="newBook.DonGia" type="number" class="form-control custom-input">
                        </div>
                        <div class="col-md-6 form-group">
                        <label class="small font-weight-bold text-muted">NĂM XUẤT BẢN</label>
                        <input v-model="newBook.NamXuatBan" type="number" class="form-control custom-input">
                        </div>
                    </div>
                </div>
                <div class="col-md-4 text-center border-left">
                    <label class="small font-weight-bold text-muted d-block">XEM TRƯỚC BÌA</label>
                    <div class="preview-img-box mt-2">
                        <img v-if="newBook.HinhAnh" :src="newBook.HinhAnh" class="img-fluid rounded shadow-sm">
                        <div v-else class="no-preview d-flex align-items-center justify-content-center rounded">
                            <i class="fa fa-image fa-3x opacity-25"></i>
                        </div>
                    </div>
                </div>
              </div>
              <button type="submit" class="btn btn-moss btn-block py-3 mt-4 font-weight-bold shadow-sm rounded-pill">
                {{ isEditMode ? 'LƯU THAY ĐỔI' : 'XÁC NHẬN THÊM' }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import SachService from "../services/sach.service";
import Swal from "sweetalert2";

export default {
  data() {
    return {
      books: [], 
      searchText: "", // BIẾN LƯU TỪ KHÓA TÌM KIẾM
      isEditMode: false, 
      currentId: null,
      newBook: { 
          MaSach: "", TenSach: "", DonGia: 0, SoQuyen: 1, 
          NamXuatBan: 2024, NguonGocTacGia: "", MaNXB: "NXB01", HinhAnh: "",MoTa: "" 
      }
    };
  },
  computed: {
    // LOGIC TÌM KIẾM THÔNG MINH
    filteredBooks() {
        if (!this.searchText) return this.books;
        const search = this.searchText.toLowerCase();
        return this.books.filter(book => 
            book.TenSach?.toLowerCase().includes(search) || 
            book.MaSach?.toLowerCase().includes(search) ||
            book.NguonGocTacGia?.toLowerCase().includes(search)
        );
    }
  },
  methods: {
    async retrieveBooks() {
      try { 
          this.books = await SachService.getAll(); 
      } catch (e) { console.log(e); }
    },
    
    openAddModal() {
      this.isEditMode = false;
      this.newBook = { 
          MaSach: "", TenSach: "", DonGia: 0, SoQuyen: 1, 
          NamXuatBan: 2024, NguonGocTacGia: "", MaNXB: "NXB01", HinhAnh: "" 
      };
    },

    openEditModal(book) {
      this.isEditMode = true;
      this.currentId = book._id;
      this.newBook = { ...book };
    },

    async saveBook() {
      try {
        if (this.newBook.SoQuyen < 0) {
      return Swal.fire({
          icon: 'error',
          title: 'Số lượng không hợp lệ!',
          text: 'Số quyển sách không được nhỏ hơn 0 nhe bà ơi! 🌿',
          confirmButtonColor: '#bc6c25'
      });
  }
        if (this.isEditMode) { 
            await SachService.update(this.currentId, this.newBook); 
            Swal.fire({ icon: 'success', title: 'Tuyệt vời!', text: 'Bạn đã cập nhật thông tin sách thành công nhe 🌿', confirmButtonColor: '#283618' });
        } else { 
            await SachService.create(this.newBook); 
            Swal.fire({ icon: 'success', title: 'Thành công!', text: 'Sách mới đã được thêm vào kho Mầm xanh nhé 🥳', confirmButtonColor: '#283618' });
        }
        window.$('#bookModal').modal('hide');
        this.retrieveBooks();
      } catch (e) { 
          Swal.fire({ icon: 'error', title: 'Lỗi rồi bạn ơi!', text: 'Không lưu được dữ liệu, bạn check lại nhe!', confirmButtonColor: '#bc6c25' });
      }
    },

   async deleteBook(id) {
    const result = await Swal.fire({
        title: 'Bạn có chắc muốn xóa cuốn sách này không?',
        text: "Cẩn thận nhe, xóa là mất luôn đó!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#283618',
        confirmButtonText: 'Đúng, xóa luôn!',
        cancelButtonText: 'Thôi tui nhấn nhầm'
    });

    if (result.isConfirmed) {
        try {
            await SachService.delete(id);
            this.retrieveBooks();
            Swal.fire({ icon: 'success', title: 'Đã xóa!', text: 'Cuốn sách đã rời khỏi kho Mầm xanh nhe bà.', confirmButtonColor: '#283618' });
        } catch (e) {
            const errorMsg = e.response?.data?.message || "Không xóa được bà ơi!";
            Swal.fire({ icon: 'error', title: 'Không được xóa!', text: errorMsg, confirmButtonColor: '#bc6c25' });
        }
    }
   }
  },
  mounted() { this.retrieveBooks(); }
};
</script>

<style scoped>

.admin-layout { min-height: 100vh; background-color: #f8f7f2; }
.sidebar { width: 280px; background-color: #283618; height: 100vh; position: fixed; z-index: 1000; }
.main-content { margin-left: 280px; width: calc(100% - 280px); }

.nav-link { color: rgba(255,255,255,0.5) !important; padding: 15px 20px; border-radius: 15px; margin-bottom: 5px; transition: 0.3s; }
.nav-link:hover, .nav-link.active { background-color: rgba(255,255,255,0.1); color: #fff !important; font-weight: bold; }
.logout-link { text-decoration: none; color: #dda15e !important; }

.text-moss { color: #606c38; }
.btn-moss { background-color: #606c38; color: #fff; border-radius: 12px; transition: 0.3s; }
.btn-moss:hover { background-color: #283618; color: #fff; transform: translateY(-2px); }

.table-container { border-radius: 20px; background: #fff; }
.rounded-xl { border-radius: 20px !important; }
.badge-mam-xanh { background-color: #e9f5db; color: #283618; padding: 8px 16px; border-radius: 50px; font-weight: bold; font-size: 0.8rem; }

.custom-input { border-radius: 12px; background-color: #f1f3f5; border: 1px solid transparent; padding: 12px 15px; transition: 0.3s; }
.custom-input:focus { background-color: #fff; border-color: #606c38; box-shadow: none; }

.preview-img-box { width: 100%; min-height: 200px; background: #f8f9fa; border: 2px dashed #ddd; border-radius: 15px; overflow: hidden; display: flex; align-items: center; justify-content: center; }
.preview-img-box img { max-height: 280px; width: auto; }

.btn-action { background: none; border: none; font-size: 1.2rem; transition: 0.2s; }
.btn-action:hover { transform: scale(1.2); }


.search-section .form-control:focus { box-shadow: none; }
.search-section .input-group-text { color: #606c38; font-size: 1.1rem; }
</style>