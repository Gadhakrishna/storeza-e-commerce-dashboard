import React from 'react'
import { MdDashboard } from "react-icons/md";
import { FiPackage } from "react-icons/fi";
import { FaShoppingCart } from "react-icons/fa";
import { FiSearch, FiBell } from "react-icons/fi";

function Navbar() {
  return (
    <>
        <div className='sidebar'>
        <div className='logo'>
            STOREZA
        </div>
        <div className='menu-title'>
            E-commerce Management Dashboard
        </div>
        <nav>
            <a href="/" className='menu-item active'><MdDashboard /> <span>Dashboard</span></a>
            <a href="/products" className='menu-item'><FiPackage /> <span>Products</span></a>
            <a href="/orders" className='menu-item'><FaShoppingCart /> <span>Orders</span></a>
        </nav>
    </div>
    <header style={{ marginLeft: "240px" }} className='bg-white border-bottom d-flex' >
        <div className='container-fluid px-4 py-4 d-flex flex-row justify-content-between align-items-center '>
              <h5 className='mb-0 fw-semibold'>E-commerce Dashboard</h5>
        </div>

        <div className='d-flex flex-row align-items-center gap-4 mx-4'>
              <FiSearch size={20} className='text-secondary'/>
              <FiBell size={20} className='text-secondary' />

              <div
              className='rounded-circle d-flex align-items-center justify-content-center'
              style={{width: "36px", height: "36px", backgroundColor: "#eef2ff", color: "#4f46e5", fontWeight: "600"}}>
              A
            </div>
          </div>
    </header>
    </>
    

  )
}

export default Navbar
