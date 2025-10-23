import { villages } from './data/villages.js'

class App {
  constructor() {
    this.currentView = 'home'
    this.selectedVillage = null
    this.villages = villages
    this.filters = {
      category: 'all',
      search: ''
    }
  }

  init() {
    this.render()
    this.hideLoadingScreen()
    this.setupEventListeners()
  }

  render() {
    const appElement = document.getElementById('app')
    appElement.innerHTML = this.getAppTemplate()
    
    this.renderCurrentView()
  }

  getAppTemplate() {
    return `
      <div class="app">
        <!-- Navigation -->
        <header class="header">
          <nav class="nav container">
            <div class="logo">
              <h1>🏮 Làng Nghề HN</h1>
            </div>
            <div class="nav-links">
              <button class="nav-link ${this.currentView === 'home' ? 'active' : ''}" data-view="home">
                Trang Chủ
              </button>
              <button class="nav-link ${this.currentView === 'gallery' ? 'active' : ''}" data-view="gallery">
                Làng Nghề
              </button>
              <button class="nav-link ${this.currentView === 'map' ? 'active' : ''}" data-view="map">
                Bản Đồ
              </button>
            </div>
          </nav>
        </header>

        <!-- Main Content -->
        <main>
          <div id="home-view" class="view ${this.currentView === 'home' ? 'active' : ''}"></div>
          <div id="gallery-view" class="view ${this.currentView === 'gallery' ? 'active' : ''}"></div>
          <div id="map-view" class="view ${this.currentView === 'map' ? 'active' : ''}"></div>
        </main>

        <!-- Booking Modal -->
        <div id="booking-modal" class="modal"></div>

        <!-- Footer -->
        <footer class="footer">
          <div class="container">
            <p>&copy; 2024 Làng Nghề Hà Nội. Di sản văn hóa Việt Nam.</p>
          </div>
        </footer>
      </div>
    `
  }

  renderCurrentView() {
    // Import và render component tương ứng
    import(`./components/${this.currentView}.js`)
      .then(module => {
        const viewElement = document.getElementById(`${this.currentView}-view`)
        module.default.render(viewElement, this.villages)
      })
      .catch(err => {
        console.error('Lỗi load component:', err)
      })
  }

  setupEventListeners() {
    // Navigation
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('nav-link')) {
        const view = e.target.dataset.view
        this.switchView(view)
      }
    })

    // Global events
    document.addEventListener('village-select', (e) => {
      this.selectedVillage = e.detail.village
      this.openBookingModal()
    })
  }

  switchView(view) {
    this.currentView = view
    this.render()
  }

  openBookingModal() {
    import('./components/Booking.jsx')
      .then(module => {
        module.default.open(this.selectedVillage)
      })
  }

  hideLoadingScreen() {
    const loadingScreen = document.createElement('div')
    loadingScreen.id = 'loading-screen'
    loadingScreen.innerHTML = `
      <div class="loader">
        <div class="loader-circle"></div>
        <p>Đang tải...</p>
      </div>
    `
    document.body.appendChild(loadingScreen)

    setTimeout(() => {
      loadingScreen.style.opacity = '0'
      setTimeout(() => {
        loadingScreen.remove()
      }, 500)
    }, 1000)
  }
}

export default new App()