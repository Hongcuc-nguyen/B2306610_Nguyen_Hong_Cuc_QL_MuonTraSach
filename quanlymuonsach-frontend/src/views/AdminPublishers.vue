<template>
  <div class="admin-layout d-flex">
    <!-- SIDEBAR MẦM XANH -->
    <div class="sidebar p-4 d-flex flex-column text-white">
      <div class="logo-area mb-5">
        <h3 class="m-0 font-weight-bold">Mầm xanh.</h3>
        <small class="opacity-50 text-uppercase letter-spacing-1">Hệ thống quản trị</small>
      </div>
      
      <nav class="nav flex-column flex-grow-1">
        <router-link to="/admin" class="nav-link"><i class="fa fa-th-large mr-2"></i> Tổng quan</router-link>
        <router-link to="/admin/sach" class="nav-link"><i class="fa fa-book mr-2"></i> Kho sách</router-link>
        <router-link to="/admin/docgia" class="nav-link"><i class="fa fa-users mr-2"></i> Độc giả</router-link>
        <router-link to="/admin/muon" class="nav-link"><i class="fa fa-retweet mr-2"></i> Mượn & trả</router-link>
        <router-link to="/admin/nxb" class="nav-link active"><i class="fa fa-building mr-2"></i> Nhà xuất bản</router-link>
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
            <h3 class="font-weight-bold m-0 text-moss">Quản lý Nhà xuất bản</h3>
            <p class="text-muted small">Thông tin các đối tác xuất bản sách tại Mầm xanh.</p>
        </div>
        <button class="btn btn-moss shadow-sm px-4 font-weight-bold" data-toggle="modal" data-target="#publisherModal" @click="openAddModal">
          + Thêm NXB mới
        </button>
      </div>

      <!-- BẢNG DANH SÁCH -->
      <div class="table-container shadow-sm bg-white rounded-xl overflow-hidden">
        <table class="table table-hover mb-0 border-0">
          <thead class="bg-light">
            <tr class="text-uppercase small font-weight-bold text-muted">
              <th class="border-0 px-4 py-3">Mã NXB</th>
              <th class="border-0 py-3">Tên Nhà Xuất Bản</th>
              <th class="border-0 py-3">Địa chỉ trụ sở</th>
              <th class="border-0 py-3 text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="nxb in publishers" :key="nxb._id">
              <td class="align-middle px-4">{{ nxb.MaNXB }}</td>
              <td class="align-middle font-weight-bold text-moss">{{ nxb.TenNXB }}</td>
              <td class="align-middle text-muted">{{ nxb.DiaChi || '---' }}</td>
              <td class="align-middle text-center">
                <button @click="openEditModal(nxb)" class="btn btn-action text-primary mr-2" data-toggle="modal" data-target="#publisherModal">
                    <i class="fa fa-pencil-square-o"></i>
                </button>
                <button @click="deletePublisher(nxb._id)" class="btn btn-action text-danger">
                    <i class="fa fa-trash-o"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- MODAL THÊM/SỬA NXB -->
    <div class="modal fade" id="publisherModal" data-backdrop="false" tabindex="-1" role="dialog">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow-lg" style="border-radius: 25px;">
          <div class="modal-header border-0 p-4 pb-0">
            <h5 class="modal-title font-weight-bold text-moss">{{ isEditMode ? 'Cập nhật đối tác' : 'Thêm Nhà xuất bản' }}</h5>
            <button type="button" class="close" data-dismiss="modal"><span>&times;</span></button>
          </div>
          <div class="modal-body p-4">
            <form @submit.prevent="savePublisher">
              <div class="form-group mb-3">
                <label class="small font-weight-bold text-muted">MÃ NHÀ XUẤT BẢN</label>
                <input v-model="newNXB.MaNXB" type="text" class="form-control custom-input" placeholder="Ví dụ: NXB01" required>
              </div>
              <div class="form-group mb-3">
                <label class="small font-weight-bold text-muted">TÊN GỌI ĐẦY ĐỦ</label>
                <input v-model="newNXB.TenNXB" type="text" class="form-control custom-input" placeholder="Nhập tên nhà xuất bản..." required>
              </div>
              <div class="form-group mb-4">
                <label class="small font-weight-bold text-muted">ĐỊA CHỈ LIÊN HỆ</label>
                <input v-model="newNXB.DiaChi" type="text" class="form-control custom-input" placeholder="Nhập địa chỉ trụ sở...">
              </div>
              <button type="submit" class="btn btn-moss btn-block py-3 mt-3 font-weight-bold shadow-sm rounded-pill">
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
import NhaXuatBanService from "../services/nhaxuatban.service";

export default {
  data() {
    return {
      publishers: [],
      isEditMode: false,
      currentId: null,
      newNXB: { MaNXB: "", TenNXB: "", DiaChi: "" }
    };
  },
  methods: {
    async retrievePublishers() {
      try {
        this.publishers = await NhaXuatBanService.getAll();
      } catch (e) { console.log(e); }
    },
    openAddModal() {
      this.isEditMode = false;
      this.newNXB = { MaNXB: "", TenNXB: "", DiaChi: "" };
    },
    openEditModal(nxb) {
      this.isEditMode = true;
      this.currentId = nxb._id;
      this.newNXB = { ...nxb };
    },
    async savePublisher() {
      try {
        if (this.isEditMode) {
          await NhaXuatBanService.update(this.currentId, this.newNXB);
          // THÔNG BÁO CẬP NHẬT THÀNH CÔNG
          Swal.fire({
            icon: 'success',
            title: 'Đã cập nhật!',
            text: 'Thông tin nhà xuất bản đã được thay đổi nhe bà 🌿',
            confirmButtonColor: '#283618'
          });
        } else {
          await NhaXuatBanService.create(this.newNXB);
          // THÔNG BÁO THÊM MỚI THÀNH CÔNG
          Swal.fire({
            icon: 'success',
            title: 'Thành công!',
            text: 'Nhà xuất bản mới đã được thêm vào hệ thống nhe 📚',
            confirmButtonColor: '#283618'
          });
        }
        window.$('#publisherModal').modal('hide');
        this.retrievePublishers();
      } catch (e) { 
        Swal.fire({
          icon: 'error',
          title: 'Lỗi rồi!',
          text: 'Không lưu được dữ liệu NXB, bà kiểm tra lại nhe!',
          confirmButtonColor: '#bc6c25'
        });
      }
    },

    async deletePublisher(id) {
      // BẢNG HỎI XÁC NHẬN XÓA NXB
      const result = await Swal.fire({
        title: 'Xóa NXB này hả bà?',
        text: "Xóa rồi là không hoàn tác được đâu nhe!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#283618',
        confirmButtonText: 'Đúng, xóa luôn!',
        cancelButtonText: 'Thôi, tui bấm nhầm'
      });

      if (result.isConfirmed) {
        try {
          await NhaXuatBanService.delete(id);
          this.retrievePublishers();
          // THÔNG BÁO SAU KHI XÓA
          Swal.fire({
            icon: 'success',
            title: 'Đã xóa!',
            text: 'Nhà xuất bản đã rời khỏi Mầm xanh nhe bà.',
            confirmButtonColor: '#283618'
          });
        } catch (e) { 
          Swal.fire('Lỗi!', 'Không xóa được NXB này bà ơi.', 'error'); 
        }
      }
    }
  },
  mounted() { this.retrievePublishers(); }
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

.btn-action { background: none; border: none; font-size: 1.2rem; transition: 0.2s; }
.btn-action:hover { transform: scale(1.2); }
.letter-spacing-1 { letter-spacing: 2px; }
</style>