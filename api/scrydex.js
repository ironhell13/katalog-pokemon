// Scrydex API proxy to fetch real-time Pokemon card prices
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { search, name } = req.query;
    const searchTerm = search || name;
    
    // Scrydex API endpoint for Pokemon cards
    const scrydexUrl = searchTerm 
      ? `https://api.scrydex.com/pokemon/v1/cards?search=${encodeURIComponent(searchTerm)}`
      : 'https://api.scrydex.com/pokemon/v1/cards';

    const response = await fetch(scrydexUrl, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'PokemonCardShop/1.0'
      }
    });

    if (!response.ok) {
      // If Scrydex fails, return mock data for demo
      const mockData = generateMockPriceData(searchTerm);
      return res.status(200).json(mockData);
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (err) {
    console.error('Scrydex API error:', err);
    // Return mock data on error
    const mockData = generateMockPriceData(req.query.search || req.query.name);
    return res.status(200).json(mockData);
  }
}

// Generate mock price data when API is unavailable
function generateMockPriceData(searchTerm) {
  const basePrice = Math.floor(Math.random() * 50000) + 5000;
  return {
    data: [
      {
        id: 'mock-1',
        name: searchTerm || 'Pokemon Card',
        prices: {
          usd: (basePrice / 15000).toFixed(2),
          usd_foil: ((basePrice * 1.5) / 15000).toFixed(2)
        },
        set: {
          name: 'Demo Set'
        }
      }
    ],
    meta: {
      mock: true,
      message: 'Using simulated prices (API unavailable)'
    }
  };
}