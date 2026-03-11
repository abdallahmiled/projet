const express = require('express')
const Restaurant = require('../models/restaurant')
const router = express.Router()
const { protect, authorize } = require('../middleware/authMiddleware')
const asyncHandler = require('express-async-handler')
const multer = require('multer')
const path = require('path')

// إعداد multer لتخزين الصور
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname))
  }
})
const upload = multer({ storage })

// ----------------------
// ROUTES EXISTING
// ----------------------

// GET /api/restaurants - جلب كل المطاعم (مع فلترة حسب speciality/city)
router.get('/', asyncHandler(async (req, res) => {
  const { speciality, city } = req.query
  const filter = {}

  if (speciality) filter.speciality = speciality
  if (city) filter.city = city

  const restaurants = await Restaurant.find(filter).sort({ averageRating: -1, createdAt: -1 })
  res.json(restaurants)
}))

// GET /api/restaurants/:id - مطعم واحد
router.get('/:id', asyncHandler(async (req, res) => {
  const restaurant = await Restaurant.findById(req.params.id)
  if (!restaurant) return res.status(404).json({ message: 'المطعم غير موجود' })
  res.json(restaurant)
}))

// ----------------------
// ROUTES OWNER SPECIFIC
// ----------------------

// GET /api/restaurants/my - جلب مطعم صاحب الحساب الحالي
router.get('/my', protect, authorize('owner'), asyncHandler(async (req, res) => {
  const restaurant = await Restaurant.findOne({ owner: req.user._id })
  if (!restaurant) {
    res.status(404)
    throw new Error('لم يتم العثور على مطعمك')
  }
  res.json({ restaurant })
}))

// PUT /api/restaurants/:id - تعديل بيانات المطعم + رفع صورة
router.put('/:id', protect, authorize('owner'), upload.single('image'), asyncHandler(async (req, res) => {
  const restaurant = await Restaurant.findById(req.params.id)
  if (!restaurant) {
    res.status(404)
    throw new Error('المطعم غير موجود')
  }

  // التأكد أن صاحب المطعم هو المالك
  if (restaurant.owner.toString() !== req.user._id.toString()) {
    res.status(403)
    throw new Error('غير مصرح لك بتعديل هذا المطعم')
  }

  // تحديث البيانات
  restaurant.name = req.body.name || restaurant.name
  restaurant.description = req.body.description || restaurant.description
  restaurant.speciality = req.body.speciality || restaurant.speciality
  restaurant.address = req.body.address || restaurant.address
  restaurant.city = req.body.city || restaurant.city
  restaurant.phone = req.body.phone || restaurant.phone

  // إضافة صورة جديدة
  if (req.file) {
    restaurant.images.push(`/uploads/${req.file.filename}`)
  }

  // تحديث قائمة الوجبات إذا أرسلها الفرونت
  if (req.body.menu) {
    restaurant.menu = JSON.parse(req.body.menu)
  }

  await restaurant.save()
  res.json({ restaurant, message: 'تم تحديث بيانات المطعم بنجاح' })
}))

// POST /api/restaurants - إنشاء مطعم جديد (يمكن للـ admin أو owner إذا حبيت)
router.post('/', protect, authorize('owner'), asyncHandler(async (req, res) => {
  const { name, speciality, address, city, phone, description, location } = req.body

  if (!name || !speciality || !address) {
    res.status(400)
    throw new Error('الحقول الأساسية مفقودة: name, speciality, address')
  }

  const restaurant = await Restaurant.create({
    name,
    owner: req.user._id,
    speciality,
    address,
    city: city || 'غير محدد',
    phone: phone || '',
    description: description || '',
    location: location || { lat: 0, lng: 0 },
    images: [],
    menu: []
  })

  res.status(201).json({ restaurant, message: 'تم إنشاء المطعم بنجاح' })
}))

module.exports = router