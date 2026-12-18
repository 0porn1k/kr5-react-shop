import { useEffect, useState } from 'react';
import { getProducts } from '../api/productsApi';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    async function loadProducts() {
      try {
        setIsLoading(true);
        setError('');
        const loadedProducts = await getProducts({
          signal: controller.signal
        });
        if (isActive) {
          setProducts(loadedProducts);
        }
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        if (isActive) {
          setError(err.message || 'Не удалось загрузить товары.');
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [reloadKey]);

  function retry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  return { products, isLoading, error, retry };
}
