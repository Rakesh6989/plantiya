import { useState } from "react";
import { Link } from "react-router-dom";
function UploadProducts() {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    old_price: "",
    price: "",
    description: "",
    features: {
      growth_time: "",
      care: "",
      warnings: "",
    },
    ratings: "",
    images: [""],
    additional_images: [""],
    care_guide: {
      watering: "",
      sunlight: "",
      temperature: "",
    },
    availability: true,
    checkout_link: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.includes("features.")) {
      const key = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        features: { ...prev.features, [key]: value },
      }));
    } else if (name.includes("care_guide.")) {
      const key = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        care_guide: { ...prev.care_guide, [key]: value },
      }));
    } else if (name === "images") {
      setFormData((prev) => ({ ...prev, images: value.split(",") }));
    } else if (name === "additional_images") {
      setFormData((prev) => ({ ...prev, additional_images: value.split(",") }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      alert("Product uploaded successfully!");
      console.log(data);
    } catch (err) {
      console.error(err);
      alert("Failed to upload product");
    }
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center p-6 
                  bg-[url('https://cdn.pixabay.com/photo/2017/08/20/14/39/forest-2661959_1280.jpg')] 
                  bg-cover bg-center bg-no-repeat"
    >
      <div className="p-5 max-w-4xl mx-auto rounded-2xl bg-[#00897B]">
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
        <h2 className="text-2xl font-bold mb-5">Upload Product</h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
          <input
            type="text"
            name="category"
            placeholder="Category"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            type="number"
            name="old_price"
            placeholder="Old Price"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
          <textarea
            name="description"
            placeholder="Description"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            name="features.growth_time"
            placeholder="Growth Time"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            name="features.care"
            placeholder="Care Instructions"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            name="features.warnings"
            placeholder="Warnings"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            type="number"
            name="ratings"
            placeholder="Ratings"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            name="images"
            placeholder="Images (comma separated URLs)"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            name="additional_images"
            placeholder="Additional Images (comma separated URLs)"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            name="care_guide.watering"
            placeholder="Watering Instructions"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            name="care_guide.sunlight"
            placeholder="Sunlight Instructions"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            name="care_guide.temperature"
            placeholder="Temperature Instructions"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            name="checkout_link"
            placeholder="Checkout Link"
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
          <button
            type="submit"
            className="bg-emerald-600 text-white px-4 py-2 rounded"
          >
            Upload Product
          </button>
        </form>
      </div>
    </div>
  );
}

export default UploadProducts;
