import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
function UpdateProducts() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({}); 

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      alert("Product updated successfully!");
      console.log(data);
      setProducts((prev) => prev.map((p) => (p._id === id ? data : p)));
    } catch (err) {
      console.error(err);
      alert("Failed to update product");
    }
  };

  return (
    <div className="p-5 max-w-7xl mx-auto">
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
      <h2 className="text-2xl font-bold mb-5">Update Products</h2>
      {products.map((product) => (
        <div key={product._id} className="mb-8 border p-3 rounded">
          <h3>{product.name}</h3>
          <input
            type="text"
            name="name"
            placeholder="New Name"
            onChange={handleChange}
            className="border p-1 mb-4 rounded w-full "
          />
          <input
            type="number"
            name="price"
            placeholder="New Price"
            onChange={handleChange}
            className="border p-1 rounded w-full mb-1"
          />
          <button
            onClick={() => handleUpdate(product._id)}
            disabled={!formData}
            className="bg-blue-600 text-white px-4 py-1 mt-4 cursor-pointer rounded"
          >
            Update
          </button>
        </div>
      ))}
    </div>
  );
}

export default UpdateProducts;
