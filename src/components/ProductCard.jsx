export default function ProductCard({ item, onAddToCart }) {
  return (
    <div className="product-card">
      <img src={`/images/${item.img}`} alt={item.name} />
      <h3>{item.name}</h3>
      <p>₹{item.price}</p>
      <button onClick={onAddToCart}>Add to Cart</button>
    </div>
  );
}
