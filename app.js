

// Initial Mock Data Database
const DEFAULT_STUDENTS = [
  {
    roll: "CSVTU101",
    name: "Aarav Verma",
    dob: "2004-05-15",
    course: "B.Tech (CSE)",
    batch: "2023-2027",
    enrollment: "ENR1019283",
    currentSem: "1",
    marks: {
      "1": [
        { code: "CS101", name: "Mathematics I", marks: 85, max: 100 },
        { code: "CS102", name: "Physics", marks: 78, max: 100 },
        { code: "CS103", name: "Programming in C", marks: 92, max: 100 },
        { code: "CS104", name: "Engineering Graphics", marks: 70, max: 100 },
        { code: "CS105", name: "Basic Electrical", marks: 88, max: 100 }
      ],
      "2": [
        { code: "CS201", name: "Mathematics II", marks: 80, max: 100 },
        { code: "CS202", name: "Chemistry", marks: 82, max: 100 },
        { code: "CS203", name: "Data Structures", marks: 89, max: 100 },
        { code: "CS204", name: "Digital Logic", marks: 85, max: 100 },
        { code: "CS205", name: "Communication Skills", marks: 90, max: 100 }
      ],
      "3": [
        { code: "CS301", name: "Database Systems", marks: 88, max: 100 },
        { code: "CS302", name: "Operating Systems", marks: 84, max: 100 },
        { code: "CS303", name: "Computer Architecture", marks: 79, max: 100 },
        { code: "CS304", name: "Object Oriented OOPs", marks: 91, max: 100 },
        { code: "CS305", name: "Discrete Structures", marks: 85, max: 100 }
      ],
      "4": [
        { code: "CS401", name: "Software Engineering", marks: 92, max: 100 },
        { code: "CS402", name: "Computer Networks", marks: 87, max: 100 },
        { code: "CS403", name: "Theory of Computation", marks: 76, max: 100 },
        { code: "CS404", name: "Analysis of Algorithms", marks: 83, max: 100 },
        { code: "CS405", name: "Web Technologies", marks: 95, max: 100 }
      ],
      "5": [
        { code: "CS501", name: "Formal Languages & Automata", marks: 81, max: 100 },
        { code: "CS502", name: "Compiler Design", marks: 86, max: 100 },
        { code: "CS503", name: "Artificial Intelligence", marks: 90, max: 100 },
        { code: "CS504", name: "Software Testing", marks: 88, max: 100 },
        { code: "CS505", name: "Computer Graphics", marks: 85, max: 100 }
      ],
      "6": [
        { code: "CS601", name: "Machine Learning", marks: 89, max: 100 },
        { code: "CS602", name: "Information Security", marks: 82, max: 100 },
        { code: "CS603", name: "Cloud Computing", marks: 91, max: 100 },
        { code: "CS604", name: "Data Mining", marks: 84, max: 100 },
        { code: "CS605", name: "Professional Elective I", marks: 88, max: 100 }
      ],
      "7": [
        { code: "CS701", name: "Internet of Things", marks: 90, max: 100 },
        { code: "CS702", name: "Big Data Analytics", marks: 92, max: 100 },
        { code: "CS703", name: "Mobile Computing", marks: 85, max: 100 },
        { code: "CS704", name: "Major Project I", marks: 95, max: 100 },
        { code: "CS705", name: "Professional Elective II", marks: 87, max: 100 }
      ],
      "8": [
        { code: "CS801", name: "Cyber Security & Laws", marks: 93, max: 100 },
        { code: "CS802", name: "Soft Computing", marks: 89, max: 100 },
        { code: "CS803", name: "Major Project II / Seminar", marks: 98, max: 100 },
        { code: "CS804", name: "Industrial Training", marks: 96, max: 100 },
        { code: "CS805", name: "Open Elective", marks: 90, max: 100 }
      ]
    }
  },
  {
    roll: "CSVTU102",
    name: "Priya Sharma",
    dob: "2003-11-22",
    course: "B.Tech (ET&T)",
    batch: "2023-2027",
    enrollment: "ENR1019284",
    currentSem: "2",
    marks: {
      "1": [
        { code: "CS101", name: "Mathematics I", marks: 90, max: 100 },
        { code: "CS102", name: "Physics", marks: 85, max: 100 },
        { code: "CS103", name: "Programming in C", marks: 88, max: 100 },
        { code: "CS104", name: "Engineering Graphics", marks: 80, max: 100 },
        { code: "CS105", name: "Basic Electrical", marks: 75, max: 100 }
      ],
      "2": [
        { code: "CS201", name: "Mathematics II", marks: 92, max: 100 },
        { code: "CS202", name: "Chemistry", marks: 88, max: 100 },
        { code: "CS203", name: "Data Structures", marks: 91, max: 100 },
        { code: "CS204", name: "Digital Logic", marks: 84, max: 100 },
        { code: "CS205", name: "Communication Skills", marks: 93, max: 100 }
      ]
    }
  },
  {
    roll: "CSVTU103",
    name: "Devendra Patel",
    dob: "2004-08-10",
    course: "B.Tech (Civil)",
    batch: "2023-2027",
    enrollment: "ENR1019285",
    currentSem: "1",
    marks: {
      "1": [
        { code: "CS101", name: "Mathematics I", marks: 60, max: 100 },
        { code: "CS102", name: "Physics", marks: 55, max: 100 },
        { code: "CS103", name: "Programming in C", marks: 68, max: 100 },
        { code: "CS104", name: "Engineering Graphics", marks: 72, max: 100 },
        { code: "CS105", name: "Basic Electrical", marks: 58, max: 100 }
      ]
    }
  },
  {
    roll: "CSVTU104",
    name: "Aditi Rao",
    dob: "2004-12-05",
    course: "B.Tech (CSE)",
    batch: "2023-2027",
    enrollment: "ENR1019286",
    currentSem: "1",
    marks: {
      "1": [
        { code: "CS101", name: "Mathematics I", marks: 32, max: 100 },
        { code: "CS102", name: "Physics", marks: 85, max: 100 },
        { code: "CS103", name: "Programming in C", marks: 35, max: 100 },
        { code: "CS104", name: "Engineering Graphics", marks: 77, max: 100 },
        { code: "CS105", name: "Basic Electrical", marks: 45, max: 100 }
      ],
      "2": [
        { code: "CS201", name: "Mathematics II", marks: 68, max: 100 },
        { code: "CS202", name: "Chemistry", marks: 30, max: 100 },
        { code: "CS203", name: "Data Structures", marks: 75, max: 100 },
        { code: "CS204", name: "Digital Logic", marks: 82, max: 100 },
        { code: "CS205", name: "Communication Skills", marks: 91, max: 100 }
      ]
    }
  }
];

const DEFAULT_SUBJECTS = {
  "1": [
    { code: "CS101", name: "Mathematics I" },
    { code: "CS102", name: "Physics" },
    { code: "CS103", name: "Programming in C" },
    { code: "CS104", name: "Engineering Graphics" },
    { code: "CS105", name: "Basic Electrical" }
  ],
  "2": [
    { code: "CS201", name: "Mathematics II" },
    { code: "CS202", name: "Chemistry" },
    { code: "CS203", name: "Data Structures" },
    { code: "CS204", name: "Digital Logic" },
    { code: "CS205", name: "Communication Skills" }
  ],
  "3": [
    { code: "CS301", name: "Database Systems" },
    { code: "CS302", name: "Operating Systems" },
    { code: "CS303", name: "Computer Architecture" },
    { code: "CS304", name: "Object Oriented OOPs" },
    { code: "CS305", name: "Discrete Structures" }
  ],
  "4": [
    { code: "CS401", name: "Software Engineering" },
    { code: "CS402", name: "Computer Networks" },
    { code: "CS403", name: "Theory of Computation" },
    { code: "CS404", name: "Analysis of Algorithms" },
    { code: "CS405", name: "Web Technologies" }
  ],
  "5": [
    { code: "CS501", name: "Formal Languages & Automata" },
    { code: "CS502", name: "Compiler Design" },
    { code: "CS503", name: "Artificial Intelligence" },
    { code: "CS504", name: "Software Testing" },
    { code: "CS505", name: "Computer Graphics" }
  ],
  "6": [
    { code: "CS601", name: "Machine Learning" },
    { code: "CS602", name: "Information Security" },
    { code: "CS603", name: "Cloud Computing" },
    { code: "CS604", name: "Data Mining" },
    { code: "CS605", name: "Professional Elective I" }
  ],
  "7": [
    { code: "CS701", name: "Internet of Things" },
    { code: "CS702", name: "Big Data Analytics" },
    { code: "CS703", name: "Mobile Computing" },
    { code: "CS704", name: "Major Project I" },
    { code: "CS705", name: "Professional Elective II" }
  ],
  "8": [
    { code: "CS801", name: "Cyber Security & Laws" },
    { code: "CS802", name: "Soft Computing" },
    { code: "CS803", name: "Major Project II / Seminar" },
    { code: "CS804", name: "Industrial Training" },
    { code: "CS805", name: "Open Elective" }
  ]
};

// State Variables
let students = [];
let currentLoggedInStudent = null;
let currentTab = "student";

// Helper function to generate mock students
function generateExtraStudents() {
  const firstNames = ["Amit", "Rahul", "Sanjay", "Anjali", "Neha", "Rohit", "Vijay", "Deepak", "Rajesh", "Pooja", "Vikram", "Sunita", "Arjun", "Karan", "Divya", "Suresh", "Ramesh", "Kiran", "Meena", "Aalok"];
  const lastNames = ["Kumar", "Sharma", "Singh", "Patel", "Verma", "Gupta", "Joshi", "Yadav", "Mishra", "Trivedi", "Soni", "Dewangan", "Sahu", "Rao", "Nair", "Das", "Sen", "Choudhary", "Reddy", "Mehta"];
  const courses = ["B.Tech (CSE)", "B.Tech (ET&T)", "B.Tech (Civil)", "B.Tech (Mech)"];
  
  const generated = [];
  let rollNum = 105;
  
  for (let sem = 1; sem <= 8; sem++) {
    const semKey = String(sem);
    
    for (const course of courses) {
      // Determine a unique, randomized fail count for this specific branch + semester combo.
      // Instead of exactly 40 (20%), we randomize it between 25 and 55 failures (12.5% to 27.5%).
      // This ensures the average across the entire dataset remains around 20%, but varies per section.
      const failTargetCount = Math.floor(Math.random() * 31) + 25; // Random number between 25 and 55
      
      // Determine which random indices within the 200 students will fail
      const failIndices = new Set();
      while (failIndices.size < failTargetCount) {
        const randomIdx = Math.floor(Math.random() * 200) + 1; // 1 to 200
        failIndices.add(randomIdx);
      }
      
      for (let count = 1; count <= 200; count++) {
        const roll = `CSVTU${rollNum}`;
        const name = `${firstNames[rollNum % firstNames.length]} ${lastNames[(rollNum + 3) % lastNames.length]}`;
        
        // Fail if the current index is in the randomized failure set
        const shouldFail = failIndices.has(count);
        
        const enrollment = `ENR2026${100000 + rollNum}`;
        
        // Set random DOB
        const year = 2003 + (rollNum % 3);
        const month = String((rollNum % 12) + 1).padStart(2, '0');
        const day = String((rollNum % 28) + 1).padStart(2, '0');
        const dob = `${year}-${month}-${day}`;
        
        // Populate marks for this active semester and preceding semesters
        const marksObj = {};
        for (let s = 1; s <= sem; s++) {
          const subjects = DEFAULT_SUBJECTS[String(s)] || [];
          marksObj[String(s)] = subjects.map((sub, sIdx) => {
            // Default: generate passing score (60 to 95)
            let marks = 60 + ((rollNum + sIdx) % 35); 
            
            // Only fail the student in their CURRENT active semester (s === sem), not preceding semesters
            // Also, only fail them in subject 1 (index 0) and subject 3 (index 2)
            if (shouldFail && s === sem && (sIdx === 0 || sIdx === 2)) {
              marks = 25 + ((rollNum + sIdx) % 14); // failed marks 25 to 38
            }
            
            return {
              code: sub.code,
              name: sub.name,
              marks: marks,
              max: 100
            };
          });
        }
        
        // Calculate batch year dynamically based on active semester
        // Semester 1-2 -> 2025-2029
        // Semester 3-4 -> 2024-2028
        // Semester 5-6 -> 2023-2027
        // Semester 7-8 -> 2022-2026
        let batchYear = "2023-2027";
        if (sem === 1 || sem === 2) batchYear = "2025-2029";
        else if (sem === 3 || sem === 4) batchYear = "2024-2028";
        else if (sem === 5 || sem === 6) batchYear = "2023-2027";
        else if (sem === 7 || sem === 8) batchYear = "2022-2026";

        generated.push({
          roll,
          name,
          dob,
          course,
          batch: batchYear,
          enrollment,
          currentSem: semKey,
          marks: marksObj
        });
        
        rollNum++;
      }
    }
  }
  
  return generated;
}

// Initialize Database from Local Storage or default
function initDatabase() {
  // Force clear to solve cache persistence issues
  if (!localStorage.getItem("csvtu_reset_v11")) {
    localStorage.clear();
    localStorage.setItem("csvtu_reset_v11", "true");
  }
  
  const stored = localStorage.getItem("csvtu_students");
  if (stored) {
    students = JSON.parse(stored);
  } else {
    // Generate extra records and merge them
    const extra = generateExtraStudents();
    students = [...DEFAULT_STUDENTS, ...extra];
    localStorage.setItem("csvtu_students", JSON.stringify(students));
  }
}

// UI Tabs management for Login screen
function switchTab(tab) {
  currentTab = tab;
  document.getElementById("tab-student").classList.toggle("active", tab === "student");
  document.getElementById("tab-admin").classList.toggle("active", tab === "admin");
  
  document.getElementById("student-login-form").style.display = tab === "student" ? "block" : "none";
  document.getElementById("admin-login-form").style.display = tab === "admin" ? "block" : "none";
}

// Authentication Logic
function handleLogin(event, role) {
  event.preventDefault();
  
  if (role === "student") {
    const roll = document.getElementById("student-roll").value.trim().toUpperCase();
    const password = document.getElementById("student-password").value;
    
    // Shared student password check
    if (password !== "student123") {
      alert("Invalid student password. Hint: Use student123");
      return;
    }
    
    const student = students.find(s => s.roll === roll);
    if (student) {
      currentLoggedInStudent = student;
      showScreen("student-screen");
      loadStudentProfile();
      loadStudentMarks();
    } else {
      alert(`Roll number "${roll}" not found in our database.`);
    }
  } else if (role === "admin") {
    const user = document.getElementById("admin-user").value;
    const pass = document.getElementById("admin-pass").value;
    
    // Simplistic staff authentication for demo purposes
    if (user === "admin" && pass === "admin123") {
      showScreen("admin-screen");
      loadAdminDashboard();
    } else {
      alert("Invalid Admin Username or Password. Hint: admin / admin123");
    }
  }
}

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
}

function logout() {
  currentLoggedInStudent = null;
  // Clear credential forms
  document.getElementById("student-login-form").reset();
  document.getElementById("admin-login-form").reset();
  showScreen("auth-screen");
}

// Helper: Calculate Grade based on Marks
function calculateGrade(marks) {
  if (marks >= 90) return { grade: "A+", points: 10, status: "Pass" };
  if (marks >= 80) return { grade: "A", points: 9, status: "Pass" };
  if (marks >= 70) return { grade: "B", points: 8, status: "Pass" };
  if (marks >= 60) return { grade: "C", points: 7, status: "Pass" };
  if (marks >= 50) return { grade: "D", points: 6, status: "Pass" };
  if (marks >= 40) return { grade: "E", points: 5, status: "Pass" };
  return { grade: "F", points: 0, status: "Fail" };
}

// Helper: Calculate Semester SGPA and CGPA
function calculatePerformance(student, targetSem) {
  const semMarks = student.marks[targetSem] || [];
  if (semMarks.length === 0) return { sgpa: "0.00", totalScored: 0, totalMax: 0 };
  
  let totalPoints = 0;
  let totalScored = 0;
  let totalMax = 0;
  
  semMarks.forEach(s => {
    const evaluation = calculateGrade(s.marks);
    totalPoints += evaluation.points;
    totalScored += s.marks;
    totalMax += s.max;
  });
  
  const sgpa = (totalPoints / semMarks.length).toFixed(2);
  
  // Calculate CGPA across all semesters
  let grandTotalPoints = 0;
  let totalSemestersCount = 0;
  
  Object.keys(student.marks).forEach(semKey => {
    const list = student.marks[semKey] || [];
    if (list.length > 0) {
      let semPointsSum = 0;
      list.forEach(m => {
        semPointsSum += calculateGrade(m.marks).points;
      });
      grandTotalPoints += (semPointsSum / list.length);
      totalSemestersCount++;
    }
  });
  
  const cgpa = totalSemestersCount > 0 ? (grandTotalPoints / totalSemestersCount).toFixed(2) : "0.00";
  
  return { sgpa, cgpa, totalScored, totalMax };
}

// Student Portal Features
function loadStudentProfile() {
  if (!currentLoggedInStudent) return;
  const s = currentLoggedInStudent;
  
  document.getElementById("student-welcome-name").textContent = `Welcome, ${s.name}`;
  document.getElementById("profile-name").textContent = s.name;
  document.getElementById("profile-roll").textContent = `Roll No: ${s.roll}`;
  document.getElementById("profile-course").textContent = s.course;
  document.getElementById("profile-batch").textContent = s.batch || "2023-2027";
  document.getElementById("profile-enroll").textContent = s.enrollment;
  
  // Avatar Initials
  const initials = s.name.split(" ").map(w => w[0]).join("").substring(0, 2).toUpperCase();
  document.getElementById("student-avatar-initials").textContent = initials;
  
  // Populate Semester dropdown filter to current semester or available Semesters
  const filterSelect = document.getElementById("sem-filter");
  filterSelect.innerHTML = "";
  
  // Generate option fields for semesters that have marks
  const semestersWithMarks = Object.keys(s.marks).sort((a,b) => parseInt(a) - parseInt(b));
  if (semestersWithMarks.length === 0) {
    filterSelect.innerHTML = `<option value="1">Semester I</option>`;
  } else {
    semestersWithMarks.forEach(sem => {
      filterSelect.innerHTML += `<option value="${sem}">Semester ${getRomanNumeral(sem)}</option>`;
    });
  }
}

function loadStudentMarks() {
  if (!currentLoggedInStudent) return;
  const s = currentLoggedInStudent;
  const activeSem = document.getElementById("sem-filter").value;
  
  const subjects = s.marks[activeSem] || [];
  const tbody = document.getElementById("student-marks-tbody");
  tbody.innerHTML = "";
  
  if (subjects.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color: var(--text-muted);">No marks published for Semester ${getRomanNumeral(activeSem)} yet.</td></tr>`;
    document.getElementById("stat-sgpa").textContent = "N/A";
    document.getElementById("stat-cgpa").textContent = "N/A";
    document.getElementById("stat-total-marks").textContent = "N/A";
    return;
  }
  
  subjects.forEach(sub => {
    const eval = calculateGrade(sub.marks);
    const badgeClass = eval.status === "Pass" ? "badge-success" : "badge-danger";
    
    tbody.innerHTML += `
      <tr>
        <td><code>${sub.code}</code></td>
        <td>${sub.name}</td>
        <td><strong>${sub.marks}</strong></td>
        <td>${sub.max}</td>
        <td><strong style="color: ${eval.grade === 'F' ? 'var(--danger)' : 'var(--primary)'}">${eval.grade}</strong></td>
        <td><span class="badge ${badgeClass}">${eval.status}</span></td>
      </tr>
    `;
  });
  
  const performance = calculatePerformance(s, activeSem);
  document.getElementById("stat-sgpa").textContent = performance.sgpa;
  document.getElementById("stat-cgpa").textContent = performance.cgpa;
  document.getElementById("stat-total-marks").textContent = `${performance.totalScored} / ${performance.totalMax}`;
}

// Helper: roman numeral representations
function getRomanNumeral(sem) {
  const mapping = { "1": "I", "2": "II", "3": "III", "4": "IV", "5": "V", "6": "VI", "7": "VII", "8": "VIII" };
  return mapping[sem] || sem;
}

// Admin Portal Features
function loadAdminDashboard() {
  const container = document.getElementById("semesters-admin-sections");
  container.innerHTML = "";
  
  if (students.length === 0) {
    container.innerHTML = `<div class="glass-panel" style="text-align: center; color: var(--text-muted); padding: 2rem;">No student records found. Add one to get started!</div>`;
    return;
  }
  
  // Get active branch filter option
  const activeBranch = document.getElementById("admin-branch-filter")?.value || "B.Tech (CSE)";
  
  // Filter students belonging to this branch
  const branchStudents = students.filter(s => s.course === activeBranch);
  
  // Create sections for Semesters 1 to 8
  for (let semNum = 1; semNum <= 8; semNum++) {
    const semKey = String(semNum);
    
    // Filter students belonging to this semester within this branch
    const semStudents = branchStudents.filter(s => s.currentSem === semKey);
    
    // Count passes and fails in this semester
    let passCount = 0;
    let failCount = 0;
    
    semStudents.forEach(s => {
      const activeSemMarks = s.marks[semKey] || [];
      const hasFail = activeSemMarks.some(sub => calculateGrade(sub.marks).grade === "F");
      if (hasFail) {
        failCount++;
      } else {
        passCount++;
      }
    });

    // Main section builder
    let sectionHtml = `
      <div class="glass-panel" style="margin-bottom: 2rem; padding: 15px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid var(--border-color); padding-bottom: 10px; margin-bottom: 15px;">
          <h3 style="color: var(--primary);">Semester ${getRomanNumeral(semKey)} Results</h3>
          <span style="font-size: 0.85rem; color: var(--text-muted); font-weight: bold;">
            Total Enrolled: ${semStudents.length} | 
            <span style="color: var(--success);">Passed: ${passCount}</span> | 
            <span style="color: var(--danger);">Failed/Reappear: ${failCount}</span>
          </span>
        </div>
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>Roll Number</th>
                <th>Student Name</th>
                <th>Course</th>
                <th>SGPA</th>
                <th>CGPA</th>
                <th>Status</th>
                <th style="text-align: right; padding-right: 2rem;">Actions</th>
              </tr>
            </thead>
            <tbody>
    `;

    if (semStudents.length === 0) {
      sectionHtml += `
        <tr>
          <td colspan="7" style="text-align: center; color: var(--text-muted); padding: 1.5rem;">
            No student records found in Semester ${getRomanNumeral(semKey)}.
          </td>
        </tr>
      `;
    } else {
      semStudents.forEach(s => {
        const performance = calculatePerformance(s, semKey);
        
        let overallStatus = "Pass";
        const activeSemMarks = s.marks[semKey] || [];
        const hasFail = activeSemMarks.some(sub => calculateGrade(sub.marks).grade === "F");
        if (hasFail) {
          overallStatus = "Fail / Reappear";
        }
        
        const statusBadgeClass = overallStatus === "Pass" ? "badge-success" : "badge-danger";
        
        sectionHtml += `
          <tr style="${overallStatus !== 'Pass' ? 'background-color: rgba(220, 38, 38, 0.05);' : ''}">
            <td><code>${s.roll}</code></td>
            <td><strong>${s.name}</strong></td>
            <td>${s.course}</td>
            <td><span class="badge badge-success">${performance.sgpa}</span></td>
            <td><span class="badge badge-success">${performance.cgpa}</span></td>
            <td><span class="badge ${statusBadgeClass}">${overallStatus}</span></td>
            <td style="text-align: right; padding-right: 2rem;">
              <button class="icon-btn" onclick="openStudentModal('${s.roll}')" title="Edit Student Marks">
                ✏️
              </button>
              <button class="icon-btn" onclick="deleteStudent('${s.roll}')" style="margin-left: 0.5rem;" title="Delete Record">
                🗑️
              </button>
            </td>
          </tr>
        `;
      });
    }

    sectionHtml += `
            </tbody>
          </table>
        </div>
      </div>
    `;
    
    container.innerHTML += sectionHtml;
  }
}

function deleteStudent(roll) {
  if (confirm(`Are you sure you want to delete all academic records for Student Roll: ${roll}?`)) {
    students = students.filter(s => s.roll !== roll);
    localStorage.setItem("csvtu_students", JSON.stringify(students));
    loadAdminDashboard();
  }
}

// Modals: Add / Edit Records logic
function openStudentModal(editRoll = null) {
  const modal = document.getElementById("student-modal");
  const form = document.getElementById("student-form");
  form.reset();
  
  const modalTitle = document.getElementById("modal-title");
  const origRollInput = document.getElementById("edit-original-roll");
  
  if (editRoll) {
    modalTitle.textContent = "Edit Student Record & Marks";
    const student = students.find(s => s.roll === editRoll);
    origRollInput.value = editRoll;
    
    document.getElementById("modal-roll").value = student.roll;
    document.getElementById("modal-name").value = student.name;
    document.getElementById("modal-dob").value = student.dob;
    document.getElementById("modal-course").value = student.course;
    document.getElementById("modal-enroll").value = student.enrollment;
    document.getElementById("modal-sem").value = student.currentSem;
    
    renderModalSubjects(student.currentSem, student);
  } else {
    modalTitle.textContent = "Add Student Record";
    origRollInput.value = "";
    document.getElementById("modal-sem").value = "1";
    renderModalSubjects("1");
  }
  
  // Event listener to dynamically render subjects list if semester selector changes inside modal
  document.getElementById("modal-sem").onchange = function(e) {
    const selectedSem = e.target.value;
    let existingStudent = null;
    if (origRollInput.value) {
      existingStudent = students.find(s => s.roll === origRollInput.value);
    }
    renderModalSubjects(selectedSem, existingStudent);
  };
  
  modal.classList.add("active");
}

function closeStudentModal() {
  document.getElementById("student-modal").classList.remove("active");
}

function renderModalSubjects(semester, student = null) {
  const container = document.getElementById("subjects-container");
  container.innerHTML = "";
  
  const subjects = DEFAULT_SUBJECTS[semester] || [];
  
  subjects.forEach((sub, index) => {
    // If editing existing student who already has marks for this semester, grab that value
    let currentMark = 80; // default initial score
    if (student && student.marks[semester]) {
      const savedSubject = student.marks[semester].find(m => m.code === sub.code);
      if (savedSubject) {
        currentMark = savedSubject.marks;
      }
    }
    
    container.innerHTML += `
      <div class="subject-row-input">
        <div>
          <span style="font-size: 0.85rem; color: var(--text-muted);"><code>${sub.code}</code></span>
          <div style="font-size: 0.95rem; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${sub.name}</div>
          <input type="hidden" name="sub-code-${index}" value="${sub.code}">
          <input type="hidden" name="sub-name-${index}" value="${sub.name}">
        </div>
        <div>
          <label style="font-size:0.75rem; color: var(--text-muted); display:block;">Obtained</label>
          <input type="number" name="sub-marks-${index}" value="${currentMark}" min="0" max="100" style="padding: 0.4rem;" required>
        </div>
        <div>
          <label style="font-size:0.75rem; color: var(--text-muted); display:block;">Max</label>
          <input type="number" name="sub-max-${index}" value="100" min="0" max="100" style="padding: 0.4rem; background:rgba(0,0,0,0.1); cursor:not-allowed;" readonly>
        </div>
      </div>
    `;
  });
}

function saveStudent(event) {
  event.preventDefault();
  
  const originalRoll = document.getElementById("edit-original-roll").value;
  const roll = document.getElementById("modal-roll").value.trim().toUpperCase();
  const name = document.getElementById("modal-name").value.trim();
  const dob = document.getElementById("modal-dob").value;
  const course = document.getElementById("modal-course").value.trim();
  const enrollment = document.getElementById("modal-enroll").value.trim();
  const currentSem = document.getElementById("modal-sem").value;
  
  // Validate unique roll number if adding new or changing roll
  if (originalRoll !== roll) {
    const exists = students.some(s => s.roll === roll);
    if (exists) {
      alert("Error: A student with this Roll Number already exists in the system.");
      return;
    }
  }
  
  // Construct Marks object from dynamically rendered inputs
  const subjects = DEFAULT_SUBJECTS[currentSem] || [];
  const semMarksList = [];
  
  subjects.forEach((sub, index) => {
    const marksVal = parseInt(document.getElementsByName(`sub-marks-${index}`)[0].value) || 0;
    const maxVal = parseInt(document.getElementsByName(`sub-max-${index}`)[0].value) || 100;
    
    semMarksList.push({
      code: sub.code,
      name: sub.name,
      marks: marksVal,
      max: maxVal
    });
  });
  
  let studentObj;
  
  if (originalRoll) {
    // Edit flow
    studentObj = students.find(s => s.roll === originalRoll);
    studentObj.roll = roll;
    studentObj.name = name;
    studentObj.dob = dob;
    studentObj.course = course;
    studentObj.enrollment = enrollment;
    studentObj.currentSem = currentSem;
    
    // Update or add current semester marks, preserve other semesters
    studentObj.marks[currentSem] = semMarksList;
  } else {
    // Add flow
    studentObj = {
      roll,
      name,
      dob,
      course,
      batch: "2023-2027",
      enrollment,
      currentSem,
      marks: {
        [currentSem]: semMarksList
      }
    };
    students.push(studentObj);
  }
  
  localStorage.setItem("csvtu_students", JSON.stringify(students));
  closeStudentModal();
  loadAdminDashboard();
}

// On Window Load
window.addEventListener("DOMContentLoaded", () => {
  initDatabase();
});
