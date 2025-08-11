
export interface ProductFeature {
    key: string;
    value: string;
}

export interface Product {
    id: string;
    name: string;
    description: string;
    etimClass: string;
    etimGroup: string;
    features: ProductFeature[];
}

export interface EnrichedData {
    seoTitle: string;
    metaDescription: string;
    enrichedDescription: string;
}
