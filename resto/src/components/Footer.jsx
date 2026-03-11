
import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>دليل المأكولات المحلية - قابس</h3>
          <p>
            منصة شاملة لاكتشاف أفضل المطاعم والمأكولات المحلية في مدينة قابس.
            استمتع بتجربة طعام أصيلة وتقليدية.
          </p>
        </div>

        <div className="footer-section">
          <h4>روابط سريعة</h4>
          <ul>
            <li><Link to="/">الصفحة الرئيسية</Link></li>
            <li><Link to="/login">تسجيل الدخول</Link></li>
            <li><Link to="/register">إنشاء حساب</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>أنواع المأكولات</h4>
          <ul>
            <li>ملاوي</li>
            <li>شباتي</li>
            <li>فريكاسي</li>
            <li>بريكة</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>تواصل معنا</h4>
          <p>📧 info@gabesfood.tn</p>
          <p>📱 +216 XX XXX XXX</p>
          <div className="social-links">
            {/* <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="Twitter">🐦</a> */}
            <a href="https://facebook.com/restogabes" target="_blank" rel="noopener noreferrer" aria-label="Facebook">📘</a>
            <a href="https://instagram.com/restogabes" target="_blank" rel="noopener noreferrer" aria-label="Instagram">📷</a>
            <a href="https://twitter.com/restogabes" target="_blank" rel="noopener noreferrer" aria-label="Twitter">🐦</a>

          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 دليل المأكولات المحلية - قابس. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  )
}

export default Footer
