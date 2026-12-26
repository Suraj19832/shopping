import React, { Suspense, lazy, useEffect } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import ProtectedRoute from "./Services/ProtectedRoute";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import Home from "./Pages/Home";

const Products = lazy(() => import("./Pages/Products"));
const ProductDetails = lazy(() => import("./Pages/ProductDetails"));
const Mens = lazy(() => import("./Pages/Mens"));
const About = lazy(() => import("./Pages/About"));
const Cart = lazy(() => import("./Pages/Cart"));
const Checkout = lazy(() => import("./Pages/Checkout"));
const NotFound = lazy(() => import("./Pages/NotFound"));
const SignUp = lazy(() => import("./Components/SignUp"));
const SignIn = lazy(() => import("./Components/SignIn"));
const Profile = lazy(() => import("./Components/Profile"));

function ScrollToTop() {
  const { pathname } = useLocation();
  // Braces matter: newer browsers return a promise from scrollTo, and an effect
  // must not return anything except a cleanup function.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
              <Suspense
                fallback={
                  <p role="status" className="page text-center">
                    Loading…
                  </p>
                }
              >
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/products/:id" element={<ProductDetails />} />
                  <Route path="/mens" element={<Mens />} />
                  <Route path="/about" element={<About />} />
                  {/* The About page used to live at /womens. */}
                  <Route
                    path="/womens"
                    element={<Navigate to="/about" replace />}
                  />
                  <Route path="/signup" element={<SignUp />} />
                  <Route path="/signin" element={<SignIn />} />
                  <Route path="/cartItems" element={<Cart />} />
                  <Route element={<ProtectedRoute />}>
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/profile" element={<Profile />} />
                  </Route>
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
