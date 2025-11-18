'use client';

import React, { useState, useEffect } from 'react';
import { useOrder } from './OrderContext';
import { PlusCircle, Loader2 } from 'lucide-react';

// Define the MenuItem type based on the API response
type MenuItem = {
  _id: string;
  name: string;
  price: number;
  category: string;
  description?: string;
};

type MenuCategory = {
  category: string;
  items: MenuItem[];
};

// Main Order Page Component
export default function OrdersPage() {
  const { addItem } = useOrder();
  
  const [menuData, setMenuData] = useState<MenuCategory[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch menu items from the API
  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch('/api/menu');
        
        if (!response.ok) {
          throw new Error('Failed to fetch menu items');
        }
        
        const data = await response.json();
        
        // Transform the flat menu items into categorized structure
        const categorizedMenu: MenuCategory[] = [];
        const categoryMap = new Map<string, MenuItem[]>();
        
        // Group items by category
        data.data.menuItems.forEach((item: MenuItem) => {
          if (!categoryMap.has(item.category)) {
            categoryMap.set(item.category, []);
          }
          categoryMap.get(item.category)!.push(item);
        });
        
        // Convert map to array of MenuCategory objects
        categoryMap.forEach((items, category) => {
          categorizedMenu.push({ category, items });
        });
        
        setMenuData(categorizedMenu);
        
        // Set the first category as active
        if (categorizedMenu.length > 0) {
          setActiveCategory(categorizedMenu[0].category);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error('Error fetching menu:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMenuItems();
  }, []);

  const handleAddItem = (item: MenuItem) => {
    // Add the selected item to the order, with a default quantity of 1
    addItem({ ...item, quantity: 1 });
  };

  // Find the items that match the currently selected category
  const activeMenuItems = menuData.find(cat => cat.category === activeCategory)?.items || [];

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-cyan-500 animate-spin mx-auto mb-4" />
          <p className="text-slate-300">Loading menu...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center bg-red-500/10 border border-red-500/50 rounded-lg p-6 max-w-md">
          <p className="text-red-400 font-semibold mb-2">Error Loading Menu</p>
          <p className="text-slate-300 text-sm">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-cyan-500 text-white rounded-md hover:bg-cyan-600 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Empty state
  if (menuData.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-slate-400">No menu items available</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Category Navigation */}
      <div className="border-b border-slate-700 sticky top-0 bg-slate-900 z-10 p-4">
        <nav className="flex flex-wrap gap-2">
          {menuData.map((category) => (
            <button
              key={category.category}
              onClick={() => setActiveCategory(category.category)}
              className={`${
                activeCategory === category.category
                  ? 'bg-cyan-500 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              } whitespace-nowrap rounded-md px-3 py-2 font-medium text-sm transition-colors cursor-pointer`}
            >
              {category.category}
            </button>
          ))}
        </nav>
      </div>

      {/* Menu Items Grid */}
      <div className="p-4 flex-grow overflow-y-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {activeMenuItems.map((item) => (
            <div
              key={item._id}
              onClick={() => handleAddItem(item)}
              className="group relative bg-slate-800 rounded-lg p-4 text-center cursor-pointer transition-transform transform hover:-translate-y-1 shadow-md hover:shadow-lg hover:shadow-cyan-500/20"
            >
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition-opacity rounded-lg"></div>
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <PlusCircle className="text-white" size={24}/>
              </div>
              <div className="relative flex flex-col h-full justify-between">
                <h3 className="text-base font-semibold text-white mb-1">{item.name}</h3>
                <p className="text-sm text-slate-400">रू {item.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}