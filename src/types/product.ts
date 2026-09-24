export interface ProductFinish {
  id: string;
  name: string;
  colorCode: string; // Hex for swatch
  image: string;     // Dedicated image asset for this finish
  description?: string;
}

export interface ProductSpecItem {
  label: string;
  value: string;
}

export interface ProductSpecificationGroup {
  category: string;
  specs: ProductSpecItem[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: 'Over-Ear' | 'Open-Back' | 'Wireless';
  price: number;
  currency: string;
  description: string;
  longDescription: string[];
  heroImage: string;
  gallery: string[];
  finishes: ProductFinish[];
  features: {
    title: string;
    description: string;
  }[];
  specifications: {
    acousticDesign: string;
    transducerType: string;
    transducerSize: string;
    frequencyResponse: string;
    totalHarmonicDistortion: string;
    impedance: string;
    sensitivity: string;
    weight: string;
    batteryLife: string;
    connectivity: string;
    materials: string;
  };
  inStock: boolean;
  highlighted?: boolean;
}

export interface CartItem {
  product: Product;
  selectedFinish: ProductFinish;
  quantity: number;
}
