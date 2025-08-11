
import React from 'react';
import { Product } from '../types';
import { Sparkles } from './IconComponents';

interface ProductDetailProps {
  product: Product;
  onEnrich: () => void;
  isEnriching: boolean;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onEnrich, isEnriching }) => {
  return (
    <div className="bg-base-100 p-6 rounded-2xl shadow-lg animate-fade-in">
      <div className="flex justify-between items-start mb-4">
        <div>
            <h3 className="text-2xl font-bold text-brand-primary">{product.name}</h3>
            <p className="text-base-content-secondary">ETIM Class: {product.etimClass} | ETIM Group: {product.etimGroup}</p>
        </div>
        <button
            onClick={onEnrich}
            disabled={isEnriching}
            className="flex items-center gap-2 px-4 py-2 bg-brand-secondary text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-secondary transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
            <Sparkles className="w-5 h-5" />
            {isEnriching ? 'Enriching...' : 'Enrich with AI'}
        </button>
      </div>
      
      <div className="space-y-4">
        <div>
          <h4 className="font-bold text-lg mb-1">Description</h4>
          <p className="text-base-content-secondary">{product.description}</p>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-2">Technical Features</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 bg-base-200 p-4 rounded-lg">
            {product.features.map((feature, index) => (
              <div key={index} className="flex justify-between border-b border-base-300 py-1">
                <span className="font-medium text-sm">{feature.key}:</span>
                <span className="text-base-content-secondary text-sm text-right">{feature.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
