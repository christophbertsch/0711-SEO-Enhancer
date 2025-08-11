
import React, { useState, useCallback } from 'react';
import { Product, EnrichedData } from './types';
import { searchProducts } from './services/productService';
import { enrichProductInfo } from './services/geminiService';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { ProductCard } from './components/ProductCard';
import { ProductDetail } from './components/ProductDetail';
import { EnrichmentResult } from './components/EnrichmentResult';
import { Loader } from './components/Loader';
import { AlertTriangle, Info } from './components/IconComponents';

export default function App(): React.ReactNode {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [enrichedData, setEnrichedData] = useState<EnrichedData | null>(null);
  
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [isEnriching, setIsEnriching] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [searchAttempted, setSearchAttempted] = useState<boolean>(false);

  const handleSearch = useCallback(async (searchTerm: string) => {
    if (!searchTerm) {
        setProducts([]);
        setSearchAttempted(false);
        return;
    }
    setIsSearching(true);
    setSearchAttempted(true);
    setError(null);
    setSelectedProduct(null);
    setEnrichedData(null);
    try {
      const results = await searchProducts(searchTerm);
      setProducts(results);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred while fetching products.');
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  }, []);

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setEnrichedData(null);
  };
  
  const handleEnrich = async () => {
    if (!selectedProduct) return;
    setIsEnriching(true);
    setError(null);
    setEnrichedData(null);
    try {
      const result = await enrichProductInfo(selectedProduct);
      setEnrichedData(result);
    } catch (err) {
      setError('Failed to enrich product data with AI. Please check your API key and try again.');
      console.error(err);
    } finally {
      setIsEnriching(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 font-sans text-base-content">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="bg-base-100 p-6 rounded-2xl shadow-lg mb-8 animate-fade-in">
          <h2 className="text-2xl font-bold mb-2 text-brand-primary">Product Search</h2>
          <p className="text-base-content-secondary mb-4">
            Find a product from your live ETIM catalog to start the enrichment process.
          </p>
          <SearchBar onSearch={handleSearch} isLoading={isSearching} />
        </div>

        {error && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md mb-8 flex items-center animate-fade-in" role="alert">
                <AlertTriangle className="h-6 w-6 mr-3"/>
                <p>{error}</p>
            </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Search Results */}
          <div className="lg:col-span-4 animate-slide-in-up">
            <div className="bg-base-100 p-4 rounded-2xl shadow-lg min-h-[300px]">
              <h3 className="text-xl font-bold p-2 mb-2">Search Results</h3>
              <div className="overflow-y-auto max-h-[60vh] pr-2">
                {isSearching ? (
                  <div className="flex justify-center items-center h-48">
                    <Loader />
                  </div>
                ) : products.length > 0 ? (
                  <ul className="space-y-2">
                    {products.map((p) => (
                      <ProductCard
                        key={p.id}
                        product={p}
                        isSelected={selectedProduct?.id === p.id}
                        onSelect={handleSelectProduct}
                      />
                    ))}
                  </ul>
                ) : searchAttempted ? (
                   <div className="text-center p-8 text-base-content-secondary">
                        <Info className="h-10 w-10 mx-auto mb-2 text-brand-light"/>
                        <p className="font-semibold">No products found.</p>
                        <p className="text-sm">Your search returned no results. Please try different keywords.</p>
                    </div>
                ) : (
                    <div className="text-center p-8 text-base-content-secondary">
                        <Info className="h-10 w-10 mx-auto mb-2 text-brand-light"/>
                        <p>Enter a search term above to find products.</p>
                    </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Details & Enrichment */}
          <div className="lg:col-span-8 animate-slide-in-up" style={{ animationDelay: '100ms' }}>
            {selectedProduct ? (
              <div className="space-y-8">
                <ProductDetail product={selectedProduct} onEnrich={handleEnrich} isEnriching={isEnriching} />
                {isEnriching && (
                    <div className="bg-base-100 p-6 rounded-2xl shadow-lg flex flex-col items-center justify-center min-h-[200px]">
                        <Loader />
                        <p className="mt-4 text-base-content-secondary font-semibold">Gemini is enriching your product...</p>
                    </div>
                )}
                {enrichedData && <EnrichmentResult data={enrichedData} />}
              </div>
            ) : (
                <div className="bg-base-100 p-6 rounded-2xl shadow-lg flex items-center justify-center min-h-[300px]">
                    <div className="text-center text-base-content-secondary">
                        <Info className="h-12 w-12 mx-auto mb-3 text-brand-light"/>
                        <h3 className="text-xl font-bold text-base-content">Select a Product</h3>
                        <p>Product details and the AI enrichment tool will appear here.</p>
                    </div>
                </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
