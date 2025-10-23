export default function Hero() {
  const hero = document.createElement('section');
  hero.className = 'hero';
  
  hero.innerHTML = `
    <h1>Khám Phá Làng Nghề Truyền Thống Hà Nội</h1>
    <p>Hành trình trải nghiệm văn hóa và tinh hoa nghề thủ công qua 14 làng nghề nổi tiếng của Thủ đô</p>
    <a href="#gallery" class="cta-button">Khám Phá Ngay</a>
  `;
  
  return hero;
}