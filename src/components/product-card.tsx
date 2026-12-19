import style from "./Product-card.module.scss";
// tsx
type ProductCardType = {
  product: {
    image: string;
    isNew: boolean;
    name: string;
    inStock: boolean;
    price: number;
    discount: number;
  };
};

export function ProductCard({ product }: ProductCardType) {
  return (
    <li className={style.card}>
      <img src={product.image} alt="" className={style.card_img} />
      {product.isNew && <span className={style.card_new}>New</span>}
      <h3 className={style.card_title}>{product.name}</h3>
      {product.discount === 0 ? (
        <span className={style.card_price}>${product.price}</span>
      ) : (
        <>
          <span className={style.card_discount}>-{product.discount}%</span>
          <div className={style.card_wrap}>
            <span className={`${style.card_price} ${style.old_price}`}>${product.price}</span>
            <span className={`${style.card_price} ${style.new_price}`}>
              ${product.price - product.price * (product.discount / 100)}
            </span>
          </div>
        </>
      )}

      <button className="style.card-btn" disabled={!product.inStock}>
        В корзину
      </button>
    </li>
  );
}
