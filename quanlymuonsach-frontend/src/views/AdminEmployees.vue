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
        <router-link to="/admin/nhanvien" class="nav-link active"><i class="fa fa-user-secret mr-3"></i> Nhân viên</router-link>
      </nav>

      <div class="sidebar-footer">
          <router-link to="/" class="logout-link small opacity-75"><i class="fa fa-sign-out mr-2"></i> Rời hệ thống</router-link>
      </div>
    </div>

    <!-- NỘI DUNG CHÍNH -->
    <div class="main-content flex-grow-1 p-5">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 class="font-weight-bold m-0 text-moss">Quản lý Nhân viên</h3>
            <p class="text-muted small">Quản lý đội ngũ vận hành thư viện Mầm xanh.</p>
        </div>
        <button class="btn btn-moss shadow-sm px-4 font-weight-bold" data-toggle="modal" data-target="#employeeModal" @click="openAddModal">
          + Thêm nhân viên
        </button>
      </div>

      <!-- BẢNG DANH SÁCH NHÂN VIÊN -->
      <div class="table-container shadow-sm bg-white rounded-xl overflow-hidden">
        <table class="table table-hover mb-0 border-0">
          <thead class="bg-light">
            <tr class="text-uppercase small font-weight-bold text-muted">
              <th class="border-0 px-4 py-3">MSNV</th>
              <th class="border-0 py-3">Họ tên</th>
              <th class="border-0 py-3">Chức vụ</th>
              <th class="border-0 py-3 text-center">Số điện thoại</th>
              <th class="border-0 py-3 text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="nv in employees" :key="nv._id">
              <td class="align-middle px-4">{{ nv.MSNV }}</td>
              <td class="align-middle font-weight-bold text-dark">{{ nv.HoTenNV }}</td>
              <td class="align-middle">
                  <span class="badge-chuc-vu">{{ nv.ChucVu || 'Nhân viên' }}</span>
              </td>
              <td class="align-middle text-center text-muted">{{ nv.SoDienThoai }}</td>
              <td class="align-middle text-center">
                <button @click="openEditModal(nv)" class="btn btn-action text-primary mr-2" data-toggle="modal" data-target="#employeeModal">
                    <i class="fa fa-pencil-square-o"></i>
                </button>
                <button @click="deleteEmployee(nv._id)" class="btn btn-action text-danger">
                    <i class="fa fa-trash-o"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- MODAL THÊM/SỬA NHÂN VIÊN -->
    <div class="modal fade" id="employeeModal" data-backdrop="false" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow-lg" style="border-radius: 25px;">
          <div class="modal-header border-0 p-4 pb-0">
            <h5 class="modal-title font-weight-bold text-moss">{{ isEditMode ? 'Cập nhật hồ sơ nhân viên' : 'Đăng ký nhân viên mới' }}</h5>
            <button type="button" class="close" data-dismiss="modal"><span>&times;</span></button>
          </div>
          <div class="modal-body p-4">
            <form @submit.prevent="saveEmployee">
              <div class="form-group mb-3">
                <label class="small font-weight-bold text-muted">MÃ SỐ NHÂN VIÊN (MSNV)</label>
                <input v-model="newNV.MSNV" type="text" class="form-control custom-input" required>
              </div>
              <div class="form-group mb-3">
                <label class="small font-weight-bold text-muted">HỌ TÊN ĐẦY ĐỦ</label>
                <input v-model="newNV.HoTenNV" type="text" class="form-control custom-input" required>
              </div>
              <div class="form-group mb-3">
                <label class="small font-weight-bold text-muted">CHỨC VỤ</label>
                <input v-model="newNV.ChucVu" type="text" class="form-control custom-input" placeholder="Ví dụ: Thủ thư, Quản lý...">
              </div>
              <div class="form-group mb-3">
                <label class="small font-weight-bold text-muted">SỐ ĐIỆN THOẠI</label>
                <input v-model="newNV.SoDienThoai" type="text" class="form-control custom-input">
              </div>
              <div class="form-group mb-4">
                <label class="small font-weight-bold text-muted">ĐỊA CHỈ TẠM TRÚ</label>
                <input v-model="newNV.DiaChi" type="text" class="form-control custom-input">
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
import NhanVienService from "../services/nhanvien.service";

export default {
  data() {
    return {
      employees: [],
      isEditMode: false,
      currentId: null,
      newNV: { MSNV: "", HoTenNV: "", ChucVu: "", SoDienThoai: "", DiaChi: "" }
    };
  },
  methods: {
    async retrieveEmployees() {
      try { this.employees = await NhanVienService.getAll(); } catch (e) { console.log(e); }
    },
    openAddModal() {
      this.isEditMode = false;
      this.newNV = { MSNV: "", HoTenNV: "", ChucVu: "", SoDienThoai: "", DiaChi: "" };
    },
    openEditModal(nv) {
      this.isEditMode = true;
      this.currentId = nv._id;
      this.newNV = { ...nv };
    },
    async saveEmployee() {
      try {
        if (this.isEditMode) {
          await NhanVienService.update(this.currentId, this.newNV);
          // THÔNG BÁO CẬP NHẬT
          Swal.fire({
            icon: 'success',
            title: 'Cập nhật xong!',
            text: 'Hồ sơ nhân viên đã được điều chỉnh thành công nhe bà 🌿',
            confirmButtonColor: '#283618'
          });
        } else {
          await NhanVienService.create(this.newNV);
          // THÔNG BÁO ĐĂNG KÝ MỚI
          Swal.fire({
            icon: 'success',
            title: 'Đăng ký thành công!',
            text: 'Chào mừng nhân viên mới gia nhập đội ngũ Mầm xanh nhe 🥳',
            confirmButtonColor: '#283618'
          });
        }
        window.$('#employeeModal').modal('hide');
        this.retrieveEmployees();
      } catch (e) { 
        Swal.fire({
          icon: 'error',
          title: 'Lỗi rồi!',
          text: 'Không lưu được hồ sơ, bà kiểm tra lại nhe!',
          confirmButtonColor: '#bc6c25'
        });
      }
    },

    async deleteEmployee(id) {
      // BẢNG HỎI XÁC NHẬN XÓA NHÂN VIÊN
      const result = await Swal.fire({
        title: 'Bạn có chắc muốn xóa nhân viên này không?',
        text: "Hành động này sẽ xóa nhân viên khỏi hệ thống Mầm xanh vĩnh viễn!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#283618',
        confirmButtonText: 'Đúng, xóa luôn!',
        cancelButtonText: 'Thôi, tui bấm nhầm'
      });

      if (result.isConfirmed) {
        try {
          await NhanVienService.delete(id);
          this.retrieveEmployees();
          // THÔNG BÁO SAU KHI XÓA
          Swal.fire({
            icon: 'success',
            title: 'Đã xóa!',
            text: 'Nhân viên đã rời khỏi hệ thống Mầm xanh nhe bà.',
            confirmButtonColor: '#283618'
          });
        } catch (e) { 
          Swal.fire('Lỗi!', 'Hông xóa được rồi bà ơi.', 'error'); 
        }
      }
    }
  },
  mounted() { this.retrieveEmployees(); }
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
.btn-moss { background-color: #606c38; color: #fff; border-radius: 12px; transition: 0.3s; }
.btn-moss:hover { background-color: #4a5d23; color: #fff; transform: translateY(-2px); }

.table-container { border-radius: 20px; background: #fff; }
.rounded-xl { border-radius: 20px !important; }

.custom-input { border-radius: 12px; background-color: #f1f3f5; border: none; padding: 12px 15px; }
.custom-input:focus { background-color: #e9ecef; box-shadow: none; border: 1px solid #606c38; }

.badge-chuc-vu { background-color: #eef2ff; color: #4f46e5; padding: 5px 12px; border-radius: 8px; font-size: 0.75rem; font-weight: bold; }

.btn-action { background: none; border: none; font-size: 1.2rem; transition: 0.2s; }
.btn-action:hover { transform: scale(1.2); }
.letter-spacing-1 { letter-spacing: 2px; }
</style>