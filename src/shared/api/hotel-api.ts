import { api } from './apiClient';

export type Hotel = { id:number; name:string; city:string; price:number; rating:number; amenities:string[] };
export type CursorPage<T> = { items: T[]; nextCursor?: string | null };
export type NumberedPage<T> = { items: T[]; page: number; totalPages: number };

export async function fetchHotelsInfinite(params:any): Promise<CursorPage<Hotel>> {
  return api('/api/hotels/infinite', { method:'POST', body: JSON.stringify(params) });
}
export async function fetchHotelsPaged(params:any): Promise<NumberedPage<Hotel>> {
  return api('/api/hotels/paged', { method:'POST', body: JSON.stringify(params) });
}