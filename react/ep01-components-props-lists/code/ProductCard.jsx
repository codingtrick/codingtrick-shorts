import Button from './Button';
import './ProductCard.css';

function ProductCard({ name, price }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>₹{price}</p>
      <Button text="Add to cart" color="gold" />
    </div>
  );
}

export default ProductCard;
