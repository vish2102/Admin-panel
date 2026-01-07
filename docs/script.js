(function($) {
  'use strict';

  if ($('.multiple-codes').length) {
    var code_type = '';
    var editorTextarea = $('.multiple-codes');
    for (var i = 0; i < editorTextarea.length; i++) {
      $(editorTextarea[i]).attr('id', 'code-' + i);
      CodeMirror.fromTextArea(document.getElementById('code-' + i), {
        mode: "javascript",
        theme: "dracula",
        lineNumbers: true,
        readOnly: true,
        maxHighlightLength: 0,
        workDelay: 0
      });
    }
  }

  if ($('.shell-mode').length) {
    var code_type = '';
    var shellEditor = $('.shell-mode');
    for (var i = 0; i < shellEditor.length; i++) {
      $(shellEditor[i]).attr('id', 'code-' + i);
      CodeMirror.fromTextArea(document.getElementById('code-' + i), {
        mode: "shell",
        theme: "dracula",
        readOnly: true,
        maxHighlightLength: 0,
        workDelay: 0
      });
    }
  }

  if ($('.demo-tabs').length) {      
    $('.demo-tabs').pwstabs({
      effect: 'none'
    });
  }

  // The function actually applying the offset
  function offsetAnchor() {
    if (location.hash.length !== 0) {
        // window.scrollTo(window.scrollX, window.scrollY - 140);
        $("html").animate({ scrollTop: $(location.hash).offset().top - 15 }, 300);
    }
  }
  
  // Captures click events of all <a> elements with href starting with #
  $(document).on('click', 'a[href^="#"]', function(event) {
      // Click events are captured before hashchanges. Timeout
      // causes offsetAnchor to be called after the page jump.
      window.setTimeout(function() {
      offsetAnchor();
      }, 0);
  });
  
  // Set the offset when entering page with hash present in the url
  window.setTimeout(offsetAnchor, 0);

    
})(jQuery);

// ============================================
// ACADEMIC DASHBOARD - MGM UNIVERSITY
// ============================================

/**
 * Show Dashboard section
 */
function showDashboard() {
  hideAllSections();
  const dashboardSection = document.getElementById('dashboardSection');
  if (dashboardSection) {
    dashboardSection.style.display = 'block';
    initCharts();
  }
}

/**
 * Show Teacher Management section
 */
function showTeacherManagement() {
  hideAllSections();
  const teacherSection = document.getElementById('teacherManagementSection');
  if (teacherSection) {
    teacherSection.style.display = 'block';
    initTeacherManagement();
  }
}

/**
 * Show Student Management section (placeholder)
 */
function showStudentManagement() {
  hideAllSections();
  alert('Student Management module coming soon!');
}

/**
 * Show Department Management section (placeholder)
 */
function showDepartmentManagement() {
  hideAllSections();
  alert('Department Management module coming soon!');
}

/**
 * Show Course Management section (placeholder)
 */
function showCourseManagement() {
  hideAllSections();
  alert('Course Management module coming soon!');
}

/**
 * Show IQAC Metrics section (placeholder)
 */
function showIQACMetrics() {
  hideAllSections();
  alert('IQAC Metrics module coming soon!');
}

/**
 * Show NAAC Documents section (placeholder)
 */
function showNAACDocuments() {
  hideAllSections();
  alert('NAAC Documents module coming soon!');
}

/**
 * Show Reports section (placeholder)
 */
function showReports() {
  hideAllSections();
  alert('Reports module coming soon!');
}

/**
 * Hide all main sections
 */
function hideAllSections() {
  const dashboardSection = document.getElementById('dashboardSection');
  const teacherSection = document.getElementById('teacherManagementSection');
  if (dashboardSection) dashboardSection.style.display = 'none';
  if (teacherSection) teacherSection.style.display = 'none';
}

/**
 * Initialize and render charts
 */
function initCharts() {
  // Chart.js is already loaded via vendor bundle
  if (typeof Chart !== 'undefined') {
    renderTeachersDeptChart();
    renderStudentsDeptChart();
  }
}

// Helper: convert hex color to rgba string
function hexToRgba(hex, alpha) {
  hex = hex.replace('#', '').trim();
  if (hex.length === 3) {
    hex = hex.split('').map(h => h + h).join('');
  }
  const bigint = parseInt(hex, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Read CSS tone variables and produce colors
function getToneColors() {
  const root = getComputedStyle(document.documentElement);
  const hex = (root.getPropertyValue('--tone') || '#6c5b9e').trim();
  const hexDark = (root.getPropertyValue('--tone-dark') || '#57467a').trim();
  return {
    bg: hexToRgba(hex, 0.75),
    hover: hexToRgba(hex, 0.95),
    border: hexDark
  };
}

/**
 * Render Teachers per Department chart
 */
function renderTeachersDeptChart() {
  const ctx = document.getElementById('teachersPerDept');
  if (!ctx) return;

  // Destroy existing chart if it exists
  if (window.teachersDeptChart) {
    window.teachersDeptChart.destroy();
  }

  window.teachersDeptChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Engineering', 'Science', 'Arts', 'Commerce', 'Law', 'Management', 'Medicine', 'Design'],
      datasets: [{
        label: 'Number of Teachers',
        data: [28, 22, 18, 15, 12, 14, 20, 17],
        backgroundColor: (function(){const c=getToneColors();return c.bg;})(),
        borderColor: (function(){const c=getToneColors();return c.border;})(),
        borderWidth: 1.5,
        hoverBackgroundColor: (function(){const c=getToneColors();return c.hover;})()
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: true,
          position: 'top'
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 30,
          grid: {
            color: 'rgba(0, 0, 0, 0.05)',
            drawBorder: false
          },
          ticks: {
            color: '#5a5a5a'
          }
        },
        x: {
          grid: {
            display: false,
            drawBorder: false
          },
          ticks: {
            color: '#5a5a5a'
          }
        }
      }
    }
  });
}

/**
 * Render Students per Department chart
 */
function renderStudentsDeptChart() {
  const ctx = document.getElementById('studentsPerDept');
  if (!ctx) return;

  // Destroy existing chart if it exists
  if (window.studentsDeptChart) {
    window.studentsDeptChart.destroy();
  }

  window.studentsDeptChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Engineering', 'Science', 'Arts', 'Commerce', 'Law', 'Management', 'Medicine', 'Design'],
      datasets: [{
        label: 'Number of Students',
        data: [680, 520, 450, 380, 220, 310, 420, 285],
        backgroundColor: (function(){const c=getToneColors();return c.bg;})(),
        borderColor: (function(){const c=getToneColors();return c.border;})(),
        borderWidth: 1.5,
        hoverBackgroundColor: (function(){const c=getToneColors();return c.hover;})()
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: true,
          position: 'top'
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 800,
          grid: {
            color: 'rgba(0, 0, 0, 0.05)',
            drawBorder: false
          },
          ticks: {
            color: '#5a5a5a'
          }
        },
        x: {
          grid: {
            display: false,
            drawBorder: false
          },
          ticks: {
            color: '#5a5a5a'
          }
        }
      }
    }
  });
}

// Initialize dashboard on page load
document.addEventListener('DOMContentLoaded', function() {
  showDashboard();
});

// ============================================
// TEACHER MANAGEMENT MODULE - MGM UNIVERSITY
// ============================================

// Data storage: Array to store teacher information
let teachers = [
  { id: 'T001', name: 'Dr. Rajesh Kumar', email: 'rajesh.kumar@mgm.edu', subject: 'Mathematics', phone: '9876543210' },
  { id: 'T002', name: 'Prof. Priya Sharma', email: 'priya.sharma@mgm.edu', subject: 'English', phone: '9876543211' },
  { id: 'T003', name: 'Dr. Amit Patel', email: 'amit.patel@mgm.edu', subject: 'Physics', phone: '9876543212' }
];

// Auto-increment for new teacher IDs
let nextTeacherId = 4;

/**
 * Initialize the Teacher Management module
 * Call this function when the page loads
 */
function initTeacherManagement() {
  console.log('Initializing Teacher Management...');
  renderTeacherTable();
  attachEventListeners();
  console.log('Teacher Management initialized. Total teachers:', teachers.length);
}

/**
 * Render the teacher table with current data
 */
function renderTeacherTable() {
  const tableBody = document.getElementById('teacherTableBody');
  if (!tableBody) return;

  tableBody.innerHTML = '';

  // Loop through teachers array and create table rows
  teachers.forEach((teacher) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${teacher.id}</td>
      <td>${teacher.name}</td>
      <td>${teacher.email}</td>
      <td><span class="badge badge-light-primary">${teacher.subject}</span></td>
      <td>${teacher.phone}</td>
      <td>
        <button class="btn btn-sm btn-warning me-2" onclick="editTeacher('${teacher.id}')">
          <i class="mdi mdi-pencil"></i> Edit
        </button>
        <button class="btn btn-sm btn-danger" onclick="deleteTeacher('${teacher.id}')">
          <i class="mdi mdi-delete"></i> Delete
        </button>
      </td>
    `;
    tableBody.appendChild(row);
  });

  // Update teacher count
  const countElement = document.getElementById('teacherCount');
  if (countElement) {
    countElement.textContent = teachers.length;
  }
}

/**
 * Validate teacher form input
 * @param {Object} formData - Teacher form data
 * @returns {Object} - Validation result with isValid and errors
 */
function validateTeacherForm(formData) {
  const errors = [];

  // Validate Name
  if (!formData.name || formData.name.trim() === '') {
    errors.push('Teacher name is required');
  } else if (formData.name.trim().length < 3) {
    errors.push('Teacher name must be at least 3 characters');
  }

  // Validate Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formData.email || !emailRegex.test(formData.email)) {
    errors.push('Valid email is required');
  }

  // Validate Subject
  if (!formData.subject || formData.subject.trim() === '') {
    errors.push('Subject is required');
  }

  // Validate Phone
  const phoneRegex = /^[0-9]{10}$/;
  if (!formData.phone || !phoneRegex.test(formData.phone)) {
    errors.push('Phone number must be 10 digits');
  }

  return {
    isValid: errors.length === 0,
    errors: errors
  };
}

/**
 * Add a new teacher to the array
 */
function addTeacher() {
  // Get form elements
  const nameInput = document.getElementById('teacherName');
  const emailInput = document.getElementById('teacherEmail');
  const subjectInput = document.getElementById('teacherSubject');
  const phoneInput = document.getElementById('teacherPhone');

  // Check if all elements exist
  if (!nameInput || !emailInput || !subjectInput || !phoneInput) {
    alert('Error: Form elements not found. Please refresh the page.');
    console.error('Form elements not found');
    return;
  }

  // Get form values
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const subject = subjectInput.value.trim();
  const phone = phoneInput.value.trim();

  const formData = { name, email, subject, phone };

  // Validate form
  const validation = validateTeacherForm(formData);
  if (!validation.isValid) {
    showValidationErrors(validation.errors);
    return;
  }

  // Create new teacher object
  const newTeacher = {
    id: 'T' + String(nextTeacherId).padStart(3, '0'),
    name: name,
    email: email,
    subject: subject,
    phone: phone
  };

  // Add to teachers array
  teachers.push(newTeacher);
  nextTeacherId++;

  // Reset form and hide it
  const addTeacherForm = document.getElementById('addTeacherForm');
  const formToggleBtn = document.getElementById('formToggleBtn');
  
  if (addTeacherForm) {
    addTeacherForm.reset();
    addTeacherForm.style.display = 'none';
  }
  
  if (formToggleBtn) {
    formToggleBtn.textContent = '+ Add New Teacher';
  }

  // Refresh table
  renderTeacherTable();

  // Show success message
  showSuccessMessage('Teacher added successfully!');
}

/**
 * Edit an existing teacher (opens modal)
 * @param {String} teacherId - ID of teacher to edit
 */
function editTeacher(teacherId) {
  const teacher = teachers.find(t => t.id === teacherId);
  if (!teacher) return;

  // Populate edit form with current values
  document.getElementById('editTeacherId').value = teacher.id;
  document.getElementById('editTeacherName').value = teacher.name;
  document.getElementById('editTeacherEmail').value = teacher.email;
  document.getElementById('editTeacherSubject').value = teacher.subject;
  document.getElementById('editTeacherPhone').value = teacher.phone;

  // Show modal
  const editModal = new bootstrap.Modal(document.getElementById('editTeacherModal'), {});
  editModal.show();
}

/**
 * Save edited teacher information
 */
function saveTeacherEdit() {
  const teacherId = document.getElementById('editTeacherId').value;
  const name = document.getElementById('editTeacherName').value;
  const email = document.getElementById('editTeacherEmail').value;
  const subject = document.getElementById('editTeacherSubject').value;
  const phone = document.getElementById('editTeacherPhone').value;

  const formData = { name, email, subject, phone };

  // Validate form
  const validation = validateTeacherForm(formData);
  if (!validation.isValid) {
    showValidationErrors(validation.errors);
    return;
  }

  // Find and update teacher
  const teacherIndex = teachers.findIndex(t => t.id === teacherId);
  if (teacherIndex !== -1) {
    teachers[teacherIndex] = {
      id: teacherId,
      name: name,
      email: email,
      subject: subject,
      phone: phone
    };
  }

  // Close modal
  bootstrap.Modal.getInstance(document.getElementById('editTeacherModal')).hide();

  // Refresh table
  renderTeacherTable();

  // Show success message
  showSuccessMessage('Teacher updated successfully!');
}

/**
 * Delete a teacher with confirmation
 * @param {String} teacherId - ID of teacher to delete
 */
function deleteTeacher(teacherId) {
  if (confirm('Are you sure you want to delete this teacher? This action cannot be undone.')) {
    // Find and remove teacher from array
    teachers = teachers.filter(t => t.id !== teacherId);

    // Refresh table
    renderTeacherTable();

    // Show success message
    showSuccessMessage('Teacher deleted successfully!');
  }
}

/**
 * Show validation error messages
 * @param {Array} errors - Array of error messages
 */
function showValidationErrors(errors) {
  let errorHtml = '<div class="alert alert-danger alert-dismissible fade show" role="alert">';
  errorHtml += '<strong>Validation Errors:</strong><ul style="margin-bottom: 0; margin-top: 8px;">';
  errors.forEach(error => {
    errorHtml += `<li>${error}</li>`;
  });
  errorHtml += '</ul><button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>';

  const alertContainer = document.getElementById('alertContainer');
  if (alertContainer) {
    alertContainer.innerHTML = errorHtml;
  }
}

/**
 * Show success message
 * @param {String} message - Success message to display
 */
function showSuccessMessage(message) {
  const alertContainer = document.getElementById('alertContainer');
  if (alertContainer) {
    const successHtml = `<div class="alert alert-success alert-dismissible fade show" role="alert">
      <strong>Success!</strong> ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>`;
    alertContainer.innerHTML = successHtml;

    // Auto-dismiss after 3 seconds
    setTimeout(() => {
      const alert = document.querySelector('.alert');
      if (alert) {
        alert.remove();
      }
    }, 3000);
  }
}

/**
 * Attach event listeners to buttons and forms
 */
function attachEventListeners() {
  console.log('Attaching event listeners...');
  
  // Toggle add form visibility
  const formToggleBtn = document.getElementById('formToggleBtn');
  if (formToggleBtn) {
    formToggleBtn.addEventListener('click', function() {
      const form = document.getElementById('addTeacherForm');
      if (!form) {
        console.error('Form not found');
        return;
      }
      
      if (form.style.display === 'none' || form.style.display === '') {
        form.style.display = 'block';
        this.textContent = '- Hide Form';
        console.log('Form shown');
      } else {
        form.style.display = 'none';
        this.textContent = '+ Add New Teacher';
        console.log('Form hidden');
      }
    });
    console.log('Form toggle button listener attached');
  } else {
    console.warn('Form toggle button not found');
  }

  // Add teacher button
  const addBtn = document.getElementById('addTeacherBtn');
  if (addBtn) {
    addBtn.addEventListener('click', function() {
      console.log('Add teacher button clicked');
      addTeacher();
    });
    console.log('Add teacher button listener attached');
  } else {
    console.warn('Add teacher button not found');
  }

  // Save edit button
  const saveEditBtn = document.getElementById('saveTeacherEditBtn');
  if (saveEditBtn) {
    saveEditBtn.addEventListener('click', saveTeacherEdit);
    console.log('Save edit button listener attached');
  } else {
    console.warn('Save edit button not found');
  }

  // Reset form button
  const resetBtn = document.getElementById('resetTeacherForm');
  if (resetBtn) {
    resetBtn.addEventListener('click', function() {
      document.getElementById('addTeacherForm').reset();
      console.log('Form reset');
    });
    console.log('Reset button listener attached');
  } else {
    console.warn('Reset button not found');
  }
}    