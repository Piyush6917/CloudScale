import { useState } from "react";
import { X, PackagePlus } from "lucide-react";
import type { Product, ProductCreate, ProductUpdate } from "../types/product";

interface ProductModalProps {
  onClose: () => void;
  onSubmit: (data: ProductCreate | ProductUpdate) => Promise<void>;
  product?: Product | null;
}

function ProductModal({ onClose, onSubmit, product }: ProductModalProps) {
  const isEditing = Boolean(product);

  const [formData, setFormData] = useState<ProductCreate>({
    name: product?.name ?? "",
    sku: product?.sku ?? "",
    description: product?.description ?? "",
    price: product ? Number(product.price) : 0,
    stock_quantity: product?.stock_quantity ?? 0,
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        name === "price" || name === "stock_quantity"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    try {
      setSubmitting(true);
      await onSubmit(formData);
      onClose();
    } catch {
      setError("Unable to save product. Check the SKU and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="product-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div className="modal-title">
            <div className="modal-icon">
              <PackagePlus size={20} />
            </div>
            <div>
              <h2>{isEditing ? "Edit Product" : "Add Product"}</h2>
              <p>
                {isEditing
                  ? "Update your inventory details."
                  : "Add a new item to your inventory."}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="close-button"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Product Name</label>
            <input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              minLength={2}
              maxLength={150}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="sku">SKU</label>
            <input
              id="sku"
              name="sku"
              value={formData.sku}
              onChange={handleChange}
              minLength={2}
              maxLength={64}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description ?? ""}
              onChange={handleChange}
              rows={3}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="price">Price (₹)</label>
              <input
                id="price"
                name="price"
                type="number"
                min="0.01"
                step="0.01"
                value={formData.price || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="stock_quantity">Stock Quantity</label>
              <input
                id="stock_quantity"
                name="stock_quantity"
                type="number"
                min="0"
                step="1"
                value={formData.stock_quantity}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="submit-button"
              disabled={submitting}
            >
              {submitting
                ? "Saving..."
                : isEditing
                  ? "Save Changes"
                  : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductModal;
