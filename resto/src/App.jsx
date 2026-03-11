import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import RestaurantsList from "./pages/RestaurantsList";
import "./App.css";
import RestaurantEdit from "./pages/RestaurantEdit";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/restaurants" element={<RestaurantsList />} />
        <Route path="/restaurant/edit" element={<RestaurantEdit />} />{" "}
        
      </Routes>
    </Router>
  );
}

export default App;
