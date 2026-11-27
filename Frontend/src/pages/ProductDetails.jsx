import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const ProductDetails = () => {
  const { id } = useParams();
  const [result, setResult] = useState(null);

  useEffect(() => {
    let active = true;

    const getProduct = async () => {
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const product = await response.json();
        if (active) {
          setResult({ id, product });
        }
      } catch {
        if (active) {
          setResult({
            id,
            error: 'Unable to load product details. Please try again.',
          });
        }
      }
    };

    getProduct();
    return () => {
      active = false;
    };
  }, [id]);

  if (result?.id !== id) {
    return <p className="p-5">Loading product details...</p>;
  }

  if (result.error) {
    return (
      <p className="p-5" role="alert">
        {result.error}
      </p>
    );
  }

  const { product } = result;

  return (
    <div className="flex flex-col gap-4 p-5 md:flex-row">
      <img
        src={product.image}
        alt={product.title}
        className="h-80 w-full object-contain md:w-1/2"
      />
      <div className="flex flex-col gap-3">
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <p>{product.description}</p>
        <p className="font-bold">${product.price.toFixed(2)}</p>
        <p>Category: {product.category}</p>
        {product.rating && (
          <p>Rating: {product.rating.rate} ({product.rating.count} reviews)</p>
        )}
      </div>
    </div>
  );
}

export default ProductDetails;