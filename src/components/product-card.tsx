// tsx
type ProductCardType = {
  product: {
    image: string,
    isNew: boolean,
    name: string,
    inStock: boolean,
    price: number,
    discount: number,
  },
};

export function ProductCard({ product } : ProductCardType)  {
  return (
    <li className="card">
      <img src={product.image} alt="" className="card-img" />
      {product.isNew && <span className="card-new">New</span>}
      <h3 className="card-title">{product.name}</h3>
      {product.discount === 0 ? (
        <span className="card-price">${product.price}</span>
      ) : (
        <>
          <span className="card-discount">-{product.discount}%</span>
          <div className="card-wrap">
            <span className="card-price old-price">${product.price}</span>
            <span className="card-price new-price">
              ${product.price - product.price * (product.discount / 100)}
            </span>
          </div>
        </>
      )}

      <button className="card-btn" disabled={!product.inStock}>
        В корзину
      </button>
    </li>
  );
}
