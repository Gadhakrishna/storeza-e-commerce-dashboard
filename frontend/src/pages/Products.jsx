import React, { useEffect, useState } from "react";
import { FiPlus } from "react-icons/fi";
import { getProducts, deleteProduct } from "../api/axiosService";
import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import ProductTable from "../components/ProductTable";

function Products() {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [stock, setStock] = useState("");
  const [sort, setSort] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const productsPerPage = 5;
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await getProducts();
        setProducts(response.data);
      } catch (error) {
        console.log("Error:", error);
        setError("Unable to load products.");
      } finally {
        setLoading(false);
      }

    };

    fetchProducts();

  }, []);


  const filteredProducts = products.filter((product) => {

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "" ||
      product.category === category;

    const matchesStock =
      stock === "" ||
      (stock === "in-stock" && product.stock > 0) ||
      (stock === "out-of-stock" && product.stock === 0);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesStock
    );

  });


  const sortedProducts = [...filteredProducts];

  if (sort === "low-to-high") {

    sortedProducts.sort(
      (a, b) => a.price - b.price
    );

  }

  if (sort === "high-to-low") {

    sortedProducts.sort(
      (a, b) => b.price - a.price
    );

  }


  const totalPages = Math.ceil(
    sortedProducts.length / productsPerPage
  );


  const startIndex =
    (currentPage - 1) * productsPerPage;


  const currentProducts = sortedProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );


  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) {
      return;
    }

    try {

      await deleteProduct(id);

      setProducts(
        products.filter(
          (product) => product.id !== id
        )
      );

    } catch (error) {

      console.log(
        "Error deleting product:",
        error
      );

    }

  };


  const handleView = (id) => {
    navigate(`/products/${id}`);
  };


  const handleEdit = (id) => {
    navigate(`/products/edit/${id}`);
  };


  if (loading) {

    return (
      <div className="container-fluid">

        <p className="text-secondary">
          Loading products...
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

    <div className="container-fluid">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>

          <h2 className="fw-semibold mb-1">
            Products
          </h2>

          <p className="text-secondary mb-0">
            Manage your electronics products
          </p>

        </div>


        <button
          style={{ backgroundColor: "darkslategray" }}
          className="btn d-flex text-light align-items-center gap-2"
          onClick={() => navigate("/products/add")}
        >

          <FiPlus />

          Add Product

        </button>

      </div>


      <SearchBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        stock={stock}
        setStock={setStock}
        sort={sort}
        setSort={setSort}
      />


      <ProductTable
        products={currentProducts}
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

    </div>

  );

}

export default Products;