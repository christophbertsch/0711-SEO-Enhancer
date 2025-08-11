
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isSelected: boolean;
  onSelect: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, isSelected, onSelect }) => {
  const baseClasses = "w-full text-left p-3 rounded-lg cursor-pointer transition-all duration-200 ease-in-out border-2";
  const selectedClasses = "bg-brand-light border-brand-primary";
  const unselectedClasses = "bg-base-100 border-transparent hover:bg-base-200 hover:border-brand-light";

  return (
    <li>
      <button
        onClick={() => onSelect(product)}
        className={`${baseClasses} ${isSelected ? selectedClasses : unselectedClasses}`}
      >
        <p className={`font-bold ${isSelected ? 'text-brand-primary' : 'text-base-content'}`}>{product.name}</p>
        <p className="text-sm text-base-content-secondary">ETIM Class: {product.etimClass}</p>
      </button>
    </li>
  );
};
