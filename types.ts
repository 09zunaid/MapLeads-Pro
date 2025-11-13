
export interface BusinessData {
  businessName: string;
  address: string | null;
  phone: string | null;
  website: string | null;
  rating: number | null;
  reviewCount: number | null;
}

export type ScrapingMode = 'fast' | 'pro';

export interface SearchParams {
  keyword: string;
  location: string;
}

export interface GeolocationCoordinates {
  latitude: number;
  longitude: number;
}

export interface ScrapeParams extends SearchParams {
  mode: ScrapingMode;
  coordinates: GeolocationCoordinates | null;
}

export interface GroundingSource {
  uri: string;
  title: string;
}

export interface GroundingChunk {
  maps?: {
    uri: string;
    title: string;
  };
  web?: {
    uri: string;
    title: string;
  };
}


export interface ScrapeResult {
  data: BusinessData[];
  sources: GroundingSource[];
}
