const express = require('express')
const { protect, authorize } = require('../middleware/authMiddleware')
const User = require('../models/User')
const Restaurant = require('../models/restaurant') // ✅ استيراد موديل المطعم
const asyncHandler = require('express-async-handler')
const jwt = require('jsonwebtoken')
const router = express.Router()

// @desc تسجيل مستخدم عادي (زبون)
router.post('/register/user', asyncHandler(async (req, res) => {
  const { name, email, password, phone } = req.body

  const userExists = await User.findOne({ email })
  if (userExists) {
    res.status(400)
    throw new Error('الإيميل مسجل مسبقاً')
  }

  const user = await User.create({
    name,
    email,
    password,
    phone,
    role: 'user'
  })

  const token = user.getSignedJwtToken()

  res.status(201).json({
    success: true,
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone
    }
  })
}))

// @desc تسجيل صاحب مطعم + إنشاء مطعمه تلقائياً
router.post('/register/owner', asyncHandler(async (req, res) => {
  const { name, email, password, phone, restaurantName } = req.body

  const userExists = await User.findOne({ email })
  if (userExists) {
    res.status(400)
    throw new Error('الإيميل مسجل مسبقاً')
  }

  // إنشاء صاحب المطعم
  const user = await User.create({
    name,
    email,
    password,
    phone,
    role: 'owner'
  })

  // إنشاء مطعمه تلقائياً
  const restaurant = await Restaurant.create({
    name: restaurantName || `${name} مطعمه`,
    owner: user._id,
    speciality: 'غير محدد',
    address: 'غير محدد',
    city: 'غير محدد',
    phone: phone || '',
    location: { lat: 0, lng: 0 },
    images: [],
    menu: [],
    description: ''
  })

  const token = user.getSignedJwtToken()

  res.status(201).json({
    success: true,
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone
    },
    restaurant: {
      id: restaurant._id,
      name: restaurant.name
    },
    message: 'تم التسجيل كصاحب مطعم وتم إنشاء المطعم تلقائياً!'
  })
}))

// @desc تسجيل الدخول
router.post('/login', asyncHandler(async (req, res) => {
  const { email, password } = req.body

  const user = await User.findOne({ email }).select('+password')

  if (!user || !(await user.matchPassword(password))) {
    res.status(401)
    throw new Error('الإيميل أو كلمة المرور غير صحيحة')
  }

  const token = user.getSignedJwtToken()

  res.json({
    success: true,
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone
    }
  })
}))

// @desc جلب بيانات المستخدم الحالي (محمي)
router.get('/profile', protect, asyncHandler(async (req, res) => {
  res.json({
    success: true,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
      phone: req.user.phone,
      restaurantId: req.user.restaurantId
    }
  })
}))

// @desc Dashboard صاحب المطعم (محمي للـ owner)
router.get('/owner/dashboard', protect, authorize('owner'), asyncHandler(async (req, res) => {
  const userRestaurants = await Restaurant.find({ owner: req.user._id })
  
  res.json({
    success: true,
    user: req.user,
    restaurants: userRestaurants
  })
}))

module.exports = router