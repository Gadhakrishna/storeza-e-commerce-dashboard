import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProductById } from '../api/axiosService'

function ProductDetails() {

  const { id } = useParams()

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
        Product Details
      </h2>

      <p className="text-secondary mb-4">
        View product information
      </p>

      <div className="card border-0 shadow-sm">

        <div className="card-body">

          <div className="row g-4">

            <div className="col-md-4">

              <img
                src={product.image}
                alt={product.name}
                className="img-fluid rounded"
              />

            </div>

            <div className="col-md-8">

              <h3 className="fw-semibold">
                {product.name}
              </h3>

              <p className="text-secondary">
                {product.category}
              </p>

              <h4 className="mb-3">
                ₹{product.price.toLocaleString('en-IN')}
              </h4>

              <p>
                <strong>Stock:</strong> {product.stock}
              </p>

              <p>
                <strong>Rating:</strong> ⭐ {product.rating}
              </p>

              <p>
                <strong>Sales:</strong> {product.sales}
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default ProductDetails