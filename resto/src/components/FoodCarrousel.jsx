// FoodCarousel.jsx - Carousel الأكلات (الشهيرة أو التخفيضات)
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './FoodCarrousel.css'

const FoodCarousel = ({ foods, title, showDiscount = false }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused || foods.length === 0) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % Math.ceil(foods.length / 3))
    }, 5000)

    return () => clearInterval(interval)
  }, [isPaused, foods.length])

  const nextSlide = () => {
    const maxIndex = Math.ceil(foods.length / 3) - 1
    setCurrentIndex((prev) => (prev + 1) % (maxIndex + 1))
  }

  const prevSlide = () => {
    const maxIndex = Math.ceil(foods.length / 3) - 1
    setCurrentIndex((prev) => (prev - 1 + maxIndex + 1) % (maxIndex + 1))
  }

  if (!foods || foods.length === 0) {
    return <div className="carousel-empty">لا توجد أكلات</div>
  }

  const itemsPerSlide = 3
  const startIndex = currentIndex * itemsPerSlide
  const visibleFoods = foods.slice(startIndex, startIndex + itemsPerSlide)

  return (
    <div className={`food-carousel-container ${showDiscount ? 'discount' : ''}`}>
      <h2 className="carousel-title">{title}</h2>
      
      <div 
        className="carousel-wrapper"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <button className="carousel-btn prev" onClick={prevSlide}>‹</button>
        
        <div className="foods-grid">
          <AnimatePresence mode="wait">
            {visibleFoods.map((food, idx) => (
              <motion.div
                key={food._id || idx}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="food-card"
              >
                <div className="food-image">
                  {food.images?.[0] ? (
                    <img src={food.images[0]} alt={food.name} />
                  ) : (
                    <img 
                      src={`https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop&q=80`} 
                      alt={food.name}
                      onError={(e) => {
                        e.target.style.display = 'none'
                        e.target.nextSibling.style.display = 'flex'
                      }}
                    />
                  )}
                  <div className="placeholder-image" style={{ display: food.images?.[0] ? 'none' : 'flex' }}>🍲</div>
                  {showDiscount && (
                    <div className="discount-badge">خصم 20%</div>
                  )}
                </div>
                <div className="food-info">
                  <h4>{food.name}</h4>
                  <p className="food-description">{food.description || 'وصف غير متوفر'}</p>
                  <div className="food-footer">
                    <span className="food-price">{food.price} د.ت</span>
                    {showDiscount && (
                      <span className="old-price">{food.price * 1.25} د.ت</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <button className="carousel-btn next" onClick={nextSlide}>›</button>
      </div>

      <div className="carousel-dots">
        {Array.from({ length: Math.ceil(foods.length / itemsPerSlide) }).map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  )
}

export default FoodCarousel
