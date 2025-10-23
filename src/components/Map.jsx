export default function Map(villages) {
  const mapSection = document.createElement('section');
  mapSection.className = 'map-section';
  mapSection.id = 'map';
  
  mapSection.innerHTML = `
    <h2 class="section-title">Vị Trí Các Làng Nghề</h2>
    <div id="village-map"></div>
  `;
  
  // Tải Leaflet sau khi DOM được render
  setTimeout(() => {
    if (typeof L !== 'undefined') {
      const map = L.map('village-map').setView([20.98, 105.8], 10);
      
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      }).addTo(map);
      
      // Thêm marker cho mỗi làng nghề
      villages.forEach(village => {
        L.marker(village.location)
          .addTo(map)
          .bindPopup(`
            <h3>${village.name}</h3>
            <p>${village.description}</p>
            <small>${village.category}</small>
          `);
      });
    }
  }, 100);
  
  return mapSection;
}