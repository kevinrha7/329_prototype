export function LibrariesPage(): string {
  return `
    <div class="page">
      <div class="page-header">
        <h1>Libraries</h1>
        <p>Study spaces, research resources, and library services</p>
      </div>

      <div class="resource-section">
        <h2>Library Locations</h2>
        <ul class="resource-list">
          <li>
            <strong>Main Library (Deering)</strong> - Central research library
            <br>Group study rooms, quiet study areas, and extensive collections
          </li>
          <li>
            <strong>Mudd Library</strong> - Science and engineering library
            <br>24/7 study space and specialized resources
          </li>
          <li>
            <strong>Law Library</strong> - Pritzker Legal Research Center
            <br>Legal resources and quiet study environment
          </li>
          <li>
            <strong>Transportation Library</strong> - Evanston campus resources
            <br>Smaller library with study spaces
          </li>
          <li>
            <strong>Music Library</strong> - Bienen School of Music
            <br>Music scores, recordings, and practice rooms
          </li>
        </ul>
      </div>

      <div class="resource-section">
        <h2>Research Resources</h2>
        <ul class="resource-list">
          <li>
            <strong>Library Catalog</strong> - Search books and materials
            <br><a href="https://search.library.northwestern.edu/" target="_blank">Search Catalog →</a>
          </li>
          <li>
            <strong>Research Databases</strong> - Academic journals and articles
            <br>Access thousands of scholarly databases
          </li>
          <li>
            <strong>E-Books & E-Journals</strong> - Digital collections
            <br>24/7 access to electronic resources
          </li>
          <li>
            <strong>Special Collections</strong> - Rare books and archives
            <br>Request access to unique historical materials
          </li>
          <li>
            <strong>Interlibrary Loan</strong> - Request items from other libraries
            <br>Free service for materials not in NU collection
          </li>
        </ul>
      </div>

      <div class="resource-section">
        <h2>Library Services</h2>
        <ul class="resource-list">
          <li>
            <strong>Research Help</strong> - Ask a librarian
            <br>Chat, email, or schedule consultation with subject specialists
          </li>
          <li>
            <strong>Citation Management</strong> - Zotero and EndNote support
            <br>Tools to organize references and create bibliographies
          </li>
          <li>
            <strong>Study Room Reservations</strong> - Book group study spaces
            <br>Reserve rooms online for collaborative work
          </li>
          <li>
            <strong>Equipment Checkout</strong> - Laptops, chargers, and more
            <br>Available at circulation desk with WildCARD
          </li>
          <li>
            <strong>Scanning & Printing</strong> - Copy services
            <br>Printers and scanners available in all libraries
          </li>
        </ul>
      </div>

      <div class="resource-section">
        <h2>Support & Instruction</h2>
        <ul class="resource-list">
          <li>
            <strong>Research Consultations</strong> - One-on-one help
            <br>Schedule appointments with subject librarians
          </li>
          <li>
            <strong>Library Workshops</strong> - Learn research skills
            <br>Sessions on databases, citation tools, and more
          </li>
          <li>
            <strong>Course Reserves</strong> - Access required readings
            <br>Professors place materials on reserve for classes
          </li>
          <li>
            <strong>Data Services</strong> - Support for data-intensive research
            <br>Assistance with data analysis and visualization
          </li>
        </ul>
      </div>

      <div class="resource-section">
        <h2>Hours & Access</h2>
        <ul class="resource-list">
          <li>
            <strong>24/7 Study Spaces</strong> - Always available
            <br>Mudd Library offers around-the-clock access
          </li>
          <li>
            <strong>Library Hours</strong> - Check current hours
            <br><a href="https://www.library.northwestern.edu/visit/hours/" target="_blank">View Hours →</a>
          </li>
          <li>
            <strong>Remote Access</strong> - Off-campus library access
            <br>Use NetID to access resources from anywhere
          </li>
        </ul>
      </div>
    </div>
  `
}
