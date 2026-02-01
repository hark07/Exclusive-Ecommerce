import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Footer from './components/Footer'
import Product from './pages/Product'
import ProductCard from './pages/ProductCard'
import Cart from './pages/Cart'
import CheckoutPage from './pages/CheckoutPage'
import WishList from './pages/WishList'
import Account from './pages/Account'
import SignUp from './pages/SignUp'
import Login from './pages/Login'

function App() {

  return (
    <>
    <Navbar />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/product' element={<Product />} />
      <Route path='/about' element={<About />} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/product/:id' element={<ProductCard />} />
      <Route path='/cart' element={<Cart />} />
      <Route path='/checkout' element={<CheckoutPage />} />
      <Route path='/wishlist' element={<WishList />} />
      <Route path='/account' element={<Account />} />
      <Route path='/signup' element={<SignUp />} />
      <Route path='/login' element={<Login />} />
    </Routes>
    <Footer />
    </>
  )
}

export default App
