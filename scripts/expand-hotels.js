import fs from 'fs';
const base = JSON.parse(fs.readFileSync('src/mocks/data.json', 'utf-8')).hotels;

const cities = ['Bangkok', 'Phuket', 'Krabi', 'Chiang Mai', 'Pattaya', 'Hua Hin', 'Koh Samui'];
const hotels = [];

for (let i = 0; i < 300; i++) {
  const seed = base[i % base.length];
  const city = cities[i % cities.length];
  hotels.push({
    id: i + 1,
    name: `${seed.name} #${i + 1}`,
    city,
    price: seed.price + ((i % 20) * 50),
    rating: Math.max(3, Math.min(5, seed.rating + ((i % 5) - 2) * 0.1)),
    amenities: (i % 3 === 0) ? ['wifi', 'pool'] : (i % 2 === 0 ? ['wifi'] : [])
  });
}

fs.writeFileSync('src/mocks/data.json', JSON.stringify({ hotels }, null, 2));
console.log('✅ data.json expanded to', hotels.length, 'entries');
