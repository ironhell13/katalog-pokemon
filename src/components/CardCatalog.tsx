import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, RefreshCw, X, Check } from 'lucide-react';
import { PokemonCard, ScrydexResponse } from '../types';
import { useCart } from '../context/CartContext';

interface CardCatalogProps {
  card: PokemonCard;
}

export function CardCatalogItem({ card }: CardCatalogProps) {
  const { addToCart } = useCart();
  const [isLoadingPrice, setIsLoadingPrice] = useState(false);
  const [currentPrice, setCurrentPrice] = useState<number | null>(null);
  const [priceSource, setPriceSource] = useState<string>('');
  const [addedToCart, setAddedToCart] = useState(false);

  // Fetch real-time price from Scrydex API
  const checkCurrentPrice = async () => {
    setIsLoadingPrice(true);
    try {
      const response = await fetch(`/api/scrydex?search=${encodeURIComponent(card.name)}`);
      const data: ScrydexResponse = await response.json();
      
      if (data.data && data.data.length > 0) {
        const scrydexCard = data.data[0];
        let price = null;
        
        // Try to get price in priority order
        if (scrydexCard.prices) {
          price = parseFloat(String(scrydexCard.prices.usd_foil || scrydexCard.prices.usd || 0));
        }
        
        if (price && price > 0) {
          // Convert USD to IDR (approximate rate)
          const idrPrice = Math.round(price * 15500);
          setCurrentPrice(idrPrice);
          setPriceSource(data.meta?.mock ? 'Simulasi' : 'Scrydex API');
        } else {
          // Fallback to base price
          setCurrentPrice(card.price);
          setPriceSource('Harga Manual');
        }
      } else {
        setCurrentPrice(card.price);
        setPriceSource('Harga Manual');
      }
    } catch (error) {
      console.error('Error fetching price:', error);
      setCurrentPrice(card.price);
      setPriceSource('Harga Manual');
    } finally {
      setIsLoadingPrice(false);
    }
  };

  const handleAddToCart = () => {
    addToCart(card);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const displayPrice = currentPrice || card.price;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300"
    >
      {/* Card Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
        <img
          src={card.image_url}
          alt={card.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.pokemontcg.io/base1/1_hires.png';
          }}
        />
        {card.rarity && (
          <span className="absolute top-3 right-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
            {card.rarity}
          </span>
        )}
      </div>

      {/* Card Info */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-1 truncate" title={card.name}>
          {card.name}
        </h3>
        {card.set_name && (
          <p className="text-sm text-gray-500 mb-2">{card.set_name}</p>
        )}
        
        {/* Price Display */}
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-xs text-gray-400">Harga</p>
            <p className="text-xl font-bold text-red-600">
              Rp {displayPrice.toLocaleString('id-ID')}
            </p>
            {priceSource && (
              <p className="text-xs text-green-600 flex items-center gap-1">
                <RefreshCw className="w-3 h-3" />
                {priceSource}
              </p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={checkCurrentPrice}
            disabled={isLoadingPrice}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-orange-500 text-white py-2 px-3 rounded-xl font-medium hover:from-red-600 hover:to-orange-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            {isLoadingPrice ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <RefreshCw className="w-4 h-4" />
            )}
            <span className="hidden sm:inline">Cek Harga Terkini</span>
            <span className="sm:hidden">Cek Harga</span>
          </button>
          
          <button
            onClick={handleAddToCart}
            className={`flex items-center justify-center gap-2 py-2 px-4 rounded-xl font-medium transition-all text-sm ${
              addedToCart
                ? 'bg-green-500 text-white'
                : 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white hover:from-orange-600 hover:to-yellow-600'
            }`}
          >
            {addedToCart ? (
              <>
                <Check className="w-4 h-4" />
                <span className="hidden sm:inline">Ditambahkan!</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                <span className="hidden sm:inline">Tambah ke Keranjang</span>
                <span className="sm:hidden">Tambah</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}