import CartProvider from "./Context/CardContext"
import Home from "./pages/Home"
import MyCards from "./pages/MyCards";
import Practice from "./pages/Practice";
import Navbar from "./components/Navbar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


export default function App() {
  return (
    <Router>
      <CartProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cards" element={<MyCards />} />
          <Route path="/practice" element={<Practice />} />
        </Routes>
      </CartProvider>
    </Router>

  )
}