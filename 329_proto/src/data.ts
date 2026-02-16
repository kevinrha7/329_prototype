export type Resource = {
  id: string;
  title: string;
  bucket: string;
  description: string;
  tags: string[];
  link: string;
};

export const resources: Resource[] = [
  // Succeed in Classes
  {
    id: "writing-place",
    title: "The Writing Place",
    bucket: "Succeed in Classes",
    description: "Get feedback on essays, papers, and writing assignments.",
    tags: ["Free", "Appointment", "Academic"],
    link: "https://www.northwestern.edu/academic-support-learning/tutoring/writing.html"
  },
  {
    id: "academic-support",
    title: "Academic Support & Learning Advancement",
    bucket: "Succeed in Classes",
    description: "Tutoring and study strategy help for difficult courses.",
    tags: ["Free", "Tutoring", "Academic"],
    link: "https://www.northwestern.edu/academic-support-learning/"
  },
  {
    id: "accessible-nu",
    title: "AccessibleNU",
    bucket: "Succeed in Classes",
    description: "Support and accommodations for students with disabilities.",
    tags: ["Confidential", "Academic Support"],
    link: "https://www.northwestern.edu/accessiblenu/"
  },
  {
    id: "office-hours",
    title: "Professor Office Hours",
    bucket: "Succeed in Classes",
    description: "Meet with instructors for extra help understanding course material.",
    tags: ["Academic", "In-person", "Free"],
    link: "https://www.northwestern.edu/academics/"
  },
  {
    id: "peer-guided-study",
    title: "Peer-Guided Study Groups",
    bucket: "Succeed in Classes",
    description: "Join weekly study sessions led by students who excelled in the course.",
    tags: ["Free", "Group Study", "Academic"],
    link: "https://www.northwestern.edu/academic-support-learning/"
  },
  {
    id: "academic-advising",
    title: "Academic Advising",
    bucket: "Succeed in Classes",
    description: "Plan your courses, major requirements, and graduation timeline.",
    tags: ["Appointment", "Academic Planning"],
    link: "https://www.northwestern.edu/advising/"
  },
  {
    id: "math-tutoring",
    title: "Mathematics Tutoring",
    bucket: "Succeed in Classes",
    description: "Drop-in help for calculus, statistics, and other math courses.",
    tags: ["Free", "Drop-in", "STEM"],
    link: "https://www.northwestern.edu/academic-support-learning/"
  },
  {
    id: "language-center",
    title: "Language Resource Center",
    bucket: "Succeed in Classes",
    description: "Practice speaking and get help with foreign language assignments.",
    tags: ["Free", "Languages", "In-person"],
    link: "https://www.northwestern.edu/linguistics/"
  },

  // Career & Internships
  {
    id: "nca",
    title: "Northwestern Career Advancement (NCA)",
    bucket: "Career & Internships",
    description: "Career advising, resume reviews, and internship guidance.",
    tags: ["Appointment", "Career"],
    link: "https://www.northwestern.edu/careers/"
  },
  {
    id: "handshake",
    title: "Handshake",
    bucket: "Career & Internships",
    description: "Search and apply for internships and jobs.",
    tags: ["Online", "Job Search"],
    link: "https://northwestern.joinhandshake.com/"
  },
  {
    id: "vmock",
    title: "VMock",
    bucket: "Career & Internships",
    description: "Instant AI-powered resume feedback.",
    tags: ["Online", "Career Tool"],
    link: "https://www.vmock.com/northwestern"
  },
  {
    id: "mock-interviews",
    title: "Mock Interview Practice",
    bucket: "Career & Internships",
    description: "Practice behavioral and technical interviews with career coaches.",
    tags: ["Appointment", "Interview Prep"],
    link: "https://www.northwestern.edu/careers/"
  },
  {
    id: "linkedin-optimization",
    title: "LinkedIn Profile Reviews",
    bucket: "Career & Internships",
    description: "Get personalized feedback to improve your professional online presence.",
    tags: ["Career Tool", "Online"],
    link: "https://www.northwestern.edu/careers/"
  },
  {
    id: "career-fairs",
    title: "Career Fairs & Networking Events",
    bucket: "Career & Internships",
    description: "Meet employers and explore opportunities in various industries.",
    tags: ["In-person", "Networking"],
    link: "https://www.northwestern.edu/careers/"
  },
  {
    id: "the-garage",
    title: "The Garage Entrepreneurship Hub",
    bucket: "Career & Internships",
    description: "Resources and mentorship for starting your own business or project.",
    tags: ["Entrepreneurship", "Mentorship"],
    link: "https://thegarage.northwestern.edu/"
  },

  // Health & Wellbeing
  {
    id: "caps",
    title: "CAPS Counseling",
    bucket: "Health & Wellbeing",
    description: "Confidential mental health counseling and support.",
    tags: ["Confidential", "Mental Health", "Appointment"],
    link: "https://www.northwestern.edu/counseling/"
  },
  {
    id: "nu-health",
    title: "Student Health Services",
    bucket: "Health & Wellbeing",
    description: "Medical appointments and healthcare services.",
    tags: ["In-person", "Appointment"],
    link: "https://www.northwestern.edu/healthservice-evanston/"
  },
  {
    id: "rec-center",
    title: "Campus Recreation",
    bucket: "Health & Wellbeing",
    description: "Gym access, fitness classes, and wellness programs.",
    tags: ["In-person", "Fitness"],
    link: "https://www.northwestern.edu/campus-recreation/"
  },
  {
    id: "timely-care",
    title: "TimelyCare Virtual Health",
    bucket: "Health & Wellbeing",
    description: "24/7 telehealth for medical and mental health needs.",
    tags: ["24/7", "Online", "Free"],
    link: "https://www.northwestern.edu/counseling/"
  },
  {
    id: "group-therapy",
    title: "CAPS Group Therapy",
    bucket: "Health & Wellbeing",
    description: "Join peer support groups for anxiety, stress, relationships, and more.",
    tags: ["Mental Health", "Group Support", "Free"],
    link: "https://www.northwestern.edu/counseling/"
  },
  {
    id: "wellness-coaching",
    title: "Health & Wellness Coaching",
    bucket: "Health & Wellbeing",
    description: "One-on-one coaching for sleep, nutrition, and stress management.",
    tags: ["Appointment", "Wellness"],
    link: "https://www.northwestern.edu/healthservice-evanston/"
  },
  {
    id: "immunizations",
    title: "Immunizations & Travel Health",
    bucket: "Health & Wellbeing",
    description: "Get required vaccines and pre-travel health consultations.",
    tags: ["In-person", "Health Services"],
    link: "https://www.northwestern.edu/healthservice-evanston/"
  },
  {
    id: "mindfulness",
    title: "Mindfulness & Meditation Programs",
    bucket: "Health & Wellbeing",
    description: "Learn stress-reduction techniques through guided sessions.",
    tags: ["Free", "Wellness", "Group"],
    link: "https://www.northwestern.edu/counseling/"
  },

  // Safety
  {
    id: "nupd",
    title: "Northwestern University Police",
    bucket: "Safety",
    description: "Campus police and emergency response services.",
    tags: ["Emergency", "24/7"],
    link: "https://www.northwestern.edu/up/"
  },
  {
    id: "safe-ride",
    title: "Safe Ride / Escort Services",
    bucket: "Safety",
    description: "Request a safety escort or late-night ride.",
    tags: ["Free", "Night Service"],
    link: "https://www.northwestern.edu/up/services/safe-ride.html"
  },
  {
    id: "emergency-blue-lights",
    title: "Emergency Blue Light Phones",
    bucket: "Safety",
    description: "Direct connection to police located across campus for immediate help.",
    tags: ["Emergency", "On Campus"],
    link: "https://www.northwestern.edu/up/"
  },
  {
    id: "title-ix",
    title: "Title IX & Sexual Misconduct Support",
    bucket: "Safety",
    description: "Confidential resources for reporting and support after harassment or assault.",
    tags: ["Confidential", "Support"],
    link: "https://www.northwestern.edu/equity/"
  },
  {
    id: "emergency-alerts",
    title: "NU Emergency Alerts",
    bucket: "Safety",
    description: "Sign up for text and email alerts about campus emergencies.",
    tags: ["Online", "Emergency"],
    link: "https://www.northwestern.edu/emergency/"
  },

  // Tech & Software
  {
    id: "microsoft",
    title: "Microsoft 365",
    bucket: "Tech & Software",
    description: "Access Word, Excel, and other productivity tools.",
    tags: ["Free Software", "Online"],
    link: "https://www.it.northwestern.edu/software/microsoft/"
  },
  {
    id: "adobe",
    title: "Adobe Creative Cloud",
    bucket: "Tech & Software",
    description: "Free access to Adobe apps like Photoshop and Illustrator.",
    tags: ["Free Software", "Design"],
    link: "https://www.it.northwestern.edu/software/adobe/"
  },
  {
    id: "it-support",
    title: "IT Help Desk",
    bucket: "Tech & Software",
    description: "Get help with WiFi, accounts, and tech issues.",
    tags: ["Support", "In-person", "Online"],
    link: "https://www.it.northwestern.edu/support/"
  },
  {
    id: "github-education",
    title: "GitHub Student Developer Pack",
    bucket: "Tech & Software",
    description: "Access free premium tools and credits for developers.",
    tags: ["Free Software", "Development"],
    link: "https://education.github.com/"
  },
  {
    id: "matlab",
    title: "MATLAB",
    bucket: "Tech & Software",
    description: "Free software for engineering, math, and data analysis.",
    tags: ["Free Software", "STEM"],
    link: "https://www.it.northwestern.edu/software/"
  },
  {
    id: "stata-spss",
    title: "Statistical Software (STATA, SPSS)",
    bucket: "Tech & Software",
    description: "Tools for data analysis and research projects.",
    tags: ["Free Software", "Research"],
    link: "https://www.it.northwestern.edu/software/"
  },
  {
    id: "zoom-canvas",
    title: "Zoom & Canvas LMS",
    bucket: "Tech & Software",
    description: "Video conferencing and online course management platforms.",
    tags: ["Online", "Free"],
    link: "https://www.it.northwestern.edu/"
  },
  {
    id: "vpn",
    title: "VPN (GlobalProtect)",
    bucket: "Tech & Software",
    description: "Secure remote access to campus network and library resources.",
    tags: ["Free Software", "Security"],
    link: "https://www.it.northwestern.edu/software/"
  },

  // Money, Food, & Housing
  {
    id: "food-pantry",
    title: "Campus Food Pantry",
    bucket: "Money, Food, & Housing",
    description: "Free groceries and food support for students.",
    tags: ["Free", "Food Support"],
    link: "https://www.northwestern.edu/studentaffairs/get-assistance/support.html"
  },
  {
    id: "emergency-grant",
    title: "Emergency Financial Aid",
    bucket: "Money, Food, & Housing",
    description: "Short-term financial assistance for unexpected hardship.",
    tags: ["Confidential", "Financial Support"],
    link: "https://www.northwestern.edu/studentaffairs/get-assistance/emergency-aid.html"
  },
  {
    id: "financial-aid-office",
    title: "Financial Aid Office",
    bucket: "Money, Food, & Housing",
    description: "Questions about loans, grants, scholarships, and aid packages.",
    tags: ["Financial Support", "Appointment"],
    link: "https://www.northwestern.edu/sfs/"
  },
  {
    id: "housing-services",
    title: "Housing Services",
    bucket: "Money, Food, & Housing",
    description: "Find on-campus housing or off-campus apartment resources.",
    tags: ["Housing", "In-person"],
    link: "https://www.northwestern.edu/residential-services/"
  },
  {
    id: "meal-plans",
    title: "Dining & Meal Plans",
    bucket: "Money, Food, & Housing",
    description: "Manage your meal plan and explore dining hall options.",
    tags: ["Food", "Online"],
    link: "https://www.northwestern.edu/norris/services/dining/"
  },
  {
    id: "wildcard-office",
    title: "WildCARD Office",
    bucket: "Money, Food, & Housing",
    description: "Add dining dollars, get a new ID, or manage your campus card.",
    tags: ["In-person", "Campus Services"],
    link: "https://www.northwestern.edu/wildcard/"
  },
  {
    id: "student-employment",
    title: "Student Employment Office",
    bucket: "Money, Food, & Housing",
    description: "Find on-campus jobs and work-study opportunities.",
    tags: ["Job Search", "Work-Study"],
    link: "https://www.northwestern.edu/studentemployment/"
  },

  // Community & Student Life
  {
    id: "wildcat-connection",
    title: "Wildcat Connection",
    bucket: "Community & Student Life",
    description: "Find and join student organizations.",
    tags: ["Student Orgs", "Community"],
    link: "https://northwestern.campuslabs.com/engage/"
  },
  {
    id: "norris-center",
    title: "Norris University Center",
    bucket: "Community & Student Life",
    description: "Hub for events, dining, and student organization spaces.",
    tags: ["In-person", "Campus Hub"],
    link: "https://www.northwestern.edu/norris/"
  },
  {
    id: "multicultural-center",
    title: "Multicultural Student Affairs",
    bucket: "Community & Student Life",
    description: "Support and programming for underrepresented student communities.",
    tags: ["Community", "Support"],
    link: "https://www.northwestern.edu/msa/"
  },
  {
    id: "greek-life",
    title: "Greek Life",
    bucket: "Community & Student Life",
    description: "Information on fraternities, sororities, and recruitment.",
    tags: ["Student Orgs", "Community"],
    link: "https://www.northwestern.edu/fraternity-sorority-life/"
  },
  {
    id: "religious-life",
    title: "Religious & Spiritual Life",
    bucket: "Community & Student Life",
    description: "Connect with faith-based communities and chaplains.",
    tags: ["Community", "Support"],
    link: "https://www.northwestern.edu/religious-life/"
  },
  {
    id: "intercampus-shuttle",
    title: "Intercampus Shuttle",
    bucket: "Community & Student Life",
    description: "Free transportation between Evanston and Chicago campuses.",
    tags: ["Free", "Transportation"],
    link: "https://www.northwestern.edu/transportation-parking/"
  },
  {
    id: "wild-wildcat-welcome",
    title: "Wildcat Welcome (Orientation)",
    bucket: "Community & Student Life",
    description: "New student orientation programs and resources.",
    tags: ["New Students", "Events"],
    link: "https://www.northwestern.edu/wildcat-welcome/"
  },

  // Spaces & Facilities
  {
    id: "study-rooms",
    title: "Reservable Study Rooms",
    bucket: "Spaces & Facilities",
    description: "Book group or quiet study spaces on campus.",
    tags: ["In-person", "Reservation"],
    link: "https://www.library.northwestern.edu/visit/study-spaces.html"
  },
  {
    id: "main-library",
    title: "Main University Library",
    bucket: "Spaces & Facilities",
    description: "Access books, research databases, and librarian support.",
    tags: ["In-person", "Research"],
    link: "https://www.library.northwestern.edu/"
  },
  {
    id: "mudd-library",
    title: "Mudd Library (24/7 Study)",
    bucket: "Spaces & Facilities",
    description: "Science and engineering library open around the clock.",
    tags: ["24/7", "STEM", "Study Space"],
    link: "https://www.library.northwestern.edu/"
  },
  {
    id: "makerspace",
    title: "Segal Design Institute Makerspace",
    bucket: "Spaces & Facilities",
    description: "3D printers, laser cutters, and prototyping tools.",
    tags: ["In-person", "Workshop"],
    link: "https://segal.northwestern.edu/"
  },
  {
    id: "music-practice",
    title: "Music Practice Rooms",
    bucket: "Spaces & Facilities",
    description: "Reservable practice spaces with pianos and instruments.",
    tags: ["Reservation", "Music"],
    link: "https://www.music.northwestern.edu/"
  },
  {
    id: "meditation-rooms",
    title: "Meditation & Prayer Spaces",
    bucket: "Spaces & Facilities",
    description: "Quiet spaces across campus for reflection and prayer.",
    tags: ["Quiet Space", "Wellness"],
    link: "https://www.northwestern.edu/religious-life/"
  },
  {
    id: "parking",
    title: "Parking & Transportation",
    bucket: "Spaces & Facilities",
    description: "Get parking permits and learn about campus transportation options.",
    tags: ["Transportation", "Parking"],
    link: "https://www.northwestern.edu/transportation-parking/"
  }
];

export const buckets = [
  "Succeed in Classes",
  "Career & Internships",
  "Health & Wellbeing",
  "Safety",
  "Tech & Software",
  "Money, Food, & Housing",
  "Community & Student Life",
  "Spaces & Facilities"
];

// SVG Icon components for each bucket
export const bucketIcons: Record<string, string> = {
  "Succeed in Classes": "academic",
  "Career & Internships": "career",
  "Health & Wellbeing": "health",
  "Safety": "safety",
  "Tech & Software": "tech",
  "Money, Food, & Housing": "money",
  "Community & Student Life": "community",
  "Spaces & Facilities": "spaces"
};
