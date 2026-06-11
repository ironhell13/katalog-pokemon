import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Search, Shield, Zap, Star, Circle } from 'lucide-react';
import { PokemonCard } from '../types';
import { CardCatalogItem } from '../components/CardCatalog';
import { FloatingCart } from '../components/FloatingCart';

export function CatalogPage() {
  const [cards, setCards] = useState<PokemonCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRarity, setSelectedRarity] = useState<string>('all');

  // Fetch all cards from API
  const fetchCards = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/cards');
      const data = await res.json();
      setCards(data);
    } catch (err) {
      console.error('Error fetching cards:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCards();
  }, []);

  // Filter cards based on search and rarity
  const filteredCards = cards.filter(card => {
    const matchesSearch = card.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      card.set_name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRarity = selectedRarity === 'all' || card.rarity === selectedRarity;
    return matchesSearch && matchesRarity;
  });

  // Get unique rarities for filter
  const rarities = ['all', ...new Set(cards.map(card => card.rarity).filter(Boolean))];

  // WhatsApp number for checkout (change to your number)
  const WHATSAPP_NUMBER = '6281234567890';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Hero Section - Pokemon Themed */}
      <header className="relative overflow-hidden">
        {/* Background Layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-600 via-red-500 to-orange-500" />
        
        {/* Pokeball Pattern Background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Large Pokeball decorations */}
          <motion.div 
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-32 -right-32 w-96 h-96 opacity-10"
          >
            <div className="w-full h-full rounded-full border-[40px] border-white relative">
              <div className="absolute top-1/2 left-0 right-0 h-20 bg-white -translate-y-1/2" />
              <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 border-[12px] border-red-600" />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ rotate: 360 }}
            animate={{ rotate: 0 }}
            transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
            className="absolute -bottom-48 -left-48 w-[500px] h-[500px] opacity-10"
          >
            <div className="w-full h-full rounded-full border-[50px] border-white relative">
              <div className="absolute top-1/2 left-0 right-0 h-24 bg-white -translate-y-1/2" />
              <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 border-[16px] border-red-600" />
            </div>
          </motion.div>

          {/* Floating small pokeballs */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: 0, x: 0 }}
              animate={{ 
                y: [0, -20, 0],
                x: [0, 10, 0]
              }}
              transition={{ 
                duration: 3 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.3
              }}
              className="absolute opacity-20"
              style={{
                top: `${15 + i * 12}%`,
                left: `${10 + i * 15}%`
              }}
            >
              <div className="w-8 h-8 rounded-full border-4 border-white relative">
                <div className="absolute top-1/2 left-0 right-0 h-2 bg-white -translate-y-1/2" />
                <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 border-2 border-red-600" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* White curve at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent" />

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 py-12 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            {/* Logo Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="flex items-center justify-center mb-6"
            >
              <div className="relative">
                {/* Pokeball Logo */}
                <motion.div
                  animate={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                  className="w-20 h-20 sm:w-24 sm:h-24 relative"
                >
                  {/* Top half - Red */}
                  <div className="absolute inset-0 rounded-t-full bg-gradient-to-br from-red-400 to-red-600 border-4 border-white shadow-2xl" />
                  {/* Bottom half - White */}
                  <div className="absolute inset-0 rounded-b-full bg-gradient-to-t from-gray-100 to-white border-4 border-white shadow-2xl" style={{ clipPath: 'polygon(0 50%, 100% 50%, 100% 100%, 0 100%)' }} />
                  {/* Center band */}
                  <div className="absolute top-1/2 left-0 right-0 h-4 bg-gray-800 -translate-y-1/2" />
                  {/* Center button */}
                  <div className="absolute top-1/2 left-1/2 w-8 h-8 bg-gradient-to-br from-gray-100 to-white rounded-full -translate-x-1/2 -translate-y-1/2 border-4 border-gray-800 shadow-lg" />
                  {/* Shine effect */}
                  <div className="absolute top-2 left-4 w-6 h-4 bg-white/40 rounded-full blur-sm" />
                </motion.div>
                
                {/* Sparkles around pokeball */}
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="absolute -top-2 -right-2"
                >
                  <Star className="w-6 h-6 text-yellow-300 fill-yellow-300" />
                </motion.div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                  className="absolute -bottom-1 -left-3"
                >
                  <Star className="w-4 h-4 text-yellow-200 fill-yellow-200" />
                </motion.div>
              </div>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl sm:text-7xl font-black text-white mb-2 tracking-tight"
            >
              <span className="drop-shadow-lg">Pocket</span>
              <span className="text-yellow-300 drop-shadow-lg"> Vault</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-6 font-medium"
            >
              🎴 Gotta Catch 'Em All! Koleksi kartu Pokemon premium dengan harga terbaik
            </motion.p>

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white text-sm font-semibold px-5 py-2 rounded-full border border-white/30 mb-8"
            >
              <Zap className="w-4 h-4 text-yellow-300" />
              <span>Harga Real-time dari Scrydex API</span>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap items-center justify-center gap-4 sm:gap-8"
            >
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Shield className="w-5 h-5 text-yellow-300" />
                <span className="text-white font-medium">100% Original</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Circle className="w-5 h-5 text-yellow-300 fill-yellow-300" />
                <span className="text-white font-medium">Koleksi Lengkap</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Zap className="w-5 h-5 text-yellow-300" />
                <span className="text-white font-medium">Checkout Mudah</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* Filter Section */}
      <div className="sticky top-0 z-30 bg-white/90 backdrop-blur-lg border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Cari kartu Pokemon..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all bg-white"
              />
            </div>
            
            <select
              value={selectedRarity}
              onChange={(e) => setSelectedRarity(e.target.value)}
              className="px-4 py-3 rounded-xl border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all bg-white"
            >
              {rarities.map(rarity => (
                <option key={rarity} value={rarity}>
                  {rarity === 'all' ? 'Semua Rarity' : rarity}
                </option>
              ))}
            </select>
            
            <button
              onClick={fetchCards}
              disabled={loading}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-16 h-16 relative mb-4"
            >
              <div className="absolute inset-0 rounded-t-full bg-red-500" />
              <div className="absolute inset-0 rounded-b-full bg-white" style={{ clipPath: 'polygon(0 50%, 100% 50%, 100% 100%, 0 100%)' }} />
              <div className="absolute top-1/2 left-0 right-0 h-3 bg-gray-800 -translate-y-1/2" />
              <div className="absolute top-1/2 left-1/2 w-6 h-6 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 border-3 border-gray-800" />
            </motion.div>
            <p className="text-gray-500 font-medium">Loading Pokemon Cards...</p>
          </div>
        ) : filteredCards.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Tidak ada kartu ditemukan
            </h3>
            <p className="text-gray-500">
              Coba ubah kata kunci pencarian atau filter
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCards.map((card, index) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <CardCatalogItem card={card} />
              </motion.div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-12 mt-16 relative overflow-hidden">
        {/* Footer decoration */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-32 h-32 rounded-full border-8 border-white" />
          <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full border-8 border-white" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-10 relative">
              <div className="absolute inset-0 rounded-t-full bg-red-500" />
              <div className="absolute inset-0 rounded-b-full bg-white" style={{ clipPath: 'polygon(0 50%, 100% 50%, 100% 100%, 0 100%)' }} />
              <div className="absolute top-1/2 left-0 right-0 h-2 bg-gray-800 -translate-y-1/2" />
              <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 border-2 border-gray-800" />
            </div>
            <h3 className="text-2xl font-bold">
              <span className="text-white">Pocket</span>
              <span className="text-yellow-400"> Vault</span>
            </h3>
          </div>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            Toko kartu Pokemon terpercaya dengan koleksi lengkap dan harga bersaing. 
            Gotta Catch 'Em All!
          </p>
          <div className="flex items-center justify-center gap-6 text-gray-500 text-sm">
            <span>© 2024 Pocket Vault</span>
            <span>•</span>
            <span>All Rights Reserved</span>
          </div>
        </div>
      </footer>

      {/* Floating Cart */}
      <FloatingCart whatsappNumber={WHATSAPP_NUMBER} />
    </div>
  );
}