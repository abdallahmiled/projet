// MenuBook.jsx - كتاب المينيو (صفحات متعددة لكل مطعم)
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './MenuBook.css'

const MenuBook = ({ restaurant, menu }) => {
  const [currentPage, setCurrentPage] = useState(0)

  if (!restaurant || !menu) return null

  // صفحة 1: صورة المطعم
  // صفحة 2: الأكلات في تخفيض
  // صفحات 3 إلى N: كل أكلة في صفحة
  // صفحة أخيرة: معلومات المطعم

  const discountFoods = menu.filter(food => food.isAvailable) // يمكن تضيف شرط تخفيض حقيقي
  const regularFoods = menu.filter(food => food.isAvailable && !discountFoods.includes(food))

  const totalPages = 2 + regularFoods.length + 1 // صفحة 1 + صفحة تخفيضات + صفحات أكلات + صفحة معلومات

  const nextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1)
    }
  }

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1)
    }
  }

  const renderPage = () => {
    // صفحة 1: صورة المطعم
    if (currentPage === 0) {
      return (
        <div className="menu-page page-cover">
          <div className="cover-image">
            {restaurant.images?.[0] ? (
              <img src={restaurant.images[0]} alt={restaurant.name} />
            ) : (
              <div className="placeholder-cover">🍽️</div>
            )}
          </div>
          <div className="cover-content">
            <h1>{restaurant.name}</h1>
            <p className="speciality">{restaurant.speciality}</p>
            <p className="address">{restaurant.address}</p>
            <div className="rating-badge">
              ⭐ {restaurant.averageRating?.toFixed(1) || '0.0'}
            </div>
          </div>
        </div>
      )
    }

    // صفحة 2: الأكلات في تخفيض
    if (currentPage === 1) {
      return (
        <div className="menu-page page-discounts">
          <h2>عروض خاصة 🎉</h2>
          <div className="discounts-grid">
            {discountFoods.slice(0, 4).map((food) => (
              <div key={food._id} className="discount-item">
                <h4>{food.name}</h4>
                <p>{food.description}</p>
                <div className="price-row">
                  <span className="new-price">{food.price} د.ت</span>
                  <span className="old-price">{food.price * 1.25} د.ت</span>
                </div>
                <div className="discount-tag">خصم 20%</div>
              </div>
            ))}
          </div>
        </div>
      )
    }

    // صفحات الأكلات (3 إلى N-1)
    if (currentPage < totalPages - 1) {
      const foodIndex = currentPage - 2
      const food = regularFoods[foodIndex]
      
      if (!food) return null

      return (
        <div className="menu-page page-food">
          <div className="food-page-image">
            {food.images?.[0] ? (
              <img src={food.images[0]} alt={food.name} />
            ) : (
              <div className="placeholder-food">🍲</div>
            )}
          </div>
          <div className="food-page-content">
            <h2>{food.name}</h2>
            <p className="food-category">{food.category}</p>
            <p className="food-description">{food.description || 'وصف غير متوفر'}</p>
            <div className="food-price-large">{food.price} د.ت</div>
            <div className={`availability ${food.isAvailable ? 'available' : 'unavailable'}`}>
              {food.isAvailable ? '✓ متوفر' : '✗ غير متوفر'}
            </div>
          </div>
        </div>
      )
    }

    // صفحة أخيرة: معلومات المطعم
    return (
      <div className="menu-page page-info">
        <h2>معلومات المطعم</h2>
        <div className="info-section">
          <div className="info-item">
            <strong>الاسم:</strong> {restaurant.name}
          </div>
          <div className="info-item">
            <strong>الاختصاص:</strong> {restaurant.speciality}
          </div>
          <div className="info-item">
            <strong>العنوان:</strong> {restaurant.address}
          </div>
          <div className="info-item">
            <strong>المدينة:</strong> {restaurant.city}
          </div>
          {restaurant.phone && (
            <div className="info-item phone">
              <strong>الهاتف:</strong> 
              <a href={`tel:${restaurant.phone}`}>{restaurant.phone}</a>
            </div>
          )}
          <div className="info-item">
            <strong>التقييم:</strong> ⭐ {restaurant.averageRating?.toFixed(1) || '0.0'} 
            ({restaurant.reviewsCount || 0} تقييم)
          </div>
          {restaurant.location && (
            <div className="info-item">
              <strong>الموقع:</strong> 
              <a 
                href={`https://www.google.com/maps?q=${restaurant.location.lat},${restaurant.location.lng}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                افتح في Google Maps
              </a>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="menu-book-container">
      <div className="menu-book">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="page-wrapper"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>

        <div className="book-controls">
          <button 
            onClick={prevPage} 
            disabled={currentPage === 0}
            className="page-btn prev-btn"
          >
            ‹ السابق
          </button>
          <span className="page-indicator">
            صفحة {currentPage + 1} من {totalPages}
          </span>
          <button 
            onClick={nextPage} 
            disabled={currentPage === totalPages - 1}
            className="page-btn next-btn"
          >
            التالي ›
          </button>
        </div>
      </div>
    </div>
  )
}

export default MenuBook
