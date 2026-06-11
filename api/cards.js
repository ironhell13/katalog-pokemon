import supabase from './_supabase.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    // GET - Fetch all cards
    if (req.method === 'GET') {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return res.status(200).json(data);
    }

    // POST - Create new card (Admin)
    if (req.method === 'POST') {
      const { name, image_url, price, description, set_name, rarity } = req.body;
      if (!name || !price) {
        return res.status(400).json({ error: 'Name and price are required' });
      }
      const { data, error } = await supabase
        .from('products')
        .insert({ name, image_url, price, description, set_name, rarity })
        .select()
        .single();
      if (error) throw error;
      return res.status(201).json(data);
    }

    // PUT - Update card (Admin)
    if (req.method === 'PUT') {
      const { id, name, image_url, price, description, set_name, rarity } = req.body;
      if (!id) return res.status(400).json({ error: 'Card ID is required' });
      const { data, error } = await supabase
        .from('products')
        .update({ name, image_url, price, description, set_name, rarity, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return res.status(200).json(data);
    }

    // DELETE - Delete card (Admin)
    if (req.method === 'DELETE') {
      const { id } = req.body;
      if (!id) return res.status(400).json({ error: 'Card ID is required' });
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);
      if (error) throw error;
      return res.status(200).json({ ok: true });
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API error:', err);
    res.status(500).json({ error: err.message });
  }
}