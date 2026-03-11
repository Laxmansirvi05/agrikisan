import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Filter, Tag, Info } from 'lucide-react';
import { db } from '../firebase';
import { collection, onSnapshot } from 'firebase/firestore';
import { Product } from '../types';

export const Marketplace: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filter, setFilter] = useState<'all' | 'pesticide' | 'fertilizer' | 'tool'>('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'products'), (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
      setProducts(items);
    });
    return () => unsubscribe();
  }, []);

  // Mock data if empty
  const displayProducts = products.length > 0 ? products : [
    { id: '1', name: 'Neem Oil Concentrate', description: 'Organic pesticide for broad-spectrum control.', price: 450, category: 'pesticide', imageUrl: 'https://picsum.photos/seed/neem/400/300' },
    { id: '2', name: 'NPK 19:19:19', description: 'Balanced water-soluble fertilizer for all crops.', price: 1200, category: 'fertilizer', imageUrl: 'https://picsum.photos/seed/npk/400/300' },
    { id: '3', name: 'Hand Weeder', description: 'Ergonomic tool for efficient weed removal.', price: 250, category: 'tool', imageUrl: 'https://picsum.photos/seed/tool/400/300' },
    { id: '4', name: 'Bacillus Thuringiensis', description: 'Biological pesticide for caterpillar control.', price: 600, category: 'pesticide', imageUrl: 'https://picsum.photos/seed/bt/400/300' },
  ] as Product[];

  const filteredProducts = displayProducts.filter(p => 
    (filter === 'all' || p.category === filter) &&
    (p.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-emerald-800">Kisan Shop</h2>
          <p className="text-emerald-600">Quality pesticides and fertilizers for your farm.</p>
        </div>
        <div className="flex items-center space-x-2 bg-white rounded-xl px-4 py-2 shadow-sm border border-emerald-100">
          <Search size={20} className="text-emerald-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="outline-none bg-transparent"
          />
        </div>
      </div>

      <div className="flex space-x-2 overflow-x-auto pb-2">
        {['all', 'pesticide', 'fertilizer', 'tool'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat as any)}
            className={`px-6 py-2 rounded-full capitalize transition-all ${
              filter === cat 
                ? 'bg-emerald-600 text-white shadow-md' 
                : 'bg-white text-emerald-600 border border-emerald-100 hover:bg-emerald-50'
            }`}
          >
            {cat}s
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-emerald-50 overflow-hidden hover:shadow-md transition-shadow group">
            <div className="relative h-48 overflow-hidden">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold text-emerald-700 flex items-center space-x-1">
                <Tag size={12} />
                <span>₹{product.price}</span>
              </div>
            </div>
            <div className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold text-emerald-500 tracking-wider">{product.category}</span>
              </div>
              <h3 className="font-bold text-emerald-900 group-hover:text-emerald-600 transition-colors">{product.name}</h3>
              <p className="text-sm text-emerald-600 line-clamp-2">{product.description}</p>
              <button className="w-full mt-4 bg-emerald-50 text-emerald-700 py-2 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:bg-emerald-600 hover:text-white transition-all">
                <ShoppingBag size={18} />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12 space-y-4">
          <Info size={48} className="mx-auto text-emerald-200" />
          <p className="text-emerald-800 font-medium">No products found matching your search.</p>
        </div>
      )}
    </div>
  );
};
