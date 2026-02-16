export function AcademicsPage(): string {
  return `
    <div class="page">
      <div class="page-header">
        <h1>Academic Resources</h1>
        <p>Tools and services to support your academic success</p>
      </div>

      <div class="resource-section">
        <h2>Course Management</h2>
        <ul class="resource-list">
          <li>
            <strong>CAESAR</strong> - Course registration, grades, and academic records
            <br><a href="https://caesar.northwestern.edu" target="_blank">Visit CAESAR →</a>
          </li>
          <li>
            <strong>Canvas</strong> - Learning management system for coursework
            <br><a href="https://canvas.northwestern.edu" target="_blank">Visit Canvas →</a>
          </li>
          <li>
            <strong>Course Catalog</strong> - Browse and search for courses
            <br><a href="https://www.northwestern.edu/class-descriptions/" target="_blank">View Catalog →</a>
          </li>
        </ul>
      </div>

      <div class="resource-section">
        <h2>Academic Support</h2>
        <ul class="resource-list">
          <li>
            <strong>Academic Advising</strong> - Meet with your academic advisor
            <br>Contact your school's advising office for appointments
          </li>
          <li>
            <strong>Tutoring Services</strong> - Free peer tutoring across subjects
            <br>Available at the Academic Resource Center
          </li>
          <li>
            <strong>Writing Center</strong> - Get help with writing assignments
            <br>Schedule appointments for one-on-one consultations
          </li>
          <li>
            <strong>Study Groups</strong> - Join or form study groups with peers
            <br>Check with your department or use Canvas groups
          </li>
        </ul>
      </div>

      <div class="resource-section">
        <h2>Academic Policies</h2>
        <ul class="resource-list">
          <li>
            <strong>Academic Integrity</strong> - Understanding Northwestern's policies
            <br><a href="https://www.northwestern.edu/provost/policies/academic-integrity/" target="_blank">Read Policies →</a>
          </li>
          <li>
            <strong>Registration Information</strong> - Important dates and procedures
            <br>Check CAESAR for registration windows
          </li>
        </ul>
      </div>
    </div>
  `
}
