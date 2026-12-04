import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import VerifySerialPage from './pages/VerifySerialPage';
import BlogPage from './pages/BlogPage';
import CheckoutPage from './pages/CheckoutPage';
import PoliciesPage from './pages/PoliciesPage';
import AdminPage from './pages/AdminPage';

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/verify" element={<VerifySerialPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/policies" element={<PoliciesPage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </HashRouter>
    </StoreProvider>
  );
}
