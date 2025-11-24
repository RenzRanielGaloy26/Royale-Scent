import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Register from "./components/Register";
import Login from "./components/login";
import VerifyEmail from "./components/verify-email";
import ForgotPassword from "./components/Forgot-Password";
import VerifyForgotPassword from "./components/Verify-Forgot-Password";
import ResetPassword from "./components/Reset-Password";
import LandingPage from "./pages/Landing";
import Homepage from "./pages/Homepage";
import ProductDetails from "./pages/Product-Details";
import Checkout from "./pages/checkout";
import CartPage from "./pages/cart";
import ProfilePage from "./pages/profilepage";
import AdminDashboard from "./pages/Dashboard";
import WomenFragrance from "./pages/Women-Fragrance";
import AboutUs from "./pages/AboutUs";

function App() {
  return (
    <Router>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/Homepage" element={<Homepage />} />
        
        <Route path="/Women-Fragrance" element={<WomenFragrance />} />
        
        <Route path="/AboutUs" element={<AboutUs />} />
        <Route path="/product/:id" element={<ProductDetails />} />

        <Route path="/checkout" element={<Checkout />} />
        <Route path="/cart" element={<CartPage />} />

        <Route path="/profilepage" element={<ProfilePage />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/Forgot-Password" element={<ForgotPassword />} />
        <Route
          path="/verify-forgot-password"
          element={<VerifyForgotPassword />}
        />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/Dashboard" element={<AdminDashboard />} />
        <Route
          path="*"
          element={<div className="text-center py-40">Page Not Found</div>}
        />
      </Routes>
    </Router>
  );
}

export default App;
