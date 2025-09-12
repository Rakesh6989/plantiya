  import ProductCard from "../Components/ProductCard";
  import { data } from "../Data/ProductData";
  function Homepage() {
    return (
      <>
        <div className="flex justify-around flex-wrap w-full p-5 mt-10 ">
          {data.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </>
    );
  }

  export default Homepage;
