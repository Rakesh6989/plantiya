import { useState } from "react";
import { Link } from "react-router-dom";
function SignUp() {
  const [formdata, setformdata] = useState({
    name: "",
    email: "",
    pass: "",
    cnfpass: "",
  });

  const handlechange = (e) => {
    const { name, value } = e.target;
    setformdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlesubmit = async (e) => {
    e.preventDefault();

    if (formdata.pass !== formdata.cnfpass) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/users/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formdata.name,
          email: formdata.email,
          pass: formdata.pass,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("✅ Signup successful!");
        console.log("User data:", data.user);
        navigate("/user-login");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong, please try again later.");
    }
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center p-6 
                  bg-[url('https://cdn.pixabay.com/photo/2017/08/20/14/39/forest-2661959_1280.jpg')] 
                  bg-cover bg-center bg-no-repeat"
    >
      <div className="bg-[#00897B] w-full max-w-3xl rounded-2xl shadow-2xl p-8">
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
        <h2 className="text-3xl font-extrabold text-center text-[#E8F5E9] mb-6">
          Create Your Account
        </h2>
        <form onSubmit={handlesubmit} className="space-y-3">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formdata.name}
              onChange={handlechange}
              placeholder="Enter your full name"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formdata.email}
              onChange={handlechange}
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Password
            </label>
            <input
              type="password"
              name="pass"
              value={formdata.pass}
              onChange={handlechange}
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              name="cnfpass"
              value={formdata.cnfpass}
              onChange={handlechange}
              placeholder="Confirm your password"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-emerald-600 text-white py-3  cursor-pointer rounded-lg font-bold hover:bg-emerald-700 transition duration-300 shadow-lg"
          >
            Sign Up
          </button>
          <p className="text-center text-white mt-4">
            Already have an account?{" "}
            <Link
              to="/user-login"
              className="text-yellow-200  ml-3 font-semibold hover:underline"
            >
              Login here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
