export function CampusSafetyPage(): string {
  return `
    <div class="page">
      <div class="page-header">
        <h1>Campus Safety</h1>
        <p>Emergency services, safety resources, and security information</p>
      </div>

      <div class="emergency-section">
        <h2 class="emergency-title">🚨 Emergency Contacts</h2>
        <div class="emergency-grid">
          <div class="emergency-card">
            <h3>Emergency</h3>
            <p class="emergency-number">911</p>
            <p>Life-threatening emergencies</p>
          </div>
          <div class="emergency-card">
            <h3>University Police</h3>
            <p class="emergency-number">847-491-3254</p>
            <p>Non-emergency security issues</p>
          </div>
        </div>
      </div>

      <div class="resource-section">
        <h2>Safety Services</h2>
        <ul class="resource-list">
          <li>
            <strong>Safe Ride</strong> - Free evening transportation service
            <br>Call 847-491-8000 | Available 7pm-3am daily
          </li>
          <li>
            <strong>Walking Escorts</strong> - Security escorts on campus
            <br>Available through University Police
          </li>
          <li>
            <strong>Emergency Blue Phones</strong> - Direct line to police
            <br>Located throughout campus for immediate assistance
          </li>
          <li>
            <strong>SafeRide Mobile App</strong> - Request transportation
            <br>Download from App Store or Google Play
          </li>
        </ul>
      </div>

      <div class="resource-section">
        <h2>Safety Resources</h2>
        <ul class="resource-list">
          <li>
            <strong>Emergency Preparedness</strong> - Be prepared for emergencies
            <br><a href="https://www.northwestern.edu/emergency/" target="_blank">Learn More →</a>
          </li>
          <li>
            <strong>Crime Alerts</strong> - Stay informed about campus security
            <br>Sign up for NU Emergency text alerts
          </li>
          <li>
            <strong>Lost & Found</strong> - Report or search for lost items
            <br>Contact University Police at 847-491-3254
          </li>
          <li>
            <strong>Safety Training</strong> - Self-defense and safety workshops
            <br>Check with Student Affairs for upcoming sessions
          </li>
        </ul>
      </div>

      <div class="resource-section">
        <h2>Reporting</h2>
        <ul class="resource-list">
          <li>
            <strong>Report a Concern</strong> - Anonymous reporting available
            <br>Submit safety concerns online or via phone
          </li>
          <li>
            <strong>Title IX Office</strong> - Report discrimination or harassment
            <br>Confidential support available
          </li>
        </ul>
      </div>
    </div>
  `
}
