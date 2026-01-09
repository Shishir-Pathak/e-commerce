import { useState } from 'react'
import Hero from "./components/Hero"
import './App.css'
import { Routes, Route } from "react-router-dom";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import CheckOut from "./components/CheckOut";
import Login from "./components/Login";
import Signup from "./pages/Signup";
import Features from "./components/Features";
import Marketplace from "./components/Marketplace";









function App() {

  return (
    <>
    <Routes>
  <Route path="/" element={<Hero />} />
  <Route path="/product" element={<ProductDetails />} />
    <Route path="/cart" element={<Cart/>} />
        <Route path="/CheckOut" element={<CheckOut/>} />
                <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<Signup />} />
                <Route path="/features" element={<Features />} />
                <Route path="/marketplace" element={<Marketplace />} />





  </Routes>
    </>
  )
}

export default App
