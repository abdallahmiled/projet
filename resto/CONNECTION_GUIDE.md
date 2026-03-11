# 🔗 دليل ربط Front-end بال Back-end

## ✅ الخطوات للتأكد من الربط

### 1️⃣ تشغيل الـ Back-end

في تيرمينال منفصل:

```bash
cd "C:\Users\abdal\OneDrive\Bureau\resto-back"
npm run dev
```

**يجب أن ترى:**
```
Serveur démarré sur le port 5000
MongoDB connecté: 127.0.0.1 / back-resto
```

---

### 2️⃣ تشغيل الـ Front-end

في تيرمينال آخر:

```bash
cd "C:\Users\abdal\OneDrive\Bureau\ai checkpoint\front"
npm run dev
```

**يجب أن ترى:**
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

### 3️⃣ اختبار الـ API مباشرة

افتح في المتصفح:

```
http://localhost:5000/api/restaurants
```

**يجب أن ترى JSON** مثل:
```json
[
  {
    "_id": "...",
    "name": "مطعم الملاوي الأصيل",
    ...
  }
]
```

---

### 4️⃣ اختبار الـ Front-end

افتح:
```
http://localhost:5173/
```

**يجب أن ترى:**
- Navbar في الأعلى
- Carousel المطاعم (مع صور placeholder)
- Carousel الأكلات
- قائمة المطاعم

---

## 🐛 حل المشاكل الشائعة

### ❌ "Network Error" أو "ECONNREFUSED"

**المشكل:** الـ back-end ما يخدمش

**الحل:**
1. تأكد أن الـ back-end يخدم (`npm run dev` في `resto-back`)
2. تأكد أن MongoDB يخدم (Compass مفتوح)
3. تأكد من الـ URL في `api.js`: `http://localhost:5000/api`

---

### ❌ "CORS Error"

**المشكل:** الـ back ما يسمحش للـ front بالاتصال

**الحل:** في `resto-back/server.js` تأكد من:

```js
app.use(cors({
  origin: 'http://localhost:5173', // أو 3000 حسب port الـ front
  credentials: true
}))
```

---

### ❌ الصور ما تظهرش

**المشكل:** الـ images في الـ database فارغة

**الحل:** 
- الصور اللي حطيناها (Unsplash) تظهر تلقائياً
- يمكن تبدلها بعدين من الـ database

---

## 📝 ملاحظات

- **API URL**: `http://localhost:5000/api` (في `api.js`)
- **Front URL**: `http://localhost:5173` (Vite) أو `http://localhost:3000` (CRA)
- **CORS**: لازم الـ back يسمح للـ front بالاتصال

---

## ✅ Checklist

- [ ] Back-end يخدم على port 5000
- [ ] MongoDB متصل
- [ ] Front-end يخدم على port 5173 (أو 3000)
- [ ] API calls تعمل (افتح Console في المتصفح)
- [ ] البيانات تظهر في الصفحة
