import React from "react";
import { FiSearch } from "react-icons/fi";

function SearchBar({
  search,
  setSearch,
  category,
  setCategory,
  stock,
  setStock,
  sort,
  setSort
}) {

  return (
    <div className="card border-0 shadow-sm">
      <div className="card-body">
        <div className="row g-3">
          <div className="col-12 col-md-3">
            <div className="input-group">

              <span className="input-group-text bg-white">
                <FiSearch />
              </span>

              <input
                type="text"
                className="form-control"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="col-12 col-md-3">
            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >

              <option value="">
                All Categories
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
          </div>

          <div className="col-12 col-md-3">

            <select
              className="form-select"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
            >

              <option value="">
                All Stock
              </option>

              <option value="in-stock">
                In Stock
              </option>

              <option value="out-of-stock">
                Out of Stock
              </option>
            </select>
          </div>

          <div className="col-12 col-md-3">
            <select
              className="form-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >

              <option value="">
                Sort by Price
              </option>

              <option value="low-to-high">
                Price: Low to High
              </option>

              <option value="high-to-low">
                Price: High to Low
              </option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SearchBar;