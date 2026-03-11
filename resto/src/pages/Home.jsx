// Home.jsx - الصفحة الرئيسية (Carousels + Menu Books)
import { useState, useEffect } from 'react'
import { getRestaurants, getFoods, getRestaurantMenu } from '../services/api'
import RestaurantCarousel from '../components/RestaurantCarrousel'
import FoodCarousel from '../components/FoodCarrousel'
import MenuBook from '../components/MenuBook'
import Footer from '../components/Footer'
import './Home.css'
import RestaurantMapSection from '../components/RestaurantMapSection'

const Home = () => {
  const [restaurants, setRestaurants] = useState([])
  const [foods, setFoods] = useState([])
  const [selectedRestaurant, setSelectedRestaurant] = useState(null)
  const [selectedMenu, setSelectedMenu] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [restaurantsRes, foodsRes] = await Promise.all([
        getRestaurants(),
        getFoods()
      ])
      
      setRestaurants(restaurantsRes.data || [])
      setFoods(foodsRes.data || [])
      setLoading(false)
    } catch (error) {
      console.error('Error fetching data:', error)
      // إذا الـ API ما يخدمش، نعرض رسالة واضحة
      if (error.message.includes('Network Error') || error.code === 'ECONNREFUSED') {
        alert('⚠️ لا يمكن الاتصال بالخادم. تأكد أن الـ back-end يخدم على http://localhost:5000')
      }
      setRestaurants([])
      setFoods([])
      setLoading(false)
    }
  }

  const handleRestaurantClick = async (restaurantId) => {
    try {
      const menuRes = await getRestaurantMenu(restaurantId)
      const restaurant = restaurants.find(r => r._id === restaurantId)
      setSelectedRestaurant(restaurant)
      setSelectedMenu(menuRes.data.menu || [])
    } catch (error) {
      console.error('Error fetching menu:', error)
    }
  }

  const closeMenuBook = () => {
    setSelectedRestaurant(null)
    setSelectedMenu(null)
  }

  if (loading) {
    return <div className="loading">جاري التحميل...</div>
  }

  // الأكلات الشهيرة (أول 6)
  const popularFoods = foods.slice(0, 6)
  
  // الأكلات في تخفيض (يمكن تضيف شرط حقيقي)
  const discountFoods = foods.filter(food => food.isAvailable).slice(0, 6)

  return (
    <div className="home-page">
      <header className="home-header">
        <h1>🍽️ دليل المأكولات المحلية - قابس</h1>
        <p>اكتشف أفضل المطاعم والمأكولات التقليدية في مدينتك</p>
      </header>

      {/* Carousel المطاعم */}
      <section id="restaurants-section">
        <RestaurantCarousel restaurants={restaurants} />
      </section>

      {/* Carousel الأكلات الشهيرة */}
      <section>
        <FoodCarousel 
          foods={popularFoods} 
          title="أشهر المأكولات" 
        />
      </section>

      {/* Carousel التخفيضات */}
      <section id="offers-section">
        <FoodCarousel 
          foods={discountFoods} 
          title="عروض خاصة 🎉" 
          showDiscount={true}
        />
      </section>

      {/* Menu Books للمطاعم */}
      <section className="menu-books-section">
        <h2 className="section-title">قوائم المطاعم</h2>
        <div className="restaurants-grid">
          {restaurants.map((restaurant) => (
            <div 
              key={restaurant._id} 
              className="restaurant-card-small"
              onClick={() => handleRestaurantClick(restaurant._id)}
            >
              <div className="restaurant-image-small">
                {restaurant.images?.[0] ? (
                  <img src={restaurant.images[0]} alt={restaurant.name} />
                ) : (
                  <img 
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop&q=80" 
                    alt={restaurant.name}
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.nextSibling.style.display = 'flex'
                    }}
                  />
                )}
                <div className="placeholder-small" style={{ display: restaurant.images?.[0] ? 'none' : 'flex' }}>🍽️</div>
              </div>
              <div className="restaurant-info-small">
                <h3>{restaurant.name}</h3>
                <p>{restaurant.speciality}</p>
                <button className="view-menu-btn">عرض القائمة</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Menu Book Modal */}
      {selectedRestaurant && selectedMenu && (
        <div className="menu-book-modal" onClick={closeMenuBook}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeMenuBook}>✕</button>
            <MenuBook restaurant={selectedRestaurant} menu={selectedMenu} />
          </div>
        </div>
      )}
        <RestaurantMapSection restaurants={restaurants} />
      <Footer />
    </div>
  )
}

export default Home
