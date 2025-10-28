export default function Gallery(villages) {
  const gallery = document.createElement('section');
  gallery.className = 'gallery';
  gallery.id = 'gallery';
  
  let villagesHTML = `
    <h2 class="section-title">14 Làng Nghề Nổi Tiếng</h2>
    <div class="villages-grid">
  `;
  villages.map(item => {
    console.log("item", item);
    return(
      villagesHTML +=
      `<div class="village-card" data-id="${item.id}">
        <div class="slideshow-container">
          <div class="slides">
              <div class="slide">
                <img src=${item.image[0]} alt=${item.name} class="village-image"/>
              </div>
          </div>
          <div class="slide-nav">
            ${villages.map((_, index) => {
                `<span class="slide-dot ${index === 0 ? 'active' : ''}" data-index=${index}></span>`
            })}
          </div>
          <button class="slide-arrow prev">
            <i class="fas fa-chevron-left"></i>
          </button>
          <button class="slide-arrow next">
            <i class="fas fa-chevron-right"></i>
          </button>
        </div>
        <div class="village-info">
          <h3 class="village-name">${item.name}</h3>
          <p class="village-description">${item.description}</p>
          <span class="village-category">${item.category}</span>
        </div>
      </div>`
    )
  })
  // villages.forEach(village => {
  //   console.log(village)
  //   villagesHTML += `
  //     <div class="village-card" data-id="${village.id}">
  //       <div class="slideshow-container">
  //         <div class="slides">
  //           ${village.map(img => `
  //             <div class="slide">
  //               <img src="${img}" alt="${village.name}" class="village-image">
  //             </div>
  //           `).join('')}
  //         </div>
  //         <div class="slide-nav">
  //           ${village.images.map((_, index) => `
  //             <span class="slide-dot ${index === 0 ? 'active' : ''}" data-index="${index}"></span>
  //           `).join('')}
  //         </div>
  //         <button class="slide-arrow prev">
  //           <i class="fas fa-chevron-left"></i>
  //         </button>
  //         <button class="slide-arrow next">
  //           <i class="fas fa-chevron-right"></i>
  //         </button>
  //       </div>
  //       <div class="village-info">
  //         <h3 class="village-name">${village.name}</h3>
  //         <p class="village-description">${village.description}</p>
  //         <span class="village-category">${village.category}</span>
  //       </div>
  //     </div>
  //   `;
  // });
  
  villagesHTML += '</div>';
  gallery.innerHTML = villagesHTML;
  
  // Khởi tạo slideshow cho mỗi card
  initSlideshows(gallery);
  
  // Thêm hiệu ứng hover
  const cards = gallery.querySelectorAll('.village-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  });
  
  return gallery;
}

// Khởi tạo slideshow
function initSlideshows(container) {
  const cards = container.querySelectorAll('.village-card');
  
  cards.forEach(card => {
    const slides = card.querySelector('.slides');
    const dots = card.querySelectorAll('.slide-dot');
    const prevBtn = card.querySelector('.slide-arrow.prev');
    const nextBtn = card.querySelector('.slide-arrow.next');
    
    let currentSlide = 0;
    const totalSlides = dots.length;
    
    // Hàm chuyển slide
    function goToSlide(index) {
      currentSlide = index;
      slides.style.transform = `translateX(-${currentSlide * 100}%)`;
      
      // Cập nhật dots
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
      });
    }
    
    // Sự kiện next
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currentSlide = (currentSlide + 1) % totalSlides;
      goToSlide(currentSlide);
    });
    
    // Sự kiện prev
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
      goToSlide(currentSlide);
    });
    
    // Sự kiện click dot
    dots.forEach((dot, index) => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        goToSlide(index);
      });
    });
    
    // Tự động chuyển slide mỗi 5 giây
    let slideInterval = setInterval(() => {
      currentSlide = (currentSlide + 1) % totalSlides;
      goToSlide(currentSlide);
    }, 5000);
    
    // Dừng auto slide khi hover
    card.addEventListener('mouseenter', () => {
      clearInterval(slideInterval);
    });
    
    card.addEventListener('mouseleave', () => {
      slideInterval = setInterval(() => {
        currentSlide = (currentSlide + 1) % totalSlides;
        goToSlide(currentSlide);
      }, 5000);
    });
  });
}