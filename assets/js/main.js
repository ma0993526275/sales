// ========================================
// نظام إدارة المبيعات - Sales Management System
// Main JavaScript File
// ========================================

// Theme Management
const themeToggle = () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
};

// Load saved theme
const loadTheme = () => {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
};

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  
  // Theme toggle button
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', themeToggle);
  }
  
  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
  const sidebar = document.querySelector('.sidebar');
  
  if (mobileMenuBtn && sidebar) {
    mobileMenuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('active');
    });
    
    // Close sidebar when clicking outside
    document.addEventListener('click', (e) => {
      if (!sidebar.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        sidebar.classList.remove('active');
      }
    });
  }
});

// Modal Management
const openModal = (modalId) => {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
};

const closeModal = (modalId) => {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
};

// Close modal when clicking outside
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal')) {
    e.target.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
});

// Simple Bar Chart
const createBarChart = (canvasId, data) => {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const width = canvas.width = canvas.offsetWidth;
  const height = canvas.height = canvas.offsetHeight;
  
  const maxValue = Math.max(...data.values);
  const barWidth = width / data.labels.length;
  const padding = 40;
  
  // Clear canvas
  ctx.clearRect(0, 0, width, height);
  
  // Draw bars
  data.values.forEach((value, index) => {
    const barHeight = ((value / maxValue) * (height - padding * 2));
    const x = index * barWidth + barWidth * 0.2;
    const y = height - padding - barHeight;
    
    // Draw bar
    const gradient = ctx.createLinearGradient(0, y, 0, height - padding);
    gradient.addColorStop(0, '#4f46e5');
    gradient.addColorStop(1, '#818cf8');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(x, y, barWidth * 0.6, barHeight);
    
    // Draw value
    ctx.fillStyle = '#64748b';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(value.toLocaleString('ar-EG'), x + barWidth * 0.3, y - 5);
    
    // Draw label
    ctx.fillText(data.labels[index], x + barWidth * 0.3, height - padding + 20);
  });
};

// Simple Line Chart
const createLineChart = (canvasId, data) => {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const width = canvas.width = canvas.offsetWidth;
  const height = canvas.height = canvas.offsetHeight;
  
  const maxValue = Math.max(...data.values);
  const padding = 40;
  const stepX = (width - padding * 2) / (data.labels.length - 1);
  
  // Clear canvas
  ctx.clearRect(0, 0, width, height);
  
  // Draw line
  ctx.beginPath();
  ctx.strokeStyle = '#4f46e5';
  ctx.lineWidth = 3;
  
  data.values.forEach((value, index) => {
    const x = padding + index * stepX;
    const y = height - padding - ((value / maxValue) * (height - padding * 2));
    
    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });
  
  ctx.stroke();
  
  // Draw points and labels
  data.values.forEach((value, index) => {
    const x = padding + index * stepX;
    const y = height - padding - ((value / maxValue) * (height - padding * 2));
    
    // Draw point
    ctx.beginPath();
    ctx.fillStyle = '#4f46e5';
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw label
    ctx.fillStyle = '#64748b';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(data.labels[index], x, height - padding + 20);
  });
};

// Table Search
const searchTable = (inputId, tableId) => {
  const input = document.getElementById(inputId);
  const table = document.getElementById(tableId);

  if (!input || !table) return;

  input.addEventListener('keyup', function() {
    const filter = this.value.toLowerCase();
    const rows = table.getElementsByTagName('tr');

    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      const cells = row.getElementsByTagName('td');
      let found = false;

      for (let j = 0; j < cells.length; j++) {
        const cell = cells[j];
        if (cell.textContent.toLowerCase().indexOf(filter) > -1) {
          found = true;
          break;
        }
      }

      row.style.display = found ? '' : 'none';
    }
  });
};

// Form Validation
const validateForm = (formId) => {
  const form = document.getElementById(formId);
  if (!form) return false;

  const inputs = form.querySelectorAll('[required]');
  let isValid = true;

  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.style.borderColor = '#ef4444';
      isValid = false;
    } else {
      input.style.borderColor = '';
    }
  });

  return isValid;
};

// Number Formatting
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('ar-EG', {
    style: 'currency',
    currency: 'EGP'
  }).format(amount);
};

const formatNumber = (number) => {
  return new Intl.NumberFormat('ar-EG').format(number);
};

// Date Formatting
const formatDate = (date) => {
  return new Intl.DateTimeFormat('ar-EG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(date));
};

// Show Notification
const showNotification = (message, type = 'success') => {
  const notification = document.createElement('div');
  notification.className = `alert alert-${type}`;
  notification.style.position = 'fixed';
  notification.style.top = '20px';
  notification.style.left = '50%';
  notification.style.transform = 'translateX(-50%)';
  notification.style.zIndex = '10000';
  notification.style.minWidth = '300px';
  notification.innerHTML = `
    <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
    <span>${message}</span>
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'fadeOut 0.3s ease-in-out';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
};

// Local Storage Helper
const storage = {
  set: (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
  },
  get: (key) => {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  },
  remove: (key) => {
    localStorage.removeItem(key);
  },
  clear: () => {
    localStorage.clear();
  }
};

// Export functions for global use
window.salesApp = {
  openModal,
  closeModal,
  createBarChart,
  createLineChart,
  searchTable,
  validateForm,
  formatCurrency,
  formatNumber,
  formatDate,
  showNotification,
  storage,
  themeToggle
};

