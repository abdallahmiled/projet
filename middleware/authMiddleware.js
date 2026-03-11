const jwt = require('jsonwebtoken');
const User = require('../models/User');
const asyncHandler = require('express-async-handler');  // npm i express-async-handler

// ✅ protect middleware - يتحقق من JWT token
const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // ✅ استخراج الـ token
      token = req.headers.authorization.split(' ')[1];
      
      // ✅ التحقق من الـ token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // ✅ جلب بيانات المستخدم بدون password
      req.user = await User.findById(decoded.id).select('-password');
      
      if (!req.user) {
        res.status(401);
        throw new Error('مستخدم غير موجود');
      }
      
      next();
    } catch (error) {
      console.error('خطأ في الـ token:', error.message);
      res.status(401).json({ 
        success: false, 
        message: 'Token غير صالح أو منتهي الصلاحية' 
      });
    }
  }

  // ✅ لو مافيش token
  if (!token) {
    res.status(401).json({ 
      success: false, 
      message: 'غير مصرح لك - لا توجد رمز وصول' 
    });
  }
});

// ✅ authorize - تحقق من الـ role (owner, admin, user)
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        message: `الصلاحية المطلوبة: ${roles.join(', ')}. لديك صلاحية: ${req.user.role}`
      });
    }
    next();
  };
};

module.exports = { 
  protect, 
  authorize 
};
