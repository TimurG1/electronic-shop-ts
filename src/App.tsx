import './App.css'
import { ProductCard } from "./components/Product-card.tsx";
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
