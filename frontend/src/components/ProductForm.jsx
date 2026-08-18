import React, { useEffect, useState } from 'react'

function ProductForm({ initialData, onSubmit, buttonText }) {
  const [product, setProduct] = useState(initialData)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    setProduct(initialData)
  }, [initialData])

  const handleChange = (e) => {
    const { name, value } = e.target

    setProduct({
      ...product,
      [name]: value
    })

  }

  const validate = () => {
    const newErrors = {}
    if (!product.name.trim()) {
      newErrors.name = 'Product name is required'
    }
    if (!product.category) {
      newErrors.category = 'Category is required'
    }
    if (product.price === '') {
      newErrors.price = 'Price is required'
    } else if (Number(product.price) <= 0) {
      newErrors.price = 'Price must be greater than 0'
    }
    if (product.stock === '') {
      newErrors.stock = 'Stock is required'
    } else if (Number(product.stock) < 0) {
      newErrors.stock = 'Stock cannot be negative'
    }
    if (product.rating === '') {
      newErrors.rating = 'Rating is required'
    } else if (
      Number(product.rating) < 0 ||
      Number(product.rating) > 5
    ) {
      newErrors.rating = 'Rating must be between 0 and 5'
    }
    if (!product.image.trim()) {
      newErrors.image = 'Image URL is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) {
      return
    }
    onSubmit(product)

  }

  const handleReset = () => {
    setProduct(initialData)
    setErrors({})
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label">
            Product Name
          </label>

          <input
            type="text"
            name="name"
            className="form-control"
            value={product.name}
            onChange={handleChange}
          />

          {errors.name && (
            <small className="text-danger">
              {errors.name}
            </small>
          )}
        </div>

        <div className="col-md-6">
          <label className="form-label">
            Category
          </label>
          <select
            name="category"
            className="form-select"
            value={product.category}
            onChange={handleChange}
          >
            <option value="">
              Select Category
            </option>
            <option value="Audio">
              Audio
            </option>
            <option value="Wearables">
              Wearables
            </option>
            <option value="Computer Accessories">
              Computer Accessories
            </option>
            <option value="Power Accessories">
              Power Accessories
            </option>
            <option value="Television">
              Television
            </option>
            <option value="Tablets">
              Tablets
            </option>
          </select>

          {errors.category && (
            <small className="text-danger">
              {errors.category}
            </small>
          )}
        </div>

        <div className="col-md-4">
          <label className="form-label">
            Price
          </label>

          <input
            type="number"
            name="price"
            className="form-control"
            value={product.price}
            onChange={handleChange}
          />
          {errors.price && (
            <small className="text-danger">
              {errors.price}
            </small>
          )}
        </div>

        <div className="col-md-4">
          <label className="form-label">
            Stock
          </label>

          <input
            type="number"
            name="stock"
            className="form-control"
            value={product.stock}
            onChange={handleChange}
          />

          {errors.stock && (
            <small className="text-danger">
              {errors.stock}
            </small>
          )}
        </div>


        <div className="col-md-4">
          <label className="form-label">
            Rating
          </label>

          <input
            type="number"
            name="rating"
            className="form-control"
            step="0.1"
            min="0"
            max="5"
            value={product.rating}
            onChange={handleChange}
          />

          {errors.rating && (
            <small className="text-danger">
              {errors.rating}
            </small>
          )}
        </div>

        <div className="col-12">
          <label className="form-label">
            Image URL
          </label>

          <input
            type="text"
            name="image"
            className="form-control"
            value={product.image}
            onChange={handleChange}
          />

          {errors.image && (
            <small className="text-danger">
              {errors.image}
            </small>
          )}
        </div>
      </div>

      <div className="d-flex gap-2 mt-4">
        <button
          type="submit"
          className="btn btn-primary"
        >
          {buttonText}
        </button>

        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={handleReset}
        >
          Reset
        </button>
      </div>
    </form>
  )
}

export default ProductForm