import { useState } from "react";

function SignUp() {
  const [formdata, setformdata] = useState({
    Name: "",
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
  const handlesubmit = (e) => {
    e.preventDefault();

    if (formdata.pass !== formdata.cnfpass) {
      alert("Passwords do not match!");
      return;
    }

    console.log("Form submitted:", formdata);
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center p-6 
                    bg-[url('https://cdn.pixabay.com/photo/2017/08/20/14/39/forest-2661959_1280.jpg')] 
                    bg-cover bg-center bg-no-repeat"
    >
      <div className="bg-[#00897B] w-full max-w-3xl rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-extrabold text-center text-[#E8F5E9] mb-6">
          Create Your Account
        </h2>
        <form onSubmit={handlesubmit} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="Name"
              value={formdata.Name}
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
            className="w-full bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700 transition duration-300 shadow-lg"
          >
            Sign Up
          </button>
          <p className="text-center text-gray-600 mt-4">
            Already have an account?{" "}
            <a
              href="#"
              className="text-emerald-600 font-semibold hover:underline"
            >
              Login here
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
