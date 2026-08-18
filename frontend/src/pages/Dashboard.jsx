import React, { useEffect, useState, useCallback } from "react";
import { getOrders, getProducts } from "../api/axiosService";

function Dashboard() {

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = useCallback(async () => {

    try {

      const productResponse = await getProducts();
      const orderResponse = await getOrders();

      setProducts(productResponse.data);
      setOrders(orderResponse.data);

    } catch (error) {

      console.log("Error:", error);
      setError("Unable to load dashboard data.");

    } finally {

      setLoading(false);

    }

  }, []);

  useEffect(() => {

    fetchData();

  }, [fetchData]);


  if (loading) {
    return (
      <div className="container-fluid">
        <p className="text-secondary">
          Loading dashboard...
        </p>
      </div>
    );
  }


  if (error) {
    return (
      <div className="container-fluid">
        <div className="alert alert-danger">
          {error}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="container-fluid">
        <div className="mb-4">
          <h2 className="fw-semibold mb-1">Dashboard</h2>
          <p className="text-secondary mb-0">Overview of your store</p>
        </div>
        <div className="row g-4">
          <div className="col-12 col-sm-6 col-xl-3">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <p className="text-secondary mb-2">Total Products</p>
                <h3 className="fw-semibold mb-1">{products.length}</h3>
                <small className="text-success">Products in store</small>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-xl-3">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <p className="text-secondary mb-2">Total Orders</p>
                <h3 className="fw-semibold mb-1">{orders.length}</h3>
                <small className="text-success">Orders received</small>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-xl-3">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <p className="text-secondary mb-2">Total Revenue</p>
                <h3 className="fw-semibold mb-1">
                  ₹{orders.reduce((total, order) => total + order.total, 0)}
                </h3>
                <small className="text-success">Total sales amount</small>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-xl-3">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <p className="text-secondary mb-2">Out of Stock</p>
                <h3 className="fw-semibold mb-1">
                  {products.filter((product) => product.stock === 0).length}
                </h3>
                <small className="text-danger">Products unavailable</small>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4 mt-1">
          <div className="col-12 col-lg-8">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div>
                    <h5 className="fw-semibold mb-1">Sales Overview</h5>
                    <p className="text-secondary mb-0">Sales performance</p>
                  </div>
                  <select className="form-select form-select-sm w-auto">
                    <option>Last 6 Months</option>
                    <option>Last 3 Months</option>
                    <option>This Year</option>
                  </select>
                </div>
                <div
                  className="d-flex align-items-end justify-content-between px-3 pt-4"
                  style={{ height: "260px" }}
                >
                  <div className="text-center">
                    <div
                      className="bg-primary rounded-top"
                      style={{ width: "35px", height: "90px" }}
                    ></div>
                    <small className="text-secondary">Mar</small>
                  </div>

                  <div className="text-center">
                    <div
                      className="bg-primary rounded-top"
                      style={{ width: "35px", height: "140px" }}
                    ></div>
                    <small className="text-secondary">Apr</small>
                  </div>

                  <div className="text-center">
                    <div
                      className="bg-primary rounded-top"
                      style={{ width: "35px", height: "110px" }}
                    ></div>
                    <small className="text-secondary">May</small>
                  </div>

                  <div className="text-center">
                    <div
                      className="bg-primary rounded-top"
                      style={{ width: "35px", height: "170px" }}
                    ></div>
                    <small className="text-secondary">Jun</small>
                  </div>

                  <div className="text-center">
                    <div
                      className="bg-primary rounded-top"
                      style={{ width: "35px", height: "130px" }}
                    ></div>
                    <small className="text-secondary">Jul</small>
                  </div>

                  <div className="text-center">
                    <div
                      className="bg-primary rounded-top"
                      style={{ width: "35px", height: "190px" }}
                    ></div>
                    <small className="text-secondary">Aug</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <h5 className="fw-semibold mb-1">Top 5 Products</h5>
                <p className="text-secondary mb-4">Best selling products</p>
                {products
                  .sort((a, b) => b.sales - a.sales)
                  .slice(0, 5)
                  .map((product, index) => (
                    <div
                      className="d-flex align-items-center justify-content-between mb-3"
                      key={product.id}
                    >
                      <div className="d-flex align-items-center gap-2">
                        <span className="text-secondary">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span>{product.name}</span>
                      </div>

                      <span className="text-secondary">{product.sales}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
