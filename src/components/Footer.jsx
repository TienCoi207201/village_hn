    export default function Footer() {
  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.id = 'contact';
  
  footer.innerHTML = `
    <div class="footer-content">
      <div class="footer-section">
        <h3>Làng Nghề Hà Nội</h3>
        <p>Bảo tồn và phát huy giá trị văn hóa làng nghề truyền thống Thủ đô</p>
      </div>
      
      <div class="footer-section">
        <h3>Liên Hệ</h3>
        <p><i class="fas fa-map-marker-alt"></i> Hà Nội, Việt Nam</p>
        <p><i class="fas fa-phone"></i> +84 123 456 789</p>
        <p><i class="fas fa-envelope"></i> info@langnghehanoi.vn</p>
      </div>
      
      <div class="footer-section">
        <h3>Theo Dõi Chúng Tôi</h3>
        <div class="social-links">
          <a href="#"><i class="fab fa-facebook-f"></i></a>
          <a href="#"><i class="fab fa-twitter"></i></a>
          <a href="#"><i class="fab fa-instagram"></i></a>
          <a href="#"><i class="fab fa-youtube"></i></a>
        </div>
      </div>
    </div>
    
    <div class="footer-bottom">
      <p>&copy; 2023 Làng Nghề Hà Nội. Tất cả quyền được bảo lưu.</p>
    </div>
  `;
  
  return footer;
}