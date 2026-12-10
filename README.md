<div dir="rtl">

# AURORA — واجهة متجر ملابس إلكتروني

واجهة متجر أزياء عربية بالكامل (RTL) بتصميم فاخر داكن مع لمسات ذهبية: صفحة واحدة تعرض المنتجات مع فلترة وبحث وعربة تسوق جانبية، ومهيّأة للموبايل.

**[شاهد الديمو مباشرة](https://ahme0dev1.github.io/aurora-store/)**

</div>

---

## المميزات

- تصميم RTL كامل بالعربية بخط Cairo.
- قسم Hero بخلفية كاملة وعناوين متحركة عند التمرير.
- شبكة منتجات تُبنى من مصفوفة JavaScript (6 منتجات في 3 أقسام: رجالي / نسائي / إكسسوارات).
- فلترة فورية حسب القسم.
- بحث حي يفلتر المنتجات أثناء الكتابة.
- عربة تسوق جانبية بعدّاد ومجموع، مع إضافة وحذف المنتجات.
- قسم مميزات (شحن، دفع آمن، استرجاع) وفوتر ببيانات التواصل.
- متجاوب مع الموبايل والتابلت والديسكتوب.

## التقنيات

- HTML5 و CSS3 (متغيرات CSS، Flexbox، Grid، أنيميشن)
- JavaScript عادي بدون أي مكتبات
- [AOS](https://michalsnik.github.io/aos/) لأنيميشن التمرير
- [Font Awesome 6](https://fontawesome.com/) للأيقونات
- خط Cairo من Google Fonts

## هيكل الملفات

```
.
├── index.html   # الصفحة الوحيدة: الهيدر، الهيرو، المنتجات، العربة، الفوتر
├── style.css    # كل التنسيقات، والألوان في متغيرات :root
└── script.js    # بيانات المنتجات + الفلترة + البحث + منطق العربة
```

## التشغيل محلياً

مفيش build ولا dependencies:

```bash
git clone https://github.com/ahme0dev1/aurora-store.git
cd aurora-store
```

افتح `index.html` في المتصفح مباشرة، أو شغّل سيرفر بسيط:

```bash
python -m http.server 8000
```

ثم افتح `http://localhost:8000`.

## التخصيص

- **المنتجات:** عدّل مصفوفة `products` في أول `script.js` (الاسم، القسم، السعر، رابط الصورة).
- **الألوان:** من متغيرات `:root` في `style.css` — `--accent` هو الذهبي و`--primary` الأسود.
- **النصوص:** في `index.html` (الهيرو، المميزات، الفوتر).
- **بيانات التواصل:** التليفون والإيميل والعنوان في الفوتر، وهم حالياً قيم مؤقتة.

## ملاحظات

- المنتجات والأسعار بيانات تجريبية للعرض فقط.
- صور المنتجات والخلفية من [Unsplash](https://unsplash.com/) وبتتحمّل من الإنترنت.
- روابط السوشيال في الفوتر مؤقتة (`#`).
- العربة شغالة في المتصفح بس، مفيش باك إند ولا دفع فعلي.

## English summary

AURORA is a single-page Arabic (RTL) clothing store front-end built with plain HTML, CSS and JavaScript. It has a product grid driven by a JS array, category filters, live search, and a slide-out cart with running totals. No build step: open `index.html` or serve the folder with any static server.

Live demo: https://ahme0dev1.github.io/aurora-store/
