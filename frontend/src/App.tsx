
import { useEffect, useState } from "react";
import {
  Package,
  Boxes,
  AlertTriangle,
  IndianRupee,
  RefreshCw,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";

import { productService } from "./services/productService";
import ProductModal from "./components/ProductModal";
import type {
  Product,
  ProductCreate,
  ProductUpdate,
} from "./types/product";
import "./App.css";

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [stockFilter, setStockFilter] = useState("all");

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await productService.getAll();
      setProducts(data);
    } catch {
      setError("Unable to load products. Check whether the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSaveProduct = async (
    data: ProductCreate | ProductUpdate
  ) => {
    if (editingProduct) {
      await productService.update(editingProduct.id, data as ProductUpdate);
    } else {
      await productService.create(data as ProductCreate);
    }

    await loadProducts();
    setEditingProduct(null);
  };

  const handleDeleteProduct = async (product: Product) => {
    const confirmed = window.confirm(
      `Delete "${product.name}" permanently?`
    );

    if (!confirmed) return;

    try {
      await productService.delete(product.id);
      await loadProducts();
    } catch {
      setError("Unable to delete product. Please try again.");
    }
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setShowModal(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingProduct(null);
  };

  const filteredProducts = products.filter((product) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.sku.toLowerCase().includes(search);

    const matchesStock =
      stockFilter === "all" ||
      (stockFilter === "low" &&
        product.stock_quantity > 0 &&
        product.stock_quantity < 10) ||
      (stockFilter === "out" && product.stock_quantity === 0);

    return matchesSearch && matchesStock;
  });

  const totalProducts = products.length;

  const totalStock = products.reduce(
    (sum, product) => sum + product.stock_quantity,
    0
  );

  const lowStock = products.filter(
    (product) =>
      product.stock_quantity > 0 && product.stock_quantity < 10
  ).length;

  const inventoryValue = products.reduce(
    (sum, product) => sum + Number(product.price) * product.stock_quantity,
    0
  );

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <Boxes size={22} />
          </div>
          <span>CloudScale</span>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav>
          <a className="nav-link active" href="#dashboard">
            <Package size={18} /> Inventory
          </a>
        </nav>

        <div className="sidebar-footer">
          <span className="status-dot" />
          Backend connected
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <div>
            <p className="eyebrow">INVENTORY MANAGEMENT</p>
            <h1>Dashboard</h1>
            <p className="subtitle">
              Monitor and manage your inventory.
            </p>
          </div>

          <button className="refresh-button" onClick={loadProducts}>
            <RefreshCw size={16} /> Refresh
          </button>
        </header>

        <section className="stats-grid">
          <article className="stat-card">
            <div className="stat-icon blue">
              <Package size={20} />
            </div>
            <p>Total Products</p>
            <h2>{loading ? "—" : totalProducts}</h2>
          </article>

          <article className="stat-card">
            <div className="stat-icon purple">
              <Boxes size={20} />
            </div>
            <p>Total Stock Units</p>
            <h2>{loading ? "—" : totalStock}</h2>
          </article>

          <article className="stat-card">
            <div className="stat-icon orange">
              <AlertTriangle size={20} />
            </div>
            <p>Low Stock Items</p>
            <h2>{loading ? "—" : lowStock}</h2>
          </article>

          <article className="stat-card">
            <div className="stat-icon green">
              <IndianRupee size={20} />
            </div>
            <p>Inventory Value</p>
            <h2>
              {loading
                ? "—"
                : `₹${inventoryValue.toLocaleString("en-IN", {
                    maximumFractionDigits: 2,
                  })}`}
            </h2>
          </article>
        </section>

        <section className="products-section">
          <div className="section-heading">
            <div>
              <h2>Products</h2>
              <p>Your current inventory records</p>
            </div>

            <div className="search-container">
              <input
                type="text"
                placeholder="Search by product name or SKU..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="product-actions">
              <span className="product-count">
                {filteredProducts.length} records
              </span>

              <button
                className="add-product-button"
                onClick={openAddModal}
              >
                <Plus size={17} /> Add Product
              </button>
            </div>
          </div>

          <div className="filter-buttons">
            <button
              className={stockFilter === "all" ? "active" : ""}
              onClick={() => setStockFilter("all")}
            >
              All Products
            </button>

            <button
              className={stockFilter === "low" ? "active" : ""}
              onClick={() => setStockFilter("low")}
            >
              Low Stock
            </button>

            <button
              className={stockFilter === "out" ? "active" : ""}
              onClick={() => setStockFilter("out")}
            >
              Out of Stock
            </button>
          </div>

          {error && <div className="error-message">{error}</div>}

          {loading ? (
            <div className="empty-state">Loading inventory...</div>
          ) : filteredProducts.length === 0 ? (
            <div className="empty-state">
              No matching products found.
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>PRODUCT</th>
                    <th>SKU</th>
                    <th>PRICE</th>
                    <th>STOCK</th>
                    <th>STATUS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredProducts.map((product) => (
                    <tr key={product.id}>
                      <td>
                        <strong>{product.name}</strong>
                        <small>
                          {product.description || "No description"}
                        </small>
                      </td>

                      <td>{product.sku}</td>

                      <td>
                        ₹{Number(product.price).toLocaleString("en-IN")}
                      </td>

                      <td>{product.stock_quantity}</td>

                      <td>
                        <span
                          className={`status-badge ${
                            product.is_active ? "in-stock" : "inactive"
                          }`}
                        >
                          {product.is_active ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td>
                        <div className="row-actions">
                          <button
                            className="icon-action edit-action"
                            onClick={() => openEditModal(product)}
                            title="Edit product"
                            aria-label={`Edit ${product.name}`}
                          >
                            <Pencil size={15} />
                          </button>

                          <button
                            className="icon-action delete-action"
                            onClick={() => handleDeleteProduct(product)}
                            title="Delete product"
                            aria-label={`Delete ${product.name}`}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {showModal && (
        <ProductModal
          product={editingProduct}
          onClose={closeModal}
          onSubmit={handleSaveProduct}
        />
      )}
    </div>
  );
}

export default App;
