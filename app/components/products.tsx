"use client";

import { useEffect, useState } from "react";
import ProductCard from "./productcart";
import ProductModal from "./ProductModal";

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://fakestoreapi.com/products?limit=12",
          {
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          throw new Error("Failed to load products");
        }

        const data: Product[] = await response.json();
        setProducts(data);
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          setError("Unable to load products. Please refresh.");
        }
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
    return () => controller.abort();
  }, []);

  const openModal = (product: Product) => {
    setSelectedProduct(product);
  };

  const closeModal = () => {
    setSelectedProduct(null);
  };

  return (
    <section className="mt-10">
      {loading ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center text-slate-500">
          Loading products...
        </div>
      ) : error ? (
        <div className="rounded-3xl border border-red-200 bg-red-50 p-12 text-center text-red-700">
          {error}
        </div>
      ) : (
        <div className="grid gap-6 grid-cols-2 md:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpen={() => openModal(product)}
            />
          ))}
        </div>
      )}

      {selectedProduct ? (
        <ProductModal product={selectedProduct} onClose={closeModal} />
      ) : null}
    </section>
  );
};

export default Products;
