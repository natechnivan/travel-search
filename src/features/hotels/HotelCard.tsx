export function HotelCard(h: { id:number; name:string; city:string; price:number; rating:number; amenities:string[] }) {
  return (
    <div className="hotel-card" style={{background:'#fff',border:'1px solid #e5e7eb',borderRadius:10,padding:12,marginBottom:8}}>
      <div style={{display:'flex',justifyContent:'space-between'}}>
        <strong>{h.name}</strong><span>{h.rating}⭐</span>
      </div>
      <div>{h.city}</div>
      <div>₹{h.price.toLocaleString()}</div>
      <div style={{fontSize:12,opacity:.7}}>Amenities: {h.amenities.join(', ') || '—'}</div>
    </div>
  );
}
