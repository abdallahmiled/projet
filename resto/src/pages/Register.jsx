import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { registerUser, registerOwner } from '../services/api'
import Footer from '../components/Footer'
import './Auth.css'

const Register = () => {
  const [isOwner, setIsOwner] = useState(false)  // ✅ تبديل User/Owner
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    restaurantName: ''  // ✅ للـ Owner
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      let response
      if (isOwner) {
        // ✅ Owner Registration
        const ownerData = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
          restaurantName: formData.restaurantName
        }
        response = await registerOwner(ownerData)

        // حفظ Token و user قبل redirect
        if (response.data.token) {
          localStorage.setItem('token', response.data.token)
          localStorage.setItem('user', JSON.stringify(response.data.user))
        }

        // Redirect مباشرة لصفحة إدارة المطعم
        navigate('/restaurant/edit')
      } else {
        // ✅ User Registration
        const userData = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          phone: formData.phone
        }
        response = await registerUser(userData)

        // حفظ Token و user
        if (response.data.token) {
          localStorage.setItem('token', response.data.token)
          localStorage.setItem('user', JSON.stringify(response.data.user))
        }

        // Redirect لصفحة Home بعد تسجيل المستخدم العادي
        navigate('/')
      }

    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ في التسجيل')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <h2>{isOwner ? 'تسجيل صاحب مطعم' : 'إنشاء حساب جديد'}</h2>
          
          {/* Toggle Buttons */}
          <div className="role-toggle">
            <button 
              type="button"
              className={!isOwner ? 'toggle-btn active' : 'toggle-btn'}
              onClick={() => setIsOwner(false)}
            >
              عميل عادي
            </button>
            <button 
              type="button"
              className={isOwner ? 'toggle-btn active' : 'toggle-btn'}
              onClick={() => setIsOwner(true)}
            >
              صاحب مطعم
            </button>
          </div>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>الاسم الكامل</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="أدخل اسمك"
              />
            </div>

            <div className="form-group">
              <label>البريد الإلكتروني</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="example@email.com"
              />
            </div>

            <div className="form-group">
              <label>رقم الهاتف (اختياري)</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="55xxx xxx"
              />
            </div>

            <div className="form-group">
              <label>كلمة المرور</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength="6"
                placeholder="6 أحرف على الأقل"
              />
            </div>

            {/* Restaurant Name - للـ Owner فقط */}
            {isOwner && (
              <div className="form-group">
                <label>اسم المطعم</label>
                <input
                  type="text"
                  name="restaurantName"
                  value={formData.restaurantName}
                  onChange={handleChange}
                  required
                  placeholder="مثال: مطعم الحاج Slim"
                />
              </div>
            )}

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading 
                ? 'جاري الإنشاء...' 
                : (isOwner ? 'إنشاء حساب صاحب مطعم' : 'إنشاء الحساب')
              }
            </button>
          </form>

          <p className="auth-link">
            لديك حساب بالفعل؟ <Link to="/login">تسجيل الدخول</Link>
          </p>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Register