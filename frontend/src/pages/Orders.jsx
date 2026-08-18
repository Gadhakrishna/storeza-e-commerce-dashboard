import React, { useEffect, useMemo, useState } from "react";
import { getOrders } from "../api/axiosService";
import { FaSearch } from "react-icons/fa";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All Status");
  const [sortOrder, setSortOrder] = useState("newest");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await getOrders();
        setOrders(response.data);
      } catch (error) {
        console.log("Error fetching orders:", error);
        setError("Unable to load orders.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const filteredOrders = useMemo(() => {
    let result = orders.filter((order) => {
      const matchesSearch =
        order.customer.toLowerCase().includes(search.toLowerCase()) ||
        order.id.toString().includes(search);
      const matchesStatus = status === "All Status" || order.status === status;
      return matchesSearch && matchesStatus;
    });

    result.sort((a, b) => {
      if (sortOrder === "newest") {
        return new Date(b.date) - new Date(a.date);
      }
      return new Date(a.date) - new Date(b.date);
    });
    return result;
  }, [orders, search, status, sortOrder]);

  const totalAmount = filteredOrders.reduce(
    (sum, order) => sum + Number(order.total),
    0,
  );

  if (loading) {
    return (
      <div className="container-fluid">
        <p className="text-secondary">Loading orders...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-fluid">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="mb-4">
        <h2 className="fw-semibold mb-1">Orders</h2>

        <p className="text-secondary mb-0">Manage and view customer orders</p>
      </div>

      {/* Search and Filters */}

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-6">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <FaSearch />
                </span>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by customer or order ID"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="col-md-3">
              <select
                className="form-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option>All Status</option>
                <option>Delivered</option>
                <option>Pending</option>
                <option>Shipped</option>
                <option>Cancelled</option>
              </select>
            </div>

            <div className="col-md-3">
              <select
                className="form-select"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th className="px-4">Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th className="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="px-4 fw-semibold">#{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.date}</td>
                    <td>
                      <span className="badge text-bg-light">
                        {order.status}
                      </span>
                    </td>
                    <td>{order.items}</td>
                    <td className="fw-semibold">
                      ₹{Number(order.total).toLocaleString("en-IN")}
                    </td>
                    <td className="text-center">
                      <button
                        className="btn btn-sm btn-light"
                        title="View Order"
                        onClick={() => setSelectedOrder(order)}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredOrders.length === 0 && (
                  <tr>
                    <td colSpan="7" className="text-center py-5 text-secondary">
                      No orders found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Total */}

      <div className="text-end mt-3">
        <span className="fw-semibold">
          Total Order Amount: ₹{totalAmount.toLocaleString("en-IN")}
        </span>
      </div>
      {selectedOrder && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Order Details</h5>

                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedOrder(null)}
                ></button>
              </div>

              <div className="modal-body">
                <p>
                  <strong>Order ID:</strong> #{selectedOrder.id}
                </p>

                <p>
                  <strong>Customer:</strong> {selectedOrder.customer}
                </p>

                <p>
                  <strong>Date:</strong> {selectedOrder.date}
                </p>

                <p>
                  <strong>Status:</strong> {selectedOrder.status}
                </p>

                <p>
                  <strong>Items:</strong> {selectedOrder.items}
                </p>

                <p className="mb-0">
                  <strong>Total:</strong> ₹
                  {Number(selectedOrder.total).toLocaleString("en-IN")}
                </p>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSelectedOrder(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;
