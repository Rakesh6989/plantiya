import { Link } from "react-router-dom";
import { useState } from "react";
export default function Sidebar() {
  const options = [
    { label: "All Plants", value: "/" },
    { label: "Indoor Plants", value: "indoor-plants" },
    { label: "Outdoor Plants", value: "outdoor-plants" },
    { label: "Flowering Plants", value: "flowering-plants" },
    { label: "Foliage Plants", value: "foliage-plants" },
    { label: "Fruit Plants", value: "fruit-plants" },
    { label: "Vegetable Plants", value: "vegetable-plants" },
    { label: "Herbs Plants", value: "herbs" },
    { label: "Seedlings Plants", value: "seeds" },
    { label: "Log Out", value: "/log-out" },
  ];

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(options[0]);
  const handleSelect = (option) => {
    setSelected(option);
    setOpen(false);
  };
  return (
    <>
      <div className="hidden container md:block w-48 h-[100vh] shadow-2xl pb-20  universal-bg p-4 border-r border-gray-500 mt-[5rem] relative">
        <ul className="flex flex-col space-y-2">
          {options.map((option, index) => (
            <li key={option.value}>
              <Link
                to={
                  option.label === "All Plants"
                    ? "/"
                    : `/category/${option.value}`
                }
                className={`block px-4 py-2 mb-2 rounded  border-r border-b  ${
                  selected.value === option.value
                    ? "bg-[#E8F5E9] font-bold text-white-700"
                    : "hover:bg-[#E8F5E9] "
                }  ${
                  option.label == "Log Out" ? "absolute bottom-21 w-[85%]" : ""
                }  `}
                onClick={() => setSelected(option)}
              >
                {option.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="block md:hidden w-full p-4 mt-16">
        <div className="relative">
          <div
            className="w-full p-2 border rounded shadow-sm cursor-pointer bg-white"
            onClick={() => setOpen(!open)}
          >
            {selected ? selected.label : "Select Category"}
          </div>

          {open && (
            <div className="absolute mt-1 w-full border rounded bg-white shadow-md z-10">
              {options.map((option) => (
                <Link
                  key={option.value}
                  to={`/category/${option.value}`}
                  onClick={() => handleSelect(option)}
                  className="block px-4 py-2 hover:bg-teal-100 cursor-pointer"
                >
                  {option.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
