
import { Product, ProductFeature } from '../types';

/**
 * This function maps a raw data object from the API to the `Product` type used within the application.
 * It's designed to be robust and handle common API response patterns, like:
 * - snake_case field names (e.g., `etim_class`)
 * - Features provided as a plain object of key-value pairs.
 * @param apiItem - A single item object from the API response.
 * @returns A `Product` object.
 */
const mapApiDataToProduct = (apiItem: any): Product => {
  const extractFeatures = (featuresData: any): ProductFeature[] => {
    if (!featuresData) return [];
    
    if (Array.isArray(featuresData)) {
      return featuresData
        .filter(f => f && typeof f.key !== 'undefined' && typeof f.value !== 'undefined')
        .map(f => ({ key: String(f.key), value: String(f.value) }));
    }
    
    if (typeof featuresData === 'object' && !Array.isArray(featuresData) && featuresData !== null) {
      return Object.entries(featuresData).map(([key, value]) => ({
        key: key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()), // Prettify key
        value: String(value)
      }));
    }
    return [];
  };

  return {
    id: String(apiItem.id),
    name: apiItem.name || 'Unnamed Product',
    description: apiItem.description || 'No description available.',
    etimClass: apiItem.etim_class || 'N/A',
    etimGroup: apiItem.etim_group || 'N/A',
    features: extractFeatures(apiItem.features),
  };
};


const API_BASE_URL = 'http://localhost:6333';
const COLLECTION_NAME = 'etim_products';

/**
 * Searches the live product catalog API.
 * @param searchTerm The term to search for.
 * @returns A promise that resolves to an array of `Product` objects.
 */
export const searchProducts = async (searchTerm: string): Promise<Product[]> => {
  console.log(`Searching LIVE API for products with term: "${searchTerm}"`);

  if (!searchTerm) {
    return [];
  }

  const targetUrl = `${API_BASE_URL}/items/${COLLECTION_NAME}?search=${encodeURIComponent(searchTerm)}`;
  
  try {
    const response = await fetch(targetUrl);

    if (!response.ok) {
      console.error(`API Error: ${response.status} ${response.statusText}`);
      const errorText = await response.text().catch(() => 'Could not read error response body.');
      console.error('API response body:', errorText);
      throw new Error(`Failed to search catalog. Server responded with status ${response.status}.`);
    }

    const jsonResponse = await response.json();

    if (!jsonResponse || !Array.isArray(jsonResponse.data)) {
      console.error('Invalid API response structure. Expected { data: [...] }', jsonResponse);
      throw new Error('Received an unexpected data format from the server.');
    }

    const results: Product[] = jsonResponse.data.map(mapApiDataToProduct);
    
    console.log(`LIVE API found ${results.length} products.`);
    return results;

  } catch (error: any) {
    console.error('Network error fetching products:', error);
    if (error.message.includes('Failed to fetch')) {
        throw new Error('Could not connect to the product catalog. Please ensure the server is running at http://localhost:6333 and has CORS enabled.');
    }
    // Re-throw other errors (like the ones we created for bad status codes)
    throw error;
  }
};