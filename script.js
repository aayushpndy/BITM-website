/* ============================================
   STUDYHUB - COMPLETE SCRIPT
   Enhanced with Admin Features, Notices, and EmailJS
   ============================================ */

// EMAILJS CONFIGURATION
const EMAILJS_SERVICE_ID = "service_your_service_id";
const EMAILJS_TEMPLATE_ID = "template_your_template_id";
const EMAILJS_PUBLIC_KEY = "your_public_key";
const ADMIN_EMAIL = "apchitwan75@gmail.com";

// Global Variables
let currentCourse = "";
let currentSemester = 0;

// ============================================
// THEME MANAGEMENT
// ============================================
function toggleTheme() {
  const body = document.body;
  const navbar = document.getElementById("navbar");
  const moonIcon = document.getElementById("moonIcon");
  const sunIcon = document.getElementById("sunIcon");

  if (body.classList.contains("light-mode")) {
    body.classList.remove("light-mode");
    body.classList.add("dark-mode");
    navbar.classList.remove("light-mode");
    navbar.classList.add("dark-mode");
    moonIcon.classList.add("hidden");
    sunIcon.classList.remove("hidden");
    localStorage.setItem("theme", "dark");
  } else {
    body.classList.remove("dark-mode");
    body.classList.add("light-mode");
    navbar.classList.remove("dark-mode");
    navbar.classList.add("light-mode");
    sunIcon.classList.add("hidden");
    moonIcon.classList.remove("hidden");
    localStorage.setItem("theme", "light");
  }
}

// Load saved theme on page load
if (localStorage.getItem("theme") === "dark") {
  const body = document.body;
  const navbar = document.getElementById("navbar");
  body.classList.remove("light-mode");
  body.classList.add("dark-mode");
  if (navbar) {
    navbar.classList.remove("light-mode");
    navbar.classList.add("dark-mode");
  }
}

// ============================================
// PAGE NAVIGATION
// ============================================
function showPage(pageName) {
  const pages = [
    "homePage",
    "coursesPage",
    "aboutPage",
    "contactPage",
    "semesterPage",
    "documentPage",
  ];

  pages.forEach(function (page) {
    const element = document.getElementById(page);
    if (element) {
      element.classList.add("hidden");
    }
  });

  const targetPage = document.getElementById(pageName + "Page");
  if (targetPage) {
    targetPage.classList.remove("hidden");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ============================================
// ADMIN LOGIN FUNCTIONS
// ============================================
function openAdminLogin() {
  const modal = document.getElementById("adminLoginModal");
  if (modal) {
    modal.classList.remove("hidden");
  }
}

function closeAdminLogin() {
  const modal = document.getElementById("adminLoginModal");
  if (modal) {
    modal.classList.add("hidden");
  }
}

function handleAdminLogin(event) {
  event.preventDefault();

  const adminId = document.getElementById("adminId").value;
  const adminPassword = document.getElementById("adminPassword").value;

  const CORRECT_ID = "aayushpandey";
  const CORRECT_PASSWORD = "admin123";

  if (adminId === CORRECT_ID && adminPassword === CORRECT_PASSWORD) {
    sessionStorage.setItem("adminLoggedIn", "true");
    window.location.href = "admin.html";
  } else {
    alert(
      "Invalid credentials. Please try again.\n\nDefault ID: aayushpandey\nPassword: admin123",
    );
  }
}

// Close modal when clicking outside
window.addEventListener("click", function (event) {
  const modal = document.getElementById("adminLoginModal");
  if (event.target === modal) {
    closeAdminLogin();
  }
});

// ============================================
// NOTICES MANAGEMENT
// ============================================
function loadNoticesDisplay() {
  const notices = JSON.parse(localStorage.getItem("adminNotices") || "[]");
  const marqueeContent = document.getElementById("marqueeContent");

  if (!marqueeContent) return;

  if (notices.length === 0) {
    marqueeContent.innerHTML = "";
    return;
  }

  notices.sort((a, b) => new Date(b.date) - new Date(a.date));

  // Update marquee with notice titles
  let marqueeHTML = "";
  notices.forEach((notice, index) => {
    marqueeHTML += `<div class="marquee-item">
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
      ${notice.title}
    </div>`;
  });
  marqueeHTML += marqueeHTML; // Duplicate for seamless loop
  marqueeContent.innerHTML = marqueeHTML;
}

// ============================================
// DOCUMENT LIBRARY
// ============================================
const documentLibrary = {
  // BCA SEMESTER 1
  "bca_1_Computer Fundamentals_notes":
    "path/to/your/pdf/bca_s1_computer_fundamentals_notes.pdf",
  "bca_1_Computer Fundamentals_questions":
    "path/to/your/pdf/bca_s1_computer_fundamentals_questions.pdf",
  "bca_1_Computer Fundamentals_syllabus":
    "path/to/your/pdf/bca_s1_computer_fundamentals_syllabus.pdf",

  "bca_1_Programming in C_notes":
    "path/to/your/pdf/bca_s1_c_programming_notes.pdf",
  "bca_1_Programming in C_questions":
    "path/to/your/pdf/bca_s1_c_programming_questions.pdf",
  "bca_1_Programming in C_syllabus":
    "path/to/your/pdf/bca_s1_c_programming_syllabus.pdf",

  // BITM SEMESTER 3
  "bitm_3_Network Administration_notes":
    "path/to/your/pdf/bitm_s3_network_notes.pdf",
  "bitm_3_Network Administration_questions":
    "path/to/your/pdf/bitm_s3_network_questions.pdf",
  "bitm_3_Network Administration_syllabus":
    "path/to/your/pdf/bitm_s3_network_syllabus.pdf",
};

// ============================================
// SEMESTER DATA
// ============================================
const semesterData = {
  bca: {
    name: "BCA - Bachelor of Computer Applications",
    semesters: {
      1: [
        "Computer Fundamentals",
        "Programming in C",
        "Mathematics I",
        "Digital Electronics",
        "English Communication",
      ],
      2: [
        "Data Structures",
        "Programming in C++",
        "Mathematics II",
        "Computer Organization",
        "Environmental Studies",
      ],
      3: [
        "Database Management Systems",
        "Object-Oriented Programming (Java)",
        "Operating Systems",
        "Software Engineering",
        "Discrete Mathematics",
      ],
      4: [
        "Web Technologies (HTML, CSS, JS)",
        "Python Programming",
        "Computer Networks",
        "Theory of Computation",
        "Numerical Methods",
      ],
      5: [
        "Linux & Shell Programming",
        "Computer Graphics",
        "PHP & MySQL",
        "Data Mining",
        "Compiler Design",
      ],
      6: [
        "Artificial Intelligence",
        "Mobile Application Development",
        "Cloud Computing",
        "Information Security",
        "Project Work I",
      ],
      7: [
        "Machine Learning",
        "Big Data Analytics",
        "Blockchain Technology",
        "DevOps",
        "Project Work II",
      ],
      8: [
        "Deep Learning",
        "Internet of Things (IoT)",
        "Cyber Security",
        "Quantum Computing",
        "Final Project & Internship",
      ],
    },
  },
  bitm: {
    name: "BITM - Bachelor of Information Technology Management",
    semesters: {
      1: [
        "Introduction to IT Management",
        "Foundation OF Business Management",
        "Mathematics",
        "C Programming",
      ],
      2: [
        "Digital logic",
        "Discrete Structure",
        "Business Communication",
        "Object-Oriented Programming with JAVA",
        "Organizational Behavior and HRM",
      ],
      3: [
        "Data Structures & Algorithms",
        "Network Administration",
        "Financial Management",
        "Software Engineering",
        "IT Project Management",
      ],
      4: [
        "System Analysis & Design",
        "E-Commerce",
        "Enterprise Resource Planning",
        "Mobile Application Development",
        "Business Intelligence",
      ],
      5: [
        "Cloud Computing",
        "IT Security Management",
        "Strategic Management",
        "Data Analytics",
        "Digital Marketing",
      ],
      6: [
        "Artificial Intelligence",
        "IT Governance",
        "Supply Chain Management",
        "Big Data Technologies",
        "Innovation Management",
      ],
      7: [
        "Blockchain Technology",
        "IT Service Management",
        "Business Process Management",
        "IoT Applications",
        "Capstone Project I",
      ],
      8: [
        "Digital Transformation",
        "IT Audit & Compliance",
        "Change Management",
        "Emerging Technologies",
        "Capstone Project II",
      ],
    },
  },
};

// ============================================
// SEMESTER PAGE FUNCTIONS
// ============================================
function showSemesterPage(course, semester) {
  currentCourse = course;
  currentSemester = semester;

  const semesterTitle = document.getElementById("semesterTitle");
  const semesterCourse = document.getElementById("semesterCourse");
  const semesterHeader = document.getElementById("semesterHeader");
  const subjectsContainer = document.getElementById("subjectsContainer");

  if (!subjectsContainer) return;

  semesterTitle.textContent = "Semester " + semester;
  semesterCourse.textContent = semesterData[course].name;

  if (course === "bitm") {
    semesterHeader.classList.add("bitm");
  } else {
    semesterHeader.classList.remove("bitm");
  }

  let subjects = semesterData[course].semesters[semester];

  // Apply custom subject names from Manage Subjects
  const customSubjects = JSON.parse(
    localStorage.getItem("customSubjects") || "{}",
  );
  const key = course.toUpperCase() + "_" + semester;
  if (customSubjects[key]) {
    subjects = customSubjects[key];
  }

  subjectsContainer.innerHTML = "";

  subjects.forEach(function (subject) {
    const subjectCard = document.createElement("div");
    subjectCard.className = "subject-card " + course;

    // Check if there are uploaded documents for this subject
    const documents = JSON.parse(
      localStorage.getItem("adminDocuments") || "[]",
    );
    const hasDocuments = documents.some(
      (doc) =>
        doc.course === course.toUpperCase() &&
        parseInt(doc.semester) === parseInt(semester) &&
        doc.subject === subject,
    );

    const documentBadge = hasDocuments
      ? '<span style="display: inline-block; background: #10b981; color: white; padding: 0.25rem 0.75rem; border-radius: 0.25rem; font-size: 0.75rem; font-weight: 600; margin-left: 0.5rem;">📤 Uploaded</span>'
      : "";

    subjectCard.innerHTML =
      '<h3 class="subject-name">' +
      subject +
      documentBadge +
      "</h3>" +
      '<div class="resource-buttons">' +
      '<button class="resource-btn notes">' +
      '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
      '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>' +
      "</svg>" +
      "Notes" +
      "</button>" +
      '<button class="resource-btn questions">' +
      '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
      '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>' +
      "</svg>" +
      "Question Papers" +
      "</button>" +
      '<button class="resource-btn syllabus">' +
      '<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
      '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>' +
      "</svg>" +
      "Syllabus" +
      "</button>" +
      "</div>";
    subjectsContainer.appendChild(subjectCard);
  });

  document.querySelectorAll(".resource-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      const subject = this.closest(".subject-card")
        .querySelector(".subject-name")
        .textContent.trim()
        .split("📤")[0]
        .trim();
      const resourceType = this.classList.contains("notes")
        ? "notes"
        : this.classList.contains("questions")
          ? "questions"
          : "syllabus";
      showDocument(currentCourse, currentSemester, subject, resourceType);
    });
  });

  showPage("semester");
}

// ============================================
// DOCUMENT VIEWER
// ============================================
function getUploadedDocument(course, semester, subject, resourceType) {
  const documents = JSON.parse(localStorage.getItem("adminDocuments") || "[]");

  for (let doc of documents) {
    if (
      doc.course === course.toUpperCase() &&
      parseInt(doc.semester) === parseInt(semester) &&
      doc.subject === subject &&
      doc.type === resourceType
    ) {
      return doc;
    }
  }
  return null;
}

function showDocument(course, semester, subject, resourceType) {
  document.getElementById("documentTitle").textContent = subject;
  document.getElementById("documentSubtitle").textContent =
    semesterData[course].name +
    " - Semester " +
    semester +
    " - " +
    resourceType.charAt(0).toUpperCase() +
    resourceType.slice(1);

  const documentContainer = document.getElementById("documentContainer");
  documentContainer.innerHTML = "";

  // First check for uploaded document
  const uploadedDoc = getUploadedDocument(
    course,
    semester,
    subject,
    resourceType,
  );
  if (uploadedDoc) {
    const fileExtension = uploadedDoc.fileName.split(".").pop().toLowerCase();

    if (fileExtension === "pdf") {
      documentContainer.innerHTML =
        '<embed src="' +
        uploadedDoc.fileData +
        '" type="application/pdf" class="pdf-embed">';
    } else if (["jpg", "jpeg", "png", "gif", "webp"].includes(fileExtension)) {
      documentContainer.innerHTML =
        '<img src="' +
        uploadedDoc.fileData +
        '" alt="' +
        subject +
        " " +
        resourceType +
        '" class="image-display">';
    } else {
      documentContainer.innerHTML =
        '<div class="no-document">' +
        '<svg class="no-document-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>' +
        "</svg>" +
        '<p class="no-document-text">' +
        uploadedDoc.fileName +
        "</p>" +
        '<a href="' +
        uploadedDoc.fileData +
        '" download="' +
        uploadedDoc.fileName +
        '" class="explore-btn" style="margin-top: 1rem;">Download File</a>' +
        "</div>";
    }
  } else {
    // Fall back to predefined library
    const documentKey =
      course + "_" + semester + "_" + subject + "_" + resourceType;
    const documentPath = documentLibrary[documentKey];

    if (documentPath) {
      const fileExtension = documentPath.split(".").pop().toLowerCase();

      if (fileExtension === "pdf") {
        documentContainer.innerHTML =
          '<embed src="' +
          documentPath +
          '" type="application/pdf" class="pdf-embed">';
      } else if (
        ["jpg", "jpeg", "png", "gif", "webp"].includes(fileExtension)
      ) {
        documentContainer.innerHTML =
          '<img src="' +
          documentPath +
          '" alt="' +
          subject +
          " " +
          resourceType +
          '" class="image-display">';
      } else {
        documentContainer.innerHTML =
          '<div class="no-document">' +
          '<svg class="no-document-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
          '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>' +
          "</svg>" +
          '<p class="no-document-text">Document Available for Download</p>' +
          '<a href="' +
          documentPath +
          '" download class="explore-btn" style="margin-top: 1rem;">Download File</a>' +
          "</div>";
      }
    } else {
      documentContainer.innerHTML =
        '<div class="no-document">' +
        '<svg class="no-document-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">' +
        '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>' +
        "</svg>" +
        '<p class="no-document-text">Document Not Available</p>' +
        '<p class="no-document-subtitle">This document will be uploaded soon. Please check back later.</p>' +
        "</div>";
    }
  }

  showPage("document");
}

function goBackToSemester() {
  showSemesterPage(currentCourse, currentSemester);
}

// ============================================
// CONTACT FORM WITH EMAILJS
// ============================================
function handleFormSubmit(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  // Save message to localStorage for admin panel
  const contacts = JSON.parse(localStorage.getItem("adminContacts") || "[]");
  contacts.push({
    id: Date.now(),
    name: name,
    email: email,
    message: message,
    date: new Date().toLocaleString(),
  });
  localStorage.setItem("adminContacts", JSON.stringify(contacts));

  // Try to send email via EmailJS (requires setup)
  if (EMAILJS_SERVICE_ID !== "service_your_service_id") {
    sendEmailViaEmailJS(name, email, message);
  } else {
    showContactSuccess();
  }
}

function sendEmailViaEmailJS(name, email, message) {
  const emailParams = {
    to_email: ADMIN_EMAIL,
    from_email: email,
    from_name: name,
    message: message,
    reply_to: email,
  };

  if (typeof emailjs !== "undefined") {
    emailjs
      .send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, emailParams)
      .then(function (response) {
        console.log("Email sent successfully");
        showContactSuccess();
      })
      .catch(function (error) {
        console.log("Email sending failed");
        showContactSuccess();
      });
  } else {
    showContactSuccess();
  }
}

function showContactSuccess() {
  const successMessage = document.getElementById("successMessage");
  if (successMessage) {
    successMessage.classList.add("show");
    document.getElementById("contactForm").reset();
    setTimeout(function () {
      successMessage.classList.remove("show");
    }, 5000);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

// ============================================
// INITIALIZATION
// ============================================
window.addEventListener("DOMContentLoaded", function () {
  // Show home page by default
  showPage("home");
  // Load and display notices in marquee
  loadNoticesDisplay();
});
