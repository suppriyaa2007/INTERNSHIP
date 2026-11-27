import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = await response.json();
        setProducts(data);
      } catch {
        setError('Unable to load products. Please try again later.');
      }
    }

    getProducts();
  }, []);

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold">Products Page</h1>
      <p>Welcome to the Products page!</p>

      {error && <p role="alert">{error}</p>}

      <div className="grid grid-cols-3 gap-5 p-5">
        {products.map((product) => (
          <div key={product.id} className="border p-4 rounded">
            <img
              src={product.image}
              alt={product.title}
              className="h-40 w-full object-contain"
            />

            <h2 className="font-bold mt-3">{product.title}</h2>
            <p>${product.price.toFixed(2)}</p>

            <Link to={`/productDetails/${product.id}`}>
              <button className="bg-blue-500 text-white p-2 mt-2 rounded">
                View Details
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;