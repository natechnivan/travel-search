import { http, HttpResponse } from 'msw';
import data from './data.json';

export const handlers = [
  http.post('/api/hotels/infinite', async ({ request }) => {
    const body = await request.json() as any;
    const pageSize = body.pageSize ?? 20;
    const cursor = body.cursor ? Number(body.cursor) : 0;
    const search = (body.search ?? '').toLowerCase();
    const sort = body.sort ?? 'relevance';

    let items = data.hotels.filter(h =>
      h.name.toLowerCase().includes(search) || h.city.toLowerCase().includes(search)
    );
    if (sort === 'price') items.sort((a:any,b:any)=>a.price-b.price);
    if (sort === 'rating') items.sort((a:any,b:any)=>b.rating-a.rating);

    const slice = items.slice(cursor, cursor+pageSize);
    const nextCursor = cursor + pageSize < items.length ? String(cursor + pageSize) : null;
    return HttpResponse.json({ items: slice, nextCursor });
  }),

  http.post('/api/hotels/paged', async ({ request }) => {
    const body = await request.json() as any;
    const pageSize = body.pageSize ?? 20;
    const page = body.page ?? 1;
    const search = (body.search ?? '').toLowerCase();
    const sort = body.sort ?? 'relevance';

    let items = data.hotels.filter(h =>
      h.name.toLowerCase().includes(search) || h.city.toLowerCase().includes(search)
    );
    if (sort === 'price') items.sort((a:any,b:any)=>a.price-b.price);
    if (sort === 'rating') items.sort((a:any,b:any)=>b.rating-a.rating);

    const start = (page-1)*pageSize;
    const paged = { items: items.slice(start,start+pageSize), page, totalPages: Math.ceil(items.length/pageSize) };
    return HttpResponse.json(paged);
  }),
];

console.log('[MSW] handlers registered');