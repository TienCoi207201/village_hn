export default function Booking() {
  const booking = document.createElement('section');
  booking.className = 'booking';
  booking.id = 'booking';
  
  booking.innerHTML = `
    <h2 class="section-title">Đặt Lịch Tham Quan</h2>
    <form class="booking-form">
      <div class="form-group">
        <label for="name">Họ và Tên</label>
        <input type="text" id="name" name="name" required>
      </div>
      
      <div class="form-group">
        <label for="email">Email</label>
        <input type="email" id="email" name="email" required>
      </div>
      
      <div class="form-group">
        <label for="phone">Số Điện Thoại</label>
        <input type="tel" id="phone" name="phone" required>
      </div>
      
      <div class="form-group">
        <label for="village">Chọn Làng Nghề</label>
        <select id="village" name="village" required>
          <option value="">-- Chọn làng nghề --</option>
          <option value="1">Làng nghề điêu khắc gỗ Sơn Đồng</option>
          <option value="2">Làng nghề kim hoàn Định Công</option>
          <option value="3">Làng nghề tơ tằm Triều Khúc</option>
          <option value="4">Làng nghề bánh chưng Tranh Khúc</option>
          <option value="5">Làng bánh cuốn Thanh Trì</option>
          <option value="6">Làng gốm Bát Tràng</option>
          <option value="7">Làng nghề đúc đồng Ngũ Xá</option>
          <option value="8">Làng nghề mây tre đan Phú Vinh</option>
          <option value="9">Làng nghề khảm trai Chuyên Mỹ</option>
          <option value="10">Làng nón Chuông</option>
          <option value="11">Làng quạt Chàng Sơn</option>
          <option value="12">Làng nghề rối nước Đào Thúc</option>
          <option value="13">Làng Vòng</option>
          <option value="14">Làng sơn mài Hạ Thái</option>
          <option value="15">Làng lụa Vạn Phúc</option>
        </select>
      </div>
      
      <div class="form-group">
        <label for="date">Ngày Tham Quan</label>
        <input type="date" id="date" name="date" required>
      </div>
      
      <div class="form-group">
        <label for="time">Thời Gian</label>
        <input type="time" id="time" name="time" required>
      </div>
      
      <div class="form-group">
        <label for="message">Lời Nhắn</label>
        <textarea id="message" name="message" rows="4"></textarea>
      </div>
      
      <button type="submit" class="submit-btn">Đặt Lịch Ngay</button>
    </form>
  `;
  
  // Xử lý form submit
  const form = booking.querySelector('.booking-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Cảm ơn bạn đã đặt lịch! Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.');
    form.reset();
  });
  
  return booking;
}