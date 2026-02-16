export function HomePage(): string {
  return `
    <div class="page home-page">
      <div class="hero">
        <h1 class="hero-title">Welcome to Northwestern Resources</h1>
        <p class="hero-subtitle">Your comprehensive guide to campus resources and support services</p>
      </div>

      <div class="resource-grid">
        <a href="#academics" class="resource-card">
          <div class="card-icon">📚</div>
          <h3>Academics</h3>
          <p>Course registration, tutoring, academic advising, and learning resources</p>
        </a>

        <a href="#campus-safety" class="resource-card">
          <div class="card-icon">🛡️</div>
          <h3>Campus Safety</h3>
          <p>Emergency contacts, safety escorts, and security resources</p>
        </a>

        <a href="#health-wellness" class="resource-card">
          <div class="card-icon">💚</div>
          <h3>Health & Wellness</h3>
          <p>Medical services, counseling, mental health support, and wellness programs</p>
        </a>

        <a href="#student-life" class="resource-card">
          <div class="card-icon">🎉</div>
          <h3>Student Life</h3>
          <p>Student organizations, events, dining, housing, and campus activities</p>
        </a>

        <a href="#career-services" class="resource-card">
          <div class="card-icon">💼</div>
          <h3>Career Services</h3>
          <p>Job search, internships, resume help, and career counseling</p>
        </a>

        <a href="#libraries" class="resource-card">
          <div class="card-icon">📖</div>
          <h3>Libraries</h3>
          <p>Study spaces, research databases, and library services</p>
        </a>
      </div>

      <div class="quick-links">
        <h2>Quick Links</h2>
        <div class="links-container">
          <a href="https://www.northwestern.edu" target="_blank" class="quick-link">Northwestern.edu</a>
          <a href="https://canvas.northwestern.edu" target="_blank" class="quick-link">Canvas</a>
          <a href="https://caesar.northwestern.edu" target="_blank" class="quick-link">CAESAR</a>
          <a href="https://nuit.northwestern.edu" target="_blank" class="quick-link">NUIT</a>
        </div>
      </div>
    </div>
  `
}
