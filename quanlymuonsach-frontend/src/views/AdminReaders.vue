<template>
  <div class="admin-layout d-flex">
    <!-- SIDEBAR MÀU XANH RÊU CHUẨN MẦM XANH -->
    <div class="sidebar p-4 d-flex flex-column text-white">
      <div class="logo-area mb-5">
        <h3 class="m-0 font-weight-bold">Mầm xanh.</h3>
        <small class="opacity-50 text-uppercase letter-spacing-1">Hệ thống quản trị</small>
      </div>
      
      <nav class="nav flex-column flex-grow-1">
        <router-link to="/admin" class="nav-link"><i class="fa fa-th-large mr-2"></i> Tổng quan</router-link>
        <router-link to="/admin/sach" class="nav-link"><i class="fa fa-book mr-2"></i> Kho sách</router-link>
        <router-link to="/admin/docgia" class="nav-link active"><i class="fa fa-users mr-2"></i> Độc giả</router-link>
        <router-link to="/admin/muon" class="nav-link"><i class="fa fa-retweet mr-2"></i> Mượn & trả</router-link>
        <router-link to="/admin/nxb" class="nav-link"><i class="fa fa-building mr-2"></i> Nhà xuất bản</router-link>
        <router-link to="/admin/nhanvien" class="nav-link"><i class="fa fa-user-secret mr-2"></i> Nhân viên</router-link>
      </nav>

      <div class="sidebar-footer">
          <router-link to="/" class="logout-link small opacity-75"><i class="fa fa-sign-out mr-2"></i> Rời hệ thống</router-link>
      </div>
    </div>
    
    <!-- NỘI DUNG CHÍNH -->
    <div class="main-content flex-grow-1 p-5">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 class="font-weight-bold m-0 text-moss">Quản lý độc giả</h3>
            <p class="text-muted small">Danh sách độc giả đăng ký mượn sách tại Mầm xanh.</p>
        </div>
        <button class="btn btn-moss shadow-sm px-4 font-weight-bold" data-toggle="modal" data-target="#addReaderModal" @click="openAddModal">
            + Thêm độc giả
        </button>
      </div>

      <div class="table-container shadow-sm bg-white rounded-xl overflow-hidden">
        <table class="table table-hover mb-0 border-0">
          <thead class="bg-light">
            <tr class="text-uppercase small font-weight-bold text-muted">
              <th class="border-0 px-4 py-3">Mã độc giả</th>
              <th class="border-0 py-3">Họ tên</th>
              <th class="border-0 py-3">Giới tính</th>
              <th class="border-0 py-3">Điện thoại</th>
              <th class="border-0 py-3">Địa chỉ</th>
              <th class="border-0 py-3 text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="reader in readers" :key="reader._id">
              <td class="align-middle px-4">{{ reader.MaDocGia }}</td>
              <td class="align-middle font-weight-bold text-dark">{{ reader.HoLot }} {{ reader.Ten }}</td>
              <td class="align-middle">
                  <span class="badge badge-light px-3 py-2 text-dark">{{ reader.Phai }}</span>
              </td>
              <td class="align-middle text-muted">{{ reader.DienThoai }}</td>
              <td class="align-middle small">{{ reader.DiaChi || '---' }}</td>
              <td class="align-middle text-center">
                <button @click="openEditModal(reader)" class="btn btn-action text-primary mr-2" data-toggle="modal" data-target="#addReaderModal">
                    <i class="fa fa-pencil-square-o"></i>
                </button>
                <button @click="deleteReader(reader)" class="btn btn-action text-danger">
                    <i class="fa fa-trash-o"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- MODAL THÊM/SỬA ĐỘC GIẢ -->
    <div class="modal fade" id="addReaderModal" data-backdrop="false" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow-lg" style="border-radius: 25px;">
          <div class="modal-header border-0 p-4 pb-0">
            <h5 class="modal-title font-weight-bold text-moss">{{ isEditMode ? 'Cập nhật độc giả' : 'Đăng ký độc giả mới' }}</h5>
            <button type="button" class="close" data-dismiss="modal"><span>&times;</span></button>
          </div>
          <div class="modal-body p-4">
            <form @submit.prevent="saveReader">
              <div class="form-group mb-3">
                <label class="small font-weight-bold text-muted">MÃ ĐỘC GIẢ</label>
                <input v-model="newReader.MaDocGia" type="text" class="form-control custom-input" required>
              </div>
              <div class="row">
                <div class="col-md-6 form-group">
                  <label class="small font-weight-bold text-muted">HỌ LÓT</label>
                  <input v-model="newReader.HoLot" type="text" class="form-control custom-input" required>
                </div>
                <div class="col-md-6 form-group">
                  <label class="small font-weight-bold text-muted">TÊN</label>
                  <input v-model="newReader.Ten" type="text" class="form-control custom-input" required>
                </div>
              </div>
              <div class="form-group mb-3">
                <label class="small font-weight-bold text-muted">GIỚI TÍNH</label>
                <select v-model="newReader.Phai" class="form-control custom-input" required>
                  <option value="Nam">Nam</option>
                  <option value="Nữ">Nữ</option>
                </select>
              </div>
              <div class="form-group mb-3">
                <label class="small font-weight-bold text-muted">SỐ ĐIỆN THOẠI</label>
                <input v-model="newReader.DienThoai" type="text" class="form-control custom-input" required>
              </div>
              <div class="form-group mb-4">
                <label class="small font-weight-bold text-muted">ĐỊA CHỈ</label>
                <input v-model="newReader.DiaChi" type="text" class="form-control custom-input">
              </div>
              <button type="submit" class="btn btn-moss btn-block py-3 font-weight-bold shadow-sm rounded-pill">
                {{ isEditMode ? 'LƯU THAY ĐỔI' : 'XÁC NHẬN ĐĂNG KÝ' }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import DocGiaService from "../services/docgia.service";
import MuonSachService from "../services/muonsach.service";
import Swal from "sweetalert2";

export default {
  data() {
    return {
      readers: [],
      isEditMode: false,
      currentReaderId: null,
      newReader: { MaDocGia: "", HoLot: "", Ten: "", Phai: "Nam", DienThoai: "", DiaChi: "", NgaySinh: "2000-01-01" }
    };
  },
  methods: {
    async retrieveReaders() {
      try { this.readers = await DocGiaService.getAll(); } catch (e) { console.log(e); }
    },
    openAddModal() {
      this.isEditMode = false;
      this.newReader = { MaDocGia: "", HoLot: "", Ten: "", Phai: "Nam", DienThoai: "", DiaChi: "", NgaySinh: "2000-01-01" };
    },
    openEditModal(reader) {
      this.isEditMode = true;
      this.currentReaderId = reader._id;
      this.newReader = { ...reader };
    },
    async saveReader() {
      try {
        if (this.isEditMode) {
          await DocGiaService.update(this.currentReaderId, this.newReader);
          // THÔNG BÁO CẬP NHẬT THÀNH CÔNG
          Swal.fire({
            icon: 'success',
            title: 'Cập nhật xong!',
            text: 'Thông tin bạn đọc đã được thay đổi nhe bà 🌿',
            confirmButtonColor: '#283618'
          });
        } else {
          await DocGiaService.create(this.newReader);
          // THÔNG BÁO THÊM MỚI THÀNH CÔNG
          Swal.fire({
            icon: 'success',
            title: 'Đăng ký thành công!',
            text: 'Chào mừng bạn đọc mới gia nhập Mầm xanh nhe 🥳',
            confirmButtonColor: '#283618'
          });
        }
        window.$('#addReaderModal').modal('hide');
        this.retrieveReaders();
      } catch (e) { 
        Swal.fire({
          icon: 'error',
          title: 'Lỗi rồi bà ơi!',
          text: 'Không lưu được dữ liệu rồi, bà kiểm tra lại nhe!',
          confirmButtonColor: '#bc6c25'
        });
      }
    },

    async deleteReader(reader) {
      try {
        const borrowingRecords = await MuonSachService.getAll();
        const readerBorrowings = borrowingRecords.filter(
          record => record.MaDocGia === reader.MaDocGia
        );
        const hasUnreturnedBook = readerBorrowings.some(record => !record.NgayTra);

        if (hasUnreturnedBook) {
          return Swal.fire({
            icon: 'error',
            title: 'Không xóa được!',
            text: 'Độc giả này đang mượn sách chưa trả. Phải trả hết sách mới xóa được nhe!',
            confirmButtonColor: '#283618'
          });
        }

        const result = await Swal.fire({
          title: 'Bạn có chắc muốn xóa độc giả này không?',
          text: 'Xóa rồi là mất hết nhật ký mượn sách của người ta luôn đó nhe!',
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#d33',
          cancelButtonColor: '#283618',
          confirmButtonText: 'Đúng, xóa luôn!',
          cancelButtonText: 'Thôi, tui bấm nhầm'
        });

        if (result.isConfirmed) {
          await DocGiaService.delete(reader._id);
          await this.retrieveReaders();

          Swal.fire({
            icon: 'success',
            title: 'Đã xóa!',
            text: 'Độc giả đã rời khỏi hệ thống Mầm xanh nhe bà.',
            confirmButtonColor: '#283618'
          });
        }
      } catch (e) {
        console.error(e);
        Swal.fire('Lỗi!', 'Có lỗi xảy ra khi kiểm tra hoặc xóa độc giả bà ơi.', 'error');
      }
    }
},
  mounted() { this.retrieveReaders(); }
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
.btn-moss { background-color: #606c38; color: #fff; border-radius: 12px; }
.btn-moss:hover { background-color: #4a5d23; color: #fff; }

.table-container { border-radius: 20px; background: #fff; }
.rounded-xl { border-radius: 20px !important; }

.custom-input { border-radius: 12px; background-color: #f1f3f5; border: none; padding: 12px 15px; }
.custom-input:focus { background-color: #e9ecef; box-shadow: none; }

.btn-action { background: none; border: none; font-size: 1.2rem; transition: 0.2s; }
.btn-action:hover { transform: scale(1.2); }
.letter-spacing-1 { letter-spacing: 2px; }
</style>