import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getProducts = async () => {
    try {
      setLoading(true);
      const response = await API.get("/products");
      setProducts(response.data);
      setError("");
    } catch (err) {
      setError("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };
  const deleteProduct = async (id) => {
  try {
    await API.delete(`/products/${id}`);
    alert("Product deleted successfully!");
    getProducts();
  } catch (error) {
    alert("Failed to delete product");
  }
};

  useEffect(() => {
    getProducts();
  }, []);

  if (loading) {
    return <h2>Loading products...</h2>;
  }

  if (error) {
    return <h2 className="error">{error}</h2>;
  }

 return (
  <div>
    <div className="product-header">
      <h1>Products</h1>

      <Link to="/add">
        <button>Add Product</button>
      </Link>
    </div>

    {products.length === 0 ? (
      <p>No products found</p>
    ) : (
      <div className="product-list">
        {products.map((product) => (
          <div className="product-card" key={product._id}>
            <h3>{product.name}</h3>

            <p>Price: ₹{product.price}</p>

            <p>Category: {product.category}</p>

            <p>
              Status:{" "}
              {product.inStock ? "In Stock" : "Out of Stock"}
            </p>

            <Link to={`/edit/${product._id}`}>
              <button>Edit</button>
            </Link>

            <button
              className="delete-btn"
              onClick={() => deleteProduct(product._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    )}
  </div>
);
}
export default Products;