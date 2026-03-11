import React, { useState, useEffect } from "react";
import axios from "axios";
import './RestaurantEdit.css'
const RestaurantEdit = ({ token }) => {
  const [restaurant, setRestaurant] = useState({
    name: "",
    address: "",
    description: "",
    images: [],
    menu: []
  });
  const [newImage, setNewImage] = useState(null);
  const [newMenuItem, setNewMenuItem] = useState({ name: "", price: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // owner
  useEffect(() => {
    const fetchRestaurant = async () => {
      try {
        const res = await axios.get("/api/restaurants/my", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRestaurant(res.data.restaurant);
      } catch (err) {
        console.error(err);
        setError("تعذر جلب بيانات المطعم");
      }
    };
    fetchRestaurant();
  }, [token]);

  // رفع الصورة
  const handleImageChange = (e) => {
    setNewImage(e.target.files[0]);
  };

  // إضافة وجبة للقائمة
  const addMenuItem = () => {
    if (!newMenuItem.name || !newMenuItem.price) return;
    setRestaurant((prev) => ({
      ...prev,
      menu: [...prev.menu, newMenuItem],
    }));
    setNewMenuItem({ name: "", price: "" });
  };

  // حفظ التغييرات
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("name", restaurant.name);
      formData.append("address", restaurant.address);
      formData.append("description", restaurant.description);
      formData.append("menu", JSON.stringify(restaurant.menu)); // تحويل المينيو ل JSON
      if (newImage) formData.append("image", newImage);

      const res = await axios.put(`/api/restaurants/${restaurant._id}`, formData, {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
      });

      setRestaurant(res.data.restaurant); // تحديث البيانات بعد الحفظ
      alert("تم تحديث بيانات المطعم بنجاح!");
      setNewImage(null);
    } catch (err) {
      console.error(err);
      setError("حدث خطأ أثناء تحديث المطعم");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="restaurant-edit-page">
      <div className="restaurant-edit">
        <h2>تعديل بيانات المطعم</h2>
        {error && <div className="form-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>اسم المطعم</label>
              <input
                type="text"
                placeholder="اسم المطعم"
                value={restaurant.name}
                onChange={(e) => setRestaurant({ ...restaurant, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>العنوان</label>
              <input
                type="text"
                placeholder="العنوان"
                value={restaurant.address}
                onChange={(e) => setRestaurant({ ...restaurant, address: e.target.value })}
                required
              />
            </div>
          </div>
          <div className="form-group">
            <label>وصف المطعم</label>
            <textarea
              placeholder="وصف المطعم"
              value={restaurant.description}
              onChange={(e) => setRestaurant({ ...restaurant, description: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>صورة جديدة (اختياري)</label>
            <input type="file" accept="image/*" onChange={handleImageChange} />
          </div>

          <h3>إضافة وجبة للقائمة</h3>
          <div className="add-meal-row">
            <div className="form-group">
              <label>اسم الوجبة</label>
              <input
                type="text"
                placeholder="اسم الوجبة"
                value={newMenuItem.name}
                onChange={(e) => setNewMenuItem({ ...newMenuItem, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>السعر (د.ت)</label>
              <input
                type="number"
                placeholder="السعر"
                value={newMenuItem.price}
                onChange={(e) => setNewMenuItem({ ...newMenuItem, price: e.target.value })}
              />
            </div>
            <button type="button" className="add-meal-btn" onClick={addMenuItem}>
              إضافة وجبة
            </button>
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "جاري الحفظ..." : "حفظ التغييرات"}
            </button>
          </div>
        </form>

        <div className="menu-list-section">
          <h3>قائمة الوجبات الحالية</h3>
          {restaurant.menu.length === 0 && (
            <p className="menu-list-empty">لا توجد وجبات حتى الآن</p>
          )}
          <ul className="menu-list">
            {restaurant.menu.map((item, idx) => (
              <li key={idx}>
                <span>{item.name}</span>
                <span className="price">{item.price} د.ت</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RestaurantEdit;