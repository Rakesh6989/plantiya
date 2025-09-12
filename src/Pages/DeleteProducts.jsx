import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
function DeleteProducts() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      alert(data.message);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete product");
    }
  };
  return (
    <div className="min-h-screen p-5 bg-[#00897B]">
      <div className="flex justify-center pb-5 ">
        <Link to="/">
          <div className="flex items-center space-x-2 cursor-pointer">
            <img
              src="https://cdn.pixabay.com/photo/2024/03/14/02/28/four-leaf-clover-8632218_1280.png"
              alt="Brand Logo"
              className="w-12 h-13"
            />
            <span className="font-bold text-lg pl-1 text-[#E8F5E9]">
              Plantiya
            </span>
          </div>
        </Link>
      </div>
      <h2 className="text-2xl font-bold mb-5">Delete Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {products.map((product) => (
          <div
            key={product._id}
            className="p-4 bg-[#00897B]  border-1  shadow-xl  cursor-pointer rounded  flex flex-col justify-between"
          >
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-40 object-cover rounded mb-2"
            />
            <h3 className="font-semibold">{product.name}</h3>
            <p className="text-gray-600">₹{product.price}</p>
            <button
              className="bg-red-600 cursor-pointer text-white px-3 py-1 rounded mt-2"
              onClick={() => handleDelete(product._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DeleteProducts;
