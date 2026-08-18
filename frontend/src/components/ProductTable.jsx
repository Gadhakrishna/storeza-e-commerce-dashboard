import React from "react";
import { FiEye, FiEdit2, FiTrash2, FiChevronLeft, FiChevronRight } from "react-icons/fi";

function ProductTable({
  products,
  currentPage,
  totalPages,
  setCurrentPage,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <div className="table-responsive mt-4">
      <table className="table align-middle">
        <thead>
          <tr>
            <th>Product</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Rating</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>
                <div className="d-flex align-items-center gap-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    width="50"
                    height="50"
                    className="rounded"
                    style={{ objectFit: "cover" }}
                  />
                  <span className="fw-medium">{product.name}</span>
                </div>
              </td>
              <td>{product.category}</td>
              <td>₹{product.price.toLocaleString("en-IN")}</td>
              <td>
                {product.stock === 0 ? (
                  <span className="text-danger">Out of Stock</span>
                ) : (
                  <span className="text-success">{product.stock}</span>
                )}
              </td>
              <td>⭐ {product.rating}</td>
              <td>
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-sm btn-light"
                    onClick={() => onView(product.id)}
                  >
                    <FiEye />
                  </button>

                  <button
                    className="btn btn-sm btn-light"
                    onClick={() => onEdit(product.id)}
                  >
                    <FiEdit2 />
                  </button>

                  <button
                    className="btn btn-sm btn-light text-danger"
                    onClick={() => onDelete(product.id)}
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {products.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center py-5 text-secondary">
                No products found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="d-flex justify-content-between align-items-center mt-3">
        <div className="d-flex align-items-center gap-2">
          <button
            className="btn btn-sm btn-outline-secondary"
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <FiChevronLeft />
          </button>

          <span>
            {currentPage} of {totalPages}
          </span>

          <button
            className="btn btn-sm btn-outline-secondary"
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages || totalPages === 0}
          >
            <FiChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductTable;
