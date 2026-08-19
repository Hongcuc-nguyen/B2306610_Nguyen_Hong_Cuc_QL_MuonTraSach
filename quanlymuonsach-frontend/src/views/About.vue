<template>
  <div class="about-page pb-5">
    <!-- 1. HERO SECTION SANG TRỌNG -->
    <header class="about-hero d-flex align-items-center justify-content-center text-white">
      <div class="text-center z-index-1">
        <h1 class="display-3 font-weight-bold italic-serif">Mầm xanh.</h1>
        <p class="lead opacity-75 letter-spacing-2">NƠI NHỮNG Ý TƯỞNG BẮT ĐẦU VƯƠN MÌNH</p>
        <div class="mt-4"><i class="fa fa-angle-down fa-2x bounce"></i></div>
      </div>
    </header>

    <div class="container py-5 mt-5">
      <!-- 2. CÂU CHUYỆN THƯ VIỆN -->
      <section class="row align-items-center mb-5 pb-5">
        <div class="col-md-6 mb-4 mb-md-0">
          <img src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80" 
               alt="Library" class="img-fluid rounded-custom shadow-lg">
        </div>
        <div class="col-md-6 pl-md-5">
          <h6 class="text-clay font-weight-bold text-uppercase small mb-3">Về chúng tôi</h6>
          <h2 class="font-weight-bold text-moss mb-4 h1">Sứ mệnh nuôi dưỡng tâm hồn qua từng trang sách.</h2>
          <p class="text-muted mb-4">
            Được thành lập từ năm 2026, <b>Mầm xanh</b> không chỉ đơn thuần là một kho lưu trữ sách. 
            Chúng tôi tin rằng mỗi cuốn sách là một hạt mầm, và mỗi độc giả là một người gieo hy vọng.
          </p>
          <div class="d-flex mb-3">
              <div class="icon-box-small mr-3"><i class="fa fa-heart text-moss"></i></div>
              <p class="small text-muted m-0">Không gian đọc yên tĩnh, thoáng đãng với ánh sáng tự nhiên.</p>
          </div>
        </div>
      </section>

      <!-- 3. NHỮNG CON SỐ BIẾT NÓI -->
      <section class="row text-center py-5 my-5 bg-moss-dark rounded-xl text-white shadow">
          <div class="col-md-4 mb-4 mb-md-0">
              <h2 class="display-4 font-weight-bold">10k+</h2>
              <small class="opacity-75 text-uppercase">Đầu sách đa dạng</small>
          </div>
          <div class="col-md-4 mb-4 mb-md-0">
              <h2 class="display-4 font-weight-bold">500+</h2>
              <small class="opacity-75 text-uppercase">Thành viên đăng ký</small>
          </div>
          <div class="col-md-4">
              <h2 class="display-4 font-weight-bold">0đ</h2>
              <small class="opacity-75 text-uppercase">Phí duy trì thẻ</small>
          </div>
      </section>

      <!-- 4. KHÔNG GIAN CỦA CHÚNG TÔI -->
      <section class="mt-5 text-center">
          <h2 class="font-weight-bold text-moss mb-5">Một góc tại Mầm xanh.</h2>
          <div class="row no-gutters rounded-xl overflow-hidden shadow-sm border">
              <div class="col-md-4"><div class="gallery-img g-1"></div></div>
              <div class="col-md-4"><div class="gallery-img g-2"></div></div>
              <div class="col-md-4"><div class="gallery-img g-3"></div></div>
          </div>
      </section>

      <!-- 5. THÔNG TIN LIÊN HỆ -->
      <section class="mt-5 pt-5 text-center">
          <div class="p-5 rounded-xl bg-white border shadow-sm">
              <h4 class="font-weight-bold text-moss mb-4">Bạn cần hỗ trợ?</h4>
              <p class="text-muted mb-4">Ghé thăm chúng tôi tại Xuân Khánh, Ninh Kiều, Cần Thơ nhé !</p>
              <div class="d-flex justify-content-center">
                  <a href="mailto:hello@mamxanh.vn" class="btn btn-moss px-5 py-3 rounded-pill font-weight-bold mx-2 shadow">GỬI EMAIL</a>
                  <button class="btn btn-outline-dark px-5 py-3 rounded-pill font-weight-bold mx-2">0912 345 678</button>
              </div>
          </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.about-page { background-color: #fcfbf7; min-height: 100vh; }
.text-moss { color: #283618; }
.text-clay { color: #bc6c25; }
.bg-moss-dark { background-color: #283618; }
.btn-moss { background-color: #283618; color: #fff; border: none; }

/* Hero */
.about-hero {
    height: 60vh;
    background: linear-gradient(rgba(40, 54, 24, 0.6), rgba(40, 54, 24, 0.6)), 
                url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1350&q=80');
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
}
.italic-serif { font-family: "Playfair Display", serif; font-style: italic; }

/* Elements */
.rounded-custom { border-radius: 60px 10px 60px 10px; }
.rounded-xl { border-radius: 30px !important; }
.icon-box-small { width: 40px; height: 40px; background: #e9f5db; border-radius: 12px; display: flex; align-items: center; justify-content: center; }

/* Gallery */
.gallery-img { height: 300px; background-size: cover; background-position: center; transition: 0.5s; cursor: pointer; }
.gallery-img:hover { transform: scale(1.05); z-index: 10; }
.g-1 { background-image: url('https://hoangphucphoto.com/wp-content/uploads/2024/05/anh-sach-bo-cuc.webp'); }
.g-2 { background-image: url('https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=500&q=60'); }
.g-3 { background-image: url('https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=500&q=60'); }

.bounce { animation: bounce 2s infinite; }
@keyframes bounce { 0%, 20%, 50%, 80%, 100% {transform: translateY(0);} 40% {transform: translateY(-10px);} 60% {transform: translateY(-5px);} }
.letter-spacing-2 { letter-spacing: 4px; }
</style>