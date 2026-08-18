import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import AddProduct from './pages/AddProduct'
import EditProduct from './pages/EditProduct'
import ProductDetails from './pages/ProductDetails'
import Orders from './pages/Orders'

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <main>
        <Routes>

          <Route path="/" element={<Dashboard />} />

          <Route path="/products" element={<Products />} />

          <Route path="/products/add" element={<AddProduct />} />

          <Route path="/products/edit/:id" element={<EditProduct />} />

          <Route path="/products/:id" element={<ProductDetails />} />

          <Route path="/orders" element={<Orders />} />

        </Routes>
      </main>

    </BrowserRouter>
  )
}

export default App