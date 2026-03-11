// Navbar.jsx - شريط التنقل العلوي
import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { getRestaurants, getFoods } from '../services/api'
import './Navbar.css'
import logoProjet from './logo-projet.png'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [showResults, setShowResults] = useState(false)
  const [allRestaurants, setAllRestaurants] = useState([])
  const [allFoods, setAllFoods] = useState([])
  const searchRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    // جلب كل المطاعم والأكلات للبحث
    const fetchData = async () => {
      try {
        const [restaurantsRes, foodsRes] = await Promise.all([
          getRestaurants(),
          getFoods()
        ])
        setAllRestaurants(restaurantsRes.data || [])
        setAllFoods(foodsRes.data || [])
      } catch (error) {
        console.error('Error fetching search data:', error)
      }
    }
    fetchData()
  }, [])

  useEffect(() => {
    // البحث في المطاعم والأكلات
    if (searchQuery.trim() === '') {
      setSearchResults([])
      setShowResults(false)
      return
    }

    const query = searchQuery.toLowerCase()
    const results = []

    // البحث في المطاعم
    allRestaurants.forEach(restaurant => {
      if (
        restaurant.name?.toLowerCase().includes(query) ||
        restaurant.speciality?.toLowerCase().includes(query) ||
        restaurant.address?.toLowerCase().includes(query)
      ) {
        results.push({ type: 'restaurant', data: restaurant })
      }
    })

    // البحث في الأكلات
    allFoods.forEach(food => {
      if (
        food.name?.toLowerCase().includes(query) ||
        food.description?.toLowerCase().includes(query) ||
        food.category?.toLowerCase().includes(query)
      ) {
        results.push({ type: 'food', data: food })
      }
    })

    setSearchResults(results.slice(0, 8)) // أول 8 نتائج
    setShowResults(results.length > 0)
  }, [searchQuery, allRestaurants, allFoods])

  useEffect(() => {
    // إغلاق النتائج عند النقر خارجها
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  const user = localStorage.getItem('user')
    ? JSON.parse(localStorage.getItem('user'))
    : null

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/')
    setIsMobileMenuOpen(false)
  }

  return (
    <motion.nav
      className={`navbar ${isScrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon"><img src={logoProjet} alt="Restaurant logo" className='logo-image' /></span>
          <span className="logo-text">دليل قابس</span>
        </Link>

        {/* Search Bar */}
        <div className="navbar-search" ref={searchRef}>
          <input
            type="text"
            placeholder="ابحث عن مطعم أو أكلة..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => searchQuery && setShowResults(true)}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
          
          <AnimatePresence>
            {showResults && searchResults.length > 0 && (
              <motion.div
                className="search-results"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {searchResults.map((result, idx) => (
                  <div
                    key={idx}
                    className="search-result-item"
                    onClick={() => {
                      setSearchQuery('')
                      setShowResults(false)
                      
                      if (location.pathname !== '/') {
                        navigate('/')
                      }
                      
                      setTimeout(() => {
                        if (result.type === 'restaurant') {
                          const el = document.getElementById('restaurants-section')
                          if (el) {
                            el.scrollIntoView({ behavior: 'smooth', block: 'start' })
                            // Highlight المطعم المحدد (اختياري)
                            window.highlightRestaurant = result.data._id
                          }
                        } else {
                          // للأكلات، ننتقل لقسم العروض أو نبحث في الصفحة
                          const el = document.getElementById('offers-section')
                          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
                        }
                      }, location.pathname !== '/' ? 300 : 100)
                    }}
                  >
                    <span className="result-icon">
                      {result.type === 'restaurant' ? '🍽️' : '🍲'}
                    </span>
                    <div className="result-info">
                      <div className="result-name">{result.data.name}</div>
                      <div className="result-type">
                        {result.type === 'restaurant' 
                          ? `مطعم - ${result.data.speciality}` 
                          : `أكلة - ${result.data.category}`}
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <ul className={`navbar-menu ${isMobileMenuOpen ? 'active' : ''}`}>
           <li>
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>
              الصفحة الرئيسية
            </Link>
          </li>
          <li>
            <Link to="/restaurants" onClick={() => setIsMobileMenuOpen(false)}>
              قائمة المطاعم
            </Link>
          </li>
          <li>
            <button onClick={() => scrollToSection('restaurants-section')}>
              المطاعم
            </button>
          </li>
          <li>
            <button onClick={() => scrollToSection('offers-section')}>
              العروض
            </button>
          </li>
          <li>
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>
              الصفحة الرئيسية
            </Link>
          </li>
          {user ? (
            <>
              <li className="user-info">
                <span>مرحباً، {user.name}</span>
              </li>
              <li>
                <button className="btn-logout" onClick={handleLogout}>
                  تسجيل الخروج
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link
                  to="/login"
                  className="btn-login"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  تسجيل الدخول
                </Link>
              </li> 
              <li>
                <Link
                  to="/register"
                  className="btn-register"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  إنشاء حساب
                </Link>
              </li>
            </>
          )}
        </ul>

        <button
          className="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </motion.nav>
  )
}

export default Navbar
