import './App.css'
import { ProductCard } from "./components/ProductCard";
import { products } from "./data/data";

function App() {

  return (
    <>
      <div className="container">
        <ul className="card-list">
          {products.map((product, index) => {
            return <ProductCard key={index} product={product} />;
          })}
        </ul>
      </div>
    </>
  );
}

export default App
