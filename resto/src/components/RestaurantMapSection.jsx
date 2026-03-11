import { useState, useMemo } from 'react'
import './RestaurantMapSection.css'

const RestaurantMapSection = ({ restaurants }) => {
  const [selectedIndex, setSelectedIndex] = useState(0)

  const selectedRestaurant = useMemo(
    () => restaurants && restaurants.length > 0 ? restaurants[selectedIndex] : null,
    [restaurants, selectedIndex]
  )

  if (!restaurants || restaurants.length === 0) {
    return null
  }

  const hasLocation =
    selectedRestaurant?.location &&
    typeof selectedRestaurant.location.lat === 'number' &&
    typeof selectedRestaurant.location.lng === 'number'

  const mapSrc = hasLocation
    ? `https://www.google.com/maps?q=${selectedRestaurant.location.lat},${selectedRestaurant.location.lng}&hl=fr&z=15&output=embed`
    : 'https://www.google.com/maps?q=Gabes,Tunisia&hl=fr&z=12&output=embed'

  return (
    <section className="restaurant-map-section">
      <div className="restaurant-map-wrapper">
        {/* الخريطة على اليسار */}
        <div className="map-container">
          <iframe
            title="Restaurant location"
            src={mapSrc}
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* معلومات المطعم المختار على اليمين */}
        <div className="restaurant-details">
          <div className="details-image">
            {selectedRestaurant.images?.[0] ? (
              <img
                src={selectedRestaurant.images[0]}
                alt={selectedRestaurant.name}
              />
            ) : (
              <img
                src="https://images.unsplash.com/photo-1520209268518-7b02c0f0b4c4?w=600&h=400&fit=crop&q=80"
                alt={selectedRestaurant.name}
              />
            )}
          </div>

          <div className="details-content">
            <h2>{selectedRestaurant.name}</h2>
            <p className="details-address">
              {selectedRestaurant.address} — {selectedRestaurant.city || 'Gabes'}
            </p>
            {selectedRestaurant.phone && (
              <p className="details-contact">
                📞 <a href={`tel:${selectedRestaurant.phone}`}>{selectedRestaurant.phone}</a>
              </p>
            )}
            <p className="details-email">
              ✉️ reservations@gabesfood.tn
            </p>

            <div className="details-hours">
              <h4>ساعات العمل</h4>
              <p>Mon – Thu: 10:00 am — 01:00 am</p>
              <p>Fri – Sun: 10:00 am — 02:00 am</p>
            </div>

            <a
              className="view-map-btn"
              href={
                hasLocation
                  ? `https://www.google.com/maps?q=${selectedRestaurant.location.lat},${selectedRestaurant.location.lng}`
                  : `https://www.google.com/maps?q=${encodeURIComponent(
                      selectedRestaurant.address || 'Gabes Tunisia'
                    )}`
              }
              target="_blank"
              rel="noreferrer"
            >
              VIEW MAP
            </a>
          </div>

          {/* لائحة المطاعم تحت التفاصيل */}
          <div className="restaurant-list-strip">
            {restaurants.map((resto, idx) => (
              <button
                key={resto._id || idx}
                className={
                  'strip-item ' + (idx === selectedIndex ? 'active' : '')
                }
                onClick={() => setSelectedIndex(idx)}
              >
                <span className="strip-name">{resto.name}</span>
                <span className="strip-type">{resto.speciality}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default RestaurantMapSection