// Login.jsx - تسجيل دخول User + Owner مع توجيه ذكي
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { loginUser } from '../services/api'
import Footer from '../components/Footer'
import './Auth.css'

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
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
      const response = await loginUser(formData)
      
      // حفظ الـ token + user data
      if (response.data.token) {
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('user', JSON.stringify(response.data.user))
      }

      // ✅ توجيه ذكي حسب الـ role
      const userRole = response.data.user.role
      if (userRole === 'owner') {
        navigate('/owner/dashboard')  // Owner Dashboard
      } else {
        navigate('/')                 // User Home
      }
    } catch (err) {
      setError(err.response?.data?.msg || 'بيانات الدخول غير صحيحة')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <h2>تسجيل الدخول</h2>
          
          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit}>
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
              <label>كلمة المرور</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="••••••••"
              />
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
            </button>
          </form>

          <p className="auth-link">
            ليس لديك حساب؟ 
            <Link to="/register/user"> سجل كعميل</Link> | 
            <Link to="/register/owner"> سجل كصاحب مطعم</Link>
          </p>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Login
