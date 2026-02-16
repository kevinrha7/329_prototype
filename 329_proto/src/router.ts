import { HomePage } from './pages/home'
import { AcademicsPage } from './pages/academics'
import { CampusSafetyPage } from './pages/campus-safety'
import { HealthWellnessPage } from './pages/health-wellness'
import { StudentLifePage } from './pages/student-life'
import { CareerServicesPage } from './pages/career-services'
import { LibrariesPage } from './pages/libraries'

export class Router {
  private container: HTMLElement
  private currentPage: string = 'home'

  constructor(container: HTMLElement) {
    this.container = container
  }

  init() {
    this.setupNavigation()
    this.render()
    
    // Handle browser back/forward buttons
    window.addEventListener('popstate', () => {
      this.render()
    })
  }

  private setupNavigation() {
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault()
        const page = target.getAttribute('href')?.substring(1) || 'home'
        this.navigateTo(page)
      }
    })
  }

  navigateTo(page: string) {
    this.currentPage = page
    window.history.pushState({}, '', `#${page}`)
    this.render()
  }

  private render() {
    const hash = window.location.hash.substring(1) || 'home'
    this.currentPage = hash

    let content = ''
    switch (this.currentPage) {
      case 'academics':
        content = AcademicsPage()
        break
      case 'campus-safety':
        content = CampusSafetyPage()
        break
      case 'health-wellness':
        content = HealthWellnessPage()
        break
      case 'student-life':
        content = StudentLifePage()
        break
      case 'career-services':
        content = CareerServicesPage()
        break
      case 'libraries':
        content = LibrariesPage()
        break
      default:
        content = HomePage()
    }

    this.container.innerHTML = this.getLayout(content)
  }

  private getLayout(content: string): string {
    return `
      <nav class="navbar">
        <div class="nav-container">
          <a href="#home" class="logo">
            <span class="logo-icon">🎓</span>
            <span class="logo-text">Northwestern Resources</span>
          </a>
          <ul class="nav-menu">
            <li><a href="#home" class="${this.currentPage === 'home' ? 'active' : ''}">Home</a></li>
            <li><a href="#academics" class="${this.currentPage === 'academics' ? 'active' : ''}">Academics</a></li>
            <li><a href="#campus-safety" class="${this.currentPage === 'campus-safety' ? 'active' : ''}">Campus Safety</a></li>
            <li><a href="#health-wellness" class="${this.currentPage === 'health-wellness' ? 'active' : ''}">Health & Wellness</a></li>
            <li><a href="#student-life" class="${this.currentPage === 'student-life' ? 'active' : ''}">Student Life</a></li>
            <li><a href="#career-services" class="${this.currentPage === 'career-services' ? 'active' : ''}">Career Services</a></li>
            <li><a href="#libraries" class="${this.currentPage === 'libraries' ? 'active' : ''}">Libraries</a></li>
          </ul>
        </div>
      </nav>
      <main class="main-content">
        ${content}
      </main>
      <footer class="footer">
        <p>&copy; 2026 Northwestern University Resources Hub</p>
      </footer>
    `
  }
}
