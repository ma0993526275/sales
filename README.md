# نظام إدارة المبيعات - Sales Management System

## 📋 نظرة عامة
نظام إدارة مبيعات احترافي وحديث مصمم بالكامل باستخدام HTML5, CSS3, و Vanilla JavaScript. النظام يدعم اللغة العربية بشكل كامل مع تخطيط RTL.

## 🎨 المميزات
- ✅ تصميم عصري واحترافي
- ✅ دعم كامل للغة العربية (RTL)
- ✅ تصميم متجاوب (Desktop, Tablet, Mobile)
- ✅ وضع مظلم/فاتح (Dark/Light Theme)
- ✅ رسوم بيانية تفاعلية
- ✅ نوافذ منبثقة (Modals)
- ✅ جداول قابلة للبحث والفلترة
- ✅ بطاقات إحصائية ديناميكية
- ✅ تأثيرات حركية سلسة
- ✅ أيقونات Font Awesome

## 📁 هيكل المشروع

```
sales-management-system/
│
├── assets/
│   ├── css/
│   │   └── style.css          # ملف CSS الرئيسي المشترك
│   └── js/
│       └── main.js             # ملف JavaScript الرئيسي المشترك
│
├── dashboard.html              # 1. لوحة التحكم
├── products.html               # 2. إدارة المنتجات
├── categories.html             # 3. إدارة التصنيفات
├── customers.html              # 4. إدارة العملاء
├── invoices.html               # 5. الفواتير
├── create-invoice.html         # 6. إنشاء فاتورة جديدة
├── payments.html               # 7. المدفوعات
├── stock.html                  # 8. إدارة المخزون
├── reports.html                # 9. التقارير
├── settings.html               # 10. الإعدادات
│
└── README.md                   # هذا الملف
```

## 🚀 الصفحات المتوفرة

### 1. Dashboard (dashboard.html) ✅
- بطاقات إحصائية (إجمالي المبيعات، الطلبات، العملاء، المنتجات)
- رسم بياني للمبيعات الشهرية (Bar Chart)
- رسم بياني للطلبات اليومية (Line Chart)
- جدول الفواتير الأخيرة

### 2. Products (products.html) 🔄
- عرض المنتجات في جدول
- عرض المنتجات في بطاقات (Grid View)
- إضافة/تعديل/حذف منتج
- بحث وفلترة المنتجات
- عرض حالة المخزون

### 3. Categories (categories.html) 🔄
- قائمة التصنيفات
- إضافة/تعديل/حذف تصنيف
- عدد المنتجات لكل تصنيف

### 4. Customers (customers.html) 📝
- جدول العملاء
- بطاقة ملف العميل
- سجل المشتريات
- معلومات الاتصال

### 5. Invoices (invoices.html) 📝
- جدول الفواتير
- حالة الفاتورة (مدفوعة، معلقة، ملغاة)
- عرض تفاصيل الفاتورة
- طباعة الفاتورة

### 6. Create Invoice (create-invoice.html) 📝
- اختيار العميل
- إضافة منتجات
- حساب الإجمالي تلقائياً
- معاينة الفاتورة قبل الحفظ

### 7. Payments (payments.html) 📝
- سجل المدفوعات
- طرق الدفع
- حالة الدفع
- تاريخ الدفع

### 8. Stock (stock.html) 📝
- مستويات المخزون
- تنبيهات المخزون المنخفض
- حركة المخزون
- تقرير المخزون

### 9. Reports (reports.html) 📝
- تقرير المبيعات
- المنتجات الأكثر مبيعاً
- تقرير الأرباح
- رسوم بيانية تحليلية

### 10. Settings (settings.html) 📝
- معلومات الشركة
- إعدادات العملة
- إعدادات الضرائب
- تبديل الثيم (فاتح/مظلم)

## 🎨 الألوان المستخدمة

```css
--primary-color: #4f46e5      /* أزرق بنفسجي */
--secondary-color: #06b6d4    /* سماوي */
--success-color: #10b981      /* أخضر */
--warning-color: #f59e0b      /* برتقالي */
--danger-color: #ef4444       /* أحمر */
--info-color: #3b82f6         /* أزرق */
```

## 📱 التصميم المتجاوب

- **Desktop**: > 1024px - عرض كامل مع Sidebar
- **Tablet**: 768px - 1024px - تعديلات في Grid
- **Mobile**: < 768px - Sidebar منزلق + تبسيط العرض

## 🔧 الوظائف JavaScript

### Theme Management
```javascript
salesApp.themeToggle()  // تبديل الثيم
```

### Modal Management
```javascript
salesApp.openModal('modalId')   // فتح نافذة منبثقة
salesApp.closeModal('modalId')  // إغلاق نافذة منبثقة
```

### Charts
```javascript
salesApp.createBarChart('canvasId', data)   // رسم بياني عمودي
salesApp.createLineChart('canvasId', data)  // رسم بياني خطي
```

### Utilities
```javascript
salesApp.formatCurrency(amount)     // تنسيق العملة
salesApp.formatNumber(number)       // تنسيق الأرقام
salesApp.formatDate(date)           // تنسيق التاريخ
salesApp.showNotification(msg, type) // إظهار إشعار
```

## 🌐 المتصفحات المدعومة

- ✅ Chrome (آخر إصدارين)
- ✅ Firefox (آخر إصدارين)
- ✅ Safari (آخر إصدارين)
- ✅ Edge (آخر إصدارين)

## 📝 ملاحظات مهمة

1. **النظام ثابت (Static)**: لا يوجد اتصال بقاعدة بيانات
2. **البيانات وهمية**: جميع البيانات المعروضة للتوضيح فقط
3. **جاهز للتطوير**: يمكن ربطه بـ Backend لاحقاً
4. **LocalStorage**: يستخدم لحفظ الثيم فقط

## 🔜 التطوير المستقبلي

- [ ] ربط بـ REST API
- [ ] إضافة قاعدة بيانات
- [ ] نظام مصادقة المستخدمين
- [ ] تصدير التقارير PDF/Excel
- [ ] إشعارات فورية
- [ ] نظام الصلاحيات

## 📄 الترخيص

هذا المشروع مفتوح المصدر ومتاح للاستخدام الحر.

---

**تم التطوير بواسطة**: Augment Agent
**التاريخ**: 2024
**الإصدار**: 1.0.0

