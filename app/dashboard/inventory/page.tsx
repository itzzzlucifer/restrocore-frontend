'use client';

import React, { useState, useMemo } from 'react';
import { Package, Plus, X, Edit, Trash2, Search, AlertTriangle } from 'lucide-react';

// --- TYPE DEFINITIONS ---
type InventoryCategory = 'Produce' | 'Meat' | 'Dairy' | 'Dry Goods' | 'Beverages' | 'Spices' | 'Cleaning';

type InventoryItem = {
  id: number;
  name: string;
  category: InventoryCategory;
  stock: number;
  unit: 'kg' | 'litre' | 'pcs' | 'dozen';
  lowStockThreshold: number;
  supplier: string;
  unitCost: number;
};

// Props type for the InventoryModal component
type InventoryModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: InventoryItem) => void;
  item: InventoryItem | null;
};

// --- MOCK DATA ---
const initialInventory: InventoryItem[] = [
  { id: 1, name: 'Onions', category: 'Produce', stock: 50, unit: 'kg', lowStockThreshold: 10, supplier: 'Kalimati Vegetables', unitCost: 80 },
  { id: 2, name: 'Chicken Breast', category: 'Meat', stock: 25, unit: 'kg', lowStockThreshold: 5, supplier: 'Valley Cold Store', unitCost: 750 },
  { id: 3, name: 'Basmati Rice', category: 'Dry Goods', stock: 100, unit: 'kg', lowStockThreshold: 20, supplier: 'Kathmandu Supplies', unitCost: 150 },
  { id: 4, name: 'Milk', category: 'Dairy', stock: 15, unit: 'litre', lowStockThreshold: 5, supplier: 'DDC', unitCost: 110 },
  { id: 5, name: 'Coke', category: 'Beverages', stock: 72, unit: 'pcs', lowStockThreshold: 24, supplier: 'Coca-Cola Nepal', unitCost: 45 },
  { id: 6, name: 'Turmeric Powder', category: 'Spices', stock: 8, unit: 'kg', lowStockThreshold: 2, supplier: 'Patan Spices', unitCost: 400 },
  { id: 7, 'name': 'Floor Cleaner', 'category': 'Cleaning', stock: 12, unit: 'litre', lowStockThreshold: 3, 'supplier': 'Unilever Nepal', 'unitCost': 250 },
  { id: 8, name: 'Eggs', category: 'Dairy', stock: 6, unit: 'dozen', lowStockThreshold: 2, supplier: 'Valley Cold Store', unitCost: 180 },
];


// --- ADD/EDIT INVENTORY MODAL COMPONENT ---
const InventoryModal = ({ isOpen, onClose, onSave, item }: InventoryModalProps) => {
  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const newItem: InventoryItem = {
      id: item?.id || Date.now(),
      name: formData.get('name') as string,
      category: formData.get('category') as InventoryCategory,
      stock: Number(formData.get('stock')),
      unit: formData.get('unit') as 'kg' | 'litre' | 'pcs' | 'dozen',
      lowStockThreshold: Number(formData.get('lowStockThreshold')),
      supplier: formData.get('supplier') as string,
      unitCost: Number(formData.get('unitCost')),
    };
    onSave(newItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-slate-800 rounded-lg shadow-xl p-8 w-full max-w-lg">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">{item ? 'Edit Inventory Item' : 'Add New Item'}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={24} /></button>
        </div>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Form fields */}
          <div><label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-1">Item Name</label><input type="text" name="name" defaultValue={item?.name} className="w-full bg-slate-700 border border-slate-600 text-white rounded-md p-2" required /></div>
          <div><label htmlFor="category" className="block text-sm font-medium text-slate-300 mb-1">Category</label><select name="category" defaultValue={item?.category} className="w-full bg-slate-700 border border-slate-600 text-white rounded-md p-2"><option>Produce</option><option>Meat</option><option>Dairy</option><option>Dry Goods</option><option>Beverages</option><option>Spices</option><option>Cleaning</option></select></div>
          <div><label htmlFor="stock" className="block text-sm font-medium text-slate-300 mb-1">Current Stock</label><input type="number" name="stock" defaultValue={item?.stock} className="w-full bg-slate-700 border border-slate-600 text-white rounded-md p-2" required /></div>
          <div><label htmlFor="unit" className="block text-sm font-medium text-slate-300 mb-1">Unit</label><select name="unit" defaultValue={item?.unit} className="w-full bg-slate-700 border border-slate-600 text-white rounded-md p-2"><option>kg</option><option>litre</option><option>pcs</option><option>dozen</option></select></div>
          <div><label htmlFor="lowStockThreshold" className="block text-sm font-medium text-slate-300 mb-1">Low Stock Alert</label><input type="number" name="lowStockThreshold" defaultValue={item?.lowStockThreshold} className="w-full bg-slate-700 border border-slate-600 text-white rounded-md p-2" required /></div>
          <div><label htmlFor="supplier" className="block text-sm font-medium text-slate-300 mb-1">Supplier</label><input type="text" name="supplier" defaultValue={item?.supplier} className="w-full bg-slate-700 border border-slate-600 text-white rounded-md p-2" /></div>
          <div className="md:col-span-2"><label htmlFor="unitCost" className="block text-sm font-medium text-slate-300 mb-1">Unit Cost (रू)</label><input type="number" name="unitCost" defaultValue={item?.unitCost} className="w-full bg-slate-700 border border-slate-600 text-white rounded-md p-2" required /></div>
          
          <div className="md:col-span-2 mt-4 flex justify-end space-x-4">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-md bg-slate-600 text-white hover:bg-slate-500">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-md bg-cyan-600 text-white hover:bg-cyan-500 font-semibold">Save Item</button>
          </div>
        </form>
      </div>
    </div>
  );
};


// --- MAIN INVENTORY PAGE COMPONENT ---
export default function InventoryPage() {
  const [inventoryList, setInventoryList] = useState<InventoryItem[]>(initialInventory);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const handleOpenModal = (item: InventoryItem | null = null) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => setIsModalOpen(false);

  const handleSaveItem = (item: InventoryItem) => {
    setInventoryList(prev => editingItem ? prev.map(i => i.id === item.id ? item : i) : [...prev, item]);
    handleCloseModal();
  };

  const handleDeleteItem = (itemId: number) => {
    setInventoryList(prev => prev.filter(i => i.id !== itemId));
  };

  const filteredInventory = useMemo(() => {
    return inventoryList.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [inventoryList, searchTerm]);

  return (
    <div className="space-y-8">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-3xl font-bold text-white">Inventory Management</h1>
        <div className="flex items-center gap-4">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-700 border border-slate-600 text-white rounded-md py-2 pl-10 pr-4"
            />
          </div>
          <button onClick={() => handleOpenModal()} className="flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-cyan-600 text-white hover:bg-cyan-500 font-semibold transition shadow-md shrink-0">
            <Plus size={20} /> Add Item
          </button>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-slate-800 rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-900">
              <tr>
                <th className="p-4 text-sm font-semibold text-slate-300">Item Name</th>
                <th className="p-4 text-sm font-semibold text-slate-300">Category</th>
                <th className="p-4 text-sm font-semibold text-slate-300">Stock Level</th>
                <th className="p-4 text-sm font-semibold text-slate-300">Supplier</th>
                <th className="p-4 text-sm font-semibold text-slate-300">Unit Cost</th>
                <th className="p-4 text-sm font-semibold text-slate-300 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {filteredInventory.map((item) => {
                const isLowStock = item.stock <= item.lowStockThreshold;
                return (
                  <tr key={item.id} className="hover:bg-slate-700/50">
                    <td className="p-4 text-white font-medium">{item.name}</td>
                    <td className="p-4 text-slate-300">{item.category}</td>
                    <td className={`p-4 font-semibold ${isLowStock ? 'text-red-400' : 'text-slate-300'}`}>
                      <div className="flex items-center gap-2">
                        {isLowStock && <AlertTriangle size={16} />}
                        {item.stock} {item.unit}
                      </div>
                    </td>
                    <td className="p-4 text-slate-300">{item.supplier}</td>
                    <td className="p-4 text-slate-300">रू {item.unitCost.toLocaleString()}</td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-4">
                         <button onClick={() => handleOpenModal(item)} className="text-slate-400 hover:text-blue-400"><Edit size={18} /></button>
                         <button onClick={() => handleDeleteItem(item.id)} className="text-slate-400 hover:text-red-400"><Trash2 size={18} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      
      <InventoryModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        onSave={handleSaveItem}
        item={editingItem}
      />
    </div>
  );
}

