import React from 'react'
import { useNavigate } from 'react-router-dom'
import { addProduct } from '../api/axiosService'
import ProductForm from '../components/ProductForm'

function AddProduct() {

  const navigate = useNavigate()

  const initialData = {
    name: '',
    category: '',
    price: '',
    stock: '',
    rating: '',
    image: ''
  }

  const handleSubmit = async (product) => {

    try {

      await addProduct({
        ...product,
        price: Number(product.price),
        stock: Number(product.stock),
        rating: Number(product.rating),
        sales: 0
      })

      navigate('/products')

    } catch (error) {

      console.log('Error adding product:', error)

    }

  }

  return (
    <div className="container-fluid">

      <h2 className="fw-semibold mb-1">
        Add Product
      </h2>

      <p className="text-secondary mb-4">
        Add a new electronics product
      </p>

      <div className="card border-0 shadow-sm">

        <div className="card-body">

          <ProductForm
            initialData={initialData}
            onSubmit={handleSubmit}
            buttonText="Add Product"
          />

        </div>

      </div>

    </div>
  )
}

export default AddProduct