export default function Header() {
  const header = document.createElement('header');
  header.className = 'header';
  
  header.innerHTML = `
    <a href="#" class="logo">Làng Nghề Hà Nội</a>
    <ul class="nav-links">
      <li><a href="#gallery">Làng Nghề</a></li>
      <li><a href="#map">Bản Đồ</a></li>
      <li><a href="#booking">Đặt Hẹn</a></li>
      <li><a href="#contact">Liên Hệ</a></li>
    </ul>
  `;
  
  // Thêm hiệu ứng scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
  
  return header;
}