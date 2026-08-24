import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";

/**
 * useProducts
 * Fetches the full product list from the backend Products API once on
 * mount. Replaces the previous static `products.json` import — pages
 * keep doing their own client-side search/filter/sort/pagination on the
 * returned array exactly as before.
 */
export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    setLoading(true);
    getProducts()
      .then((data) => {
        if (isMounted) setProducts(data);
      })
      .catch((err) => {
        if (isMounted) setError(err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return { products, loading, error };
}
