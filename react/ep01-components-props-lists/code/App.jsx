import ProductCard from './ProductCard';

const products = [
  { id: 1, name: 'Shoes', price: 999 },
  { id: 2, name: 'Watch', price: 1499 },
  { id: 3, name: 'Bag', price: 799 },
];

function App() {
  return (
    <div>
      {products.map((p) => (
        <ProductCard key={p.id}
          name={p.name} price={p.price} />
      ))}
    </div>
  );
}

export default App;
