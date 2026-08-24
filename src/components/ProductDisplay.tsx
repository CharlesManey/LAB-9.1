import React from "react";

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl?: string;
  inStock: boolean;
}

export interface ProductDisplayProps {
  product: Product;
  showDescription?: boolean;
  showStockStatus?: boolean;
  onAddToCart?: (productId: string) => void;
  children?: React.ReactNode;
}

function ProductDisplay({product, onAddToCart, children}:ProductDisplayProps) {
  return (
    <div className="flex justify-center pb-5">
      <div className="flex flex-col border rounded-xl items-center p-5">
        <img className="w-100" src={product.imageUrl} alt={product.name}/>
        <h1>{product.name}</h1>
        <h2>{product.price}</h2>
        <p>{product.description}</p>
        <p>{product.inStock}</p>
        {onAddToCart && (
          <button className="border p-1 rounded-xl w-50 bg-[skyblue] font-semibold" onClick={onAddToCart}>
          Add to Cart
        </button>
        )}
        {children}
      </div>
    </div>
  );
}


export default ProductDisplay;