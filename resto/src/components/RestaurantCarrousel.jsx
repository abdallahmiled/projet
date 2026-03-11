// RestaurantCarousel.jsx - Carousel المطاعم (يتحرك تلقائياً، يمكن إيقافه)
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './RestaurantCarrousel.css'

const RestaurantCarousel = ({ restaurants }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused || restaurants.length === 0) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % restaurants.length)
    }, 4000) // يتحرك كل 4 ثواني

    return () => clearInterval(interval)
  }, [isPaused, restaurants.length])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % restaurants.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + restaurants.length) % restaurants.length)
  }

  if (!restaurants || restaurants.length === 0) {
    return <div className="carousel-empty">لا توجد مطاعم</div>
  }

  return (
    <div className="restaurant-carousel-container">
      <h2 className="carousel-title">مطاعم قابس</h2>
      
      <div 
        className="carousel-wrapper"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <button className="carousel-btn prev" onClick={prevSlide}>‹</button>
        
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
            className="carousel-slide"
          >
            <div className="restaurant-card">
              <div className="restaurant-image">
                {restaurants[currentIndex].images?.[0] ? (
                  <img src={restaurants[currentIndex].images[0]} alt={restaurants[currentIndex].name} />
                ) : (
                  <img 
                    src={`https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop&q=80`} 
                    alt={restaurants[currentIndex].name}
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.nextSibling.style.display = 'flex'
                    }}
                  />
                )}
                <div className="placeholder-image" style={{ display: restaurants[currentIndex].images?.[0] ? 'none' : 'flex' }}>🍽️</div>
              </div>
              <div className="restaurant-info">
                <h3>{restaurants[currentIndex].name}</h3>
                <p className="speciality">{restaurants[currentIndex].speciality}</p>
                <p className="address">{restaurants[currentIndex].address}</p>
                <div className="rating">
                  ⭐ {restaurants[currentIndex].averageRating?.toFixed(1) || '0.0'}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <button className="carousel-btn next" onClick={nextSlide}>›</button>
      </div>

      <div className="carousel-dots">
        {restaurants.map((_, index) => (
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

export default RestaurantCarousel
