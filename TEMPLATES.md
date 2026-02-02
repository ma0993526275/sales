# قوالب الصفحات - Page Templates

هذا الملف يحتوي على قوالب كاملة لجميع الصفحات المتبقية في النظام.

## 📋 الصفحات المطلوبة

1. ✅ dashboard.html - **تم إنشاؤها**
2. ⚠️ products.html - **تحتاج إلى إكمال**
3. ✅ categories.html - **تم إنشاؤها جزئياً**
4. ❌ customers.html
5. ❌ invoices.html
6. ❌ create-invoice.html
7. ❌ payments.html
8. ❌ stock.html
9. ❌ reports.html
10. ❌ settings.html

---

## 🔧 هيكل الصفحة القياسي

جميع الصفحات تتبع نفس الهيكل:

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>[اسم الصفحة] - نظام إدارة المبيعات</title>
  <link rel="stylesheet" href="assets/css/style.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>
  <div class="app-container">
    <!-- Sidebar (نفس الكود في جميع الصفحات) -->
    <aside class="sidebar">
      <!-- محتوى Sidebar -->
    </aside>
    
    <!-- Main Content -->
    <main class="main-content">
      <!-- Header (نفس الكود في جميع الصفحات) -->
      <header class="header">
        <!-- محتوى Header -->
      </header>
      
      <!-- Page Content (يختلف حسب الصفحة) -->
      <div class="page-content">
        <!-- محتوى الصفحة هنا -->
      </div>
    </main>
  </div>
  
  <script src="assets/js/main.js"></script>
  <script>
    // JavaScript خاص بالصفحة
  </script>
</body>
</html>
```

---

## 📄 Sidebar Component (مشترك)

```html
<aside class="sidebar">
  <div class="sidebar-header">
    <div class="sidebar-logo">
      <i class="fas fa-chart-line"></i>
      <span>نظام المبيعات</span>
    </div>
  </div>
  
  <nav class="sidebar-nav">
    <div class="nav-section">
      <h3 class="nav-section-title">القائمة الرئيسية</h3>
      <ul class="nav-menu">
        <li class="nav-item">
          <a href="dashboard.html" class="nav-link">
            <i class="fas fa-home"></i>
            <span>لوحة التحكم</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="products.html" class="nav-link">
            <i class="fas fa-box"></i>
            <span>المنتجات</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="categories.html" class="nav-link">
            <i class="fas fa-tags"></i>
            <span>التصنيفات</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="customers.html" class="nav-link">
            <i class="fas fa-users"></i>
            <span>العملاء</span>
          </a>
        </li>
      </ul>
    </div>
    
    <div class="nav-section">
      <h3 class="nav-section-title">المبيعات</h3>
      <ul class="nav-menu">
        <li class="nav-item">
          <a href="invoices.html" class="nav-link">
            <i class="fas fa-file-invoice"></i>
            <span>الفواتير</span>
            <span class="nav-badge">12</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="create-invoice.html" class="nav-link">
            <i class="fas fa-plus-circle"></i>
            <span>فاتورة جديدة</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="payments.html" class="nav-link">
            <i class="fas fa-credit-card"></i>
            <span>المدفوعات</span>
          </a>
        </li>
      </ul>
    </div>
    
    <div class="nav-section">
      <h3 class="nav-section-title">التقارير</h3>
      <ul class="nav-menu">
        <li class="nav-item">
          <a href="stock.html" class="nav-link">
            <i class="fas fa-warehouse"></i>
            <span>المخزون</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="reports.html" class="nav-link">
            <i class="fas fa-chart-bar"></i>
            <span>التقارير</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="settings.html" class="nav-link">
            <i class="fas fa-cog"></i>
            <span>الإعدادات</span>
          </a>
        </li>
      </ul>
    </div>
  </nav>
</aside>
```

**ملاحظة**: أضف class="active" للرابط الخاص بالصفحة الحالية.

---

## 📄 Header Component (مشترك)

```html
<header class="header">
  <div class="header-content">
    <div style="display: flex; align-items: center; gap: 1rem;">
      <button class="mobile-menu-toggle" id="mobile-menu-toggle">
        <i class="fas fa-bars"></i>
      </button>
      <h1 class="header-title">[عنوان الصفحة]</h1>
    </div>
    
    <div class="header-actions">
      <div class="search-box">
        <i class="fas fa-search"></i>
        <input type="text" placeholder="بحث...">
      </div>
      
      <button class="header-icon-btn" id="theme-toggle">
        <i class="fas fa-moon"></i>
      </button>
      
      <button class="header-icon-btn">
        <i class="fas fa-bell"></i>
        <span class="badge">5</span>
      </button>
      
      <div class="user-menu">
        <div class="user-avatar">أح</div>
        <div class="user-info">
          <div class="user-name">أحمد محمد</div>
          <div class="user-role">مدير النظام</div>
        </div>
        <i class="fas fa-chevron-down"></i>
      </div>
    </div>
  </div>
</header>
```

---

## 📄 Page Header Component

```html
<div class="page-header">
  <div class="page-header-top">
    <div>
      <h2>[عنوان الصفحة]</h2>
      <div class="breadcrumb">
        <a href="dashboard.html">الرئيسية</a>
        <span class="breadcrumb-separator">/</span>
        <span>[اسم الصفحة]</span>
      </div>
    </div>
    <button class="btn btn-primary" onclick="salesApp.openModal('addModal')">
      <i class="fas fa-plus"></i>
      [نص الزر]
    </button>
  </div>
</div>
```

---

## الصفحات التفصيلية ستكون في الملف التالي...

