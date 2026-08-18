import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getProductById, updateProduct } from '../api/axiosService'
import ProductForm from '../components/ProductForm'

function EditProduct() {

  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await getProductById(id)
        setProduct(response.data)
      } catch (error) {
        console.log('Error:', error)
      }
    }
    fetchProduct()
  }, [id])

  const handleSubmit = async (updatedProduct) => {
    try {
      await updateProduct(id, {
        ...updatedProduct,
        price: Number(updatedProduct.price),
        stock: Number(updatedProduct.stock),
        rating: Number(updatedProduct.rating)
      })
      navigate('/products')
    } catch (error) {
      console.log('Error updating product:', error)
    }
  }

  if (!product) {
    return (
      <div className="container-fluid">
        <p>Loading product...</p>
      </div>
    )
  }

  return (
    <div className="container-fluid">

      <h2 className="fw-semibold mb-1">
        Edit Product
      </h2>
      <p className="text-secondary mb-4">
        Update electronics product details
      </p>

      <div className="card border-0 shadow-sm">
        <div className="card-body">
          <ProductForm
            initialData={product}
            onSubmit={handleSubmit}
            buttonText="Update Product"
          />
        </div>
      </div>
    </div>
  )
}

export default EditProduct