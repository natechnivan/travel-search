export type QueryParams = {
  search: string;
  sort: 'price' | 'rating' | 'relevance';
};

export interface Hotel {
  id: number;
  name: string;
  city: string;
  price: number;
  rating: number;
  amenities: string[];
}

export interface HotelPage {
  items: Hotel[];
  nextCursor?: string | null;
}
