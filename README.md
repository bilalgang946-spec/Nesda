# منصة NESDA - مشروع جامعي تجريبي (غير رسمي)

موقع إلكتروني متكامل (HTML/CSS/JS) للوكالة الوطنية لدعم وتنمية المقاولاتية - لأغراض تعليمية وعرض جامعي فقط.

## التشغيل من Termux (Android)

### الطريقة 1: خادم PHP (موصى به)
```bash
pkg update && pkg install php unzip
unzip nesda.zip
cd nesda
php -S localhost:8080
```
ثم افتح المتصفح على: `http://localhost:8080`

### الطريقة 2: Python
```bash
pkg install python
cd nesda
python -m http.server 8080
```

### الطريقة 3: بدون خادم
افتح ملف `index.html` مباشرة في متصفح الهاتف (معظم الوظائف تعمل، يُفضل الطريقة 1).

## حسابات تجريبية
- مقاول: `user@nesda.dz` / `123456`
- مدير: `admin@nesda.dz` / `admin123`

## أرقام ملفات تجريبية (صفحة متابعة الملفات)
- `NES-2026-0001` — قيد المراجعة
- `NES-2026-0002` — تمت الموافقة
- `NES-2026-0003` — يحتاج إلى استكمال المعلومات

## بنية المشروع
```
nesda/
├── index.html            الرئيسية
├── about.html            من نحن
├── services.html         الخدمات
├── programs.html         برامج الدعم
├── create-business.html  دليل إنشاء مؤسسة
├── register.html         التسجيل الإلكتروني
├── track.html            متابعة الملفات
├── news.html             الأخبار والمستجدات
├── news-detail.html      صفحة الخبر الواحد
├── entrepreneur.html     فضاء المقاولين
├── contact.html          اتصل بنا
├── admin.html            لوحة تحكم الإدارة
└── assets/
    ├── css/style.css
    └── js/ (data.js, lang.js, main.js, pages.js)
```

ملاحظة: البيانات تحفظ محلياً في متصفحك (localStorage). لا حاجة لقاعدة بيانات.
