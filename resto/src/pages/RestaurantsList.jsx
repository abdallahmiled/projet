// RestaurantsList.jsx - صفحة قائمة المطاعم الكاملة مع إضافة مطعم جديد
import { useState, useEffect } from 'react'
import { getRestaurants, getRestaurantMenu } from '../services/api'
import { createRestaurant } from '../services/api'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import MenuBook from '../components/MenuBook'
import './RestaurantsList.css'

const RestaurantsList = () => {
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const [selectedRestaurant, setSelectedRestaurant] = useState(null)
  const [selectedMenu, setSelectedMenu] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    speciality: 'mlawi',
    address: '',
    city: 'Gabes',
    phone: '',
    location: { lat: '', lng: '' },
    images: []
  })
  const [formError, setFormError] = useState('')
  const [formLoading, setFormLoading] = useState(false)

  useEffect(() => {
    fetchRestaurants()
  }, [])

  const fetchRestaurants = async () => {
    try {
      const res = await getRestaurants()
      setRestaurants(res.data || [])
      setLoading(false)
    } catch (error) {
      console.error('Error fetching restaurants:', error)
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    if (name === 'lat' || name === 'lng') {
      setFormData({
        ...formData,
        location: {
          ...formData.location,
          [name]: parseFloat(value) || ''
        }
      })
    } else {
      setFormData({
        ...formData,
        [name]: value
      })
    }
    setFormError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    setFormLoading(true)

    // التحقق من الحقول المطلوبة
    if (!formData.name || !formData.address || !formData.location.lat || !formData.location.lng) {
      setFormError('الرجاء ملء جميع الحقول المطلوبة')
      setFormLoading(false)
      return
    }

    try {
      await createRestaurant({
        ...formData,
        location: {
          lat: parseFloat(formData.location.lat),
          lng: parseFloat(formData.location.lng)
        }
      })
      
      // نجاح - نحدّث القائمة ونغلق الفورم
      await fetchRestaurants()
      setShowAddForm(false)
      setFormData({
        name: '',
        description: '',
        speciality: 'mlawi',
        address: '',
        city: 'Gabes',
        phone: '',
        location: { lat: '', lng: '' },
        images: []
      })
      alert('✅ تم إضافة المطعم بنجاح!')
    } catch (error) {
      setFormError(error.response?.data?.message || 'حدث خطأ أثناء إضافة المطعم')
    } finally {
      setFormLoading(false)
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
    return (
      <>
        <Navbar />
        <div className="loading">جاري التحميل...</div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <div className="restaurants-list-page">
        <div className="page-header">
          <h1>قائمة المطاعم</h1>
          <button className="add-restaurant-btn" onClick={() => setShowAddForm(!showAddForm)}>
            {showAddForm ? 'إلغاء' : '+ إضافة مطعم جديد'}
          </button>
        </div>

        {/* Form إضافة مطعم */}
        {showAddForm && (
          <div className="add-restaurant-form">
            <h2>إضافة مطعم جديد</h2>
            {formError && <div className="form-error">{formError}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>اسم المطعم *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="مثال: مطعم الملاوي الأصيل"
                  />
                </div>
                <div className="form-group">
                  <label>الاختصاص *</label>
                  <select
                    name="speciality"
                    value={formData.speciality}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="mlawi">ملاوي</option>
                    <option value="chapati">شباتي</option>
                    <option value="fricasse">فريكاسي</option>
                    <option value="brik">بريكة</option>
                    <option value="autre">أخرى</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>الوصف</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="وصف المطعم..."
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>العنوان *</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    placeholder="مثال: شارع الحبيب بورقيبة، قابس"
                  />
                </div>
                <div className="form-group">
                  <label>المدينة</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Gabes"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>رقم الهاتف</label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="22123456"
                  />
                </div>
                <div className="form-group">
                  <label>خط العرض (Latitude) *</label>
                  <input
                    type="number"
                    name="lat"
                    value={formData.location.lat}
                    onChange={handleInputChange}
                    required
                    step="any"
                    placeholder="33.8815"
                  />
                </div>
                <div className="form-group">
                  <label>خط الطول (Longitude) *</label>
                  <input
                    type="number"
                    name="lng"
                    value={formData.location.lng}
                    onChange={handleInputChange}
                    required
                    step="any"
                    placeholder="10.0983"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="submit-btn" disabled={formLoading}>
                  {formLoading ? 'جاري الإضافة...' : 'إضافة المطعم'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* قائمة المطاعم */}
        <div className="restaurants-list">
          {restaurants.map((restaurant) => {
            const hasLocation =
              restaurant.location &&
              typeof restaurant.location.lat === 'number' &&
              typeof restaurant.location.lng === 'number'

            const mapSrc = hasLocation
              ? `https://www.google.com/maps?q=${restaurant.location.lat},${restaurant.location.lng}&hl=fr&z=15&output=embed`
              : `https://www.google.com/maps?q=${encodeURIComponent(restaurant.address || 'Gabes Tunisia')}&hl=fr&z=12&output=embed`

            return (
              <div key={restaurant._id} className="restaurant-item">
                <div className="restaurant-item-map">
                  <iframe
                    title={`${restaurant.name} location`}
                    src={mapSrc}
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>

                <div className="restaurant-item-info">
                  <div className="item-image">
                    {restaurant.images?.[0] ? (
                      <img src={restaurant.images[0]} alt={restaurant.name} />
                    ) : (
                      <img
                        src="https://images.unsplash.com/photo-1520209268518-7b02c0f0b4c4?w=400&h=300&fit=crop&q=80"
                        alt={restaurant.name}
                      />
                    )}
                  </div>

                  <div className="item-content">
                    <h2>{restaurant.name}</h2>
                    <p className="item-speciality">{restaurant.speciality}</p>
                    <p className="item-address">
                      📍 {restaurant.address} — {restaurant.city || 'Gabes'}
                    </p>
                    {restaurant.phone && (
                      <p className="item-phone">
                        📞 <a href={`tel:${restaurant.phone}`}>{restaurant.phone}</a>
                      </p>
                    )}
                    <div className="item-rating">
                      ⭐ {restaurant.averageRating?.toFixed(1) || '0.0'} 
                      ({restaurant.reviewsCount || 0} تقييم)
                    </div>

                    <div className="item-actions">
                      <button
                        className="view-menu-btn"
                        onClick={() => handleRestaurantClick(restaurant._id)}
                      >
                        عرض القائمة
                      </button>
                      <a
                        className="view-map-btn"
                        href={
                          hasLocation
                            ? `https://www.google.com/maps?q=${restaurant.location.lat},${restaurant.location.lng}`
                            : `https://www.google.com/maps?q=${encodeURIComponent(restaurant.address || 'Gabes Tunisia')}`
                        }
                        target="_blank"
                        rel="noreferrer"
                      >
                        فتح في Google Maps
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {restaurants.length === 0 && (
          <div className="empty-state">
            <p>لا توجد مطاعم مسجلة بعد</p>
            <button className="add-first-btn" onClick={() => setShowAddForm(true)}>
              إضافة أول مطعم
            </button>
          </div>
        )}
      </div>

      {/* Menu Book Modal */}
      {selectedRestaurant && selectedMenu && (
        <div className="menu-book-modal" onClick={closeMenuBook}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeMenuBook}>✕</button>
            <MenuBook restaurant={selectedRestaurant} menu={selectedMenu} />
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}

export default RestaurantsList