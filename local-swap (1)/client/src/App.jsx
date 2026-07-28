import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import PostItem from "./pages/PostItem.jsx";
import ItemDetail from "./pages/ItemDetail.jsx";
import MyListings from "./pages/MyListings.jsx";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/post" element={<PostItem />} />
          <Route path="/items/:id" element={<ItemDetail />} />
          <Route path="/my-listings" element={<MyListings />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
