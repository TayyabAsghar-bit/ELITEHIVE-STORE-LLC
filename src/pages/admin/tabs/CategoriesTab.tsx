import React, { useState } from 'react';
import { Layers, Plus, Trash2, Edit2, Package, Tag } from 'lucide-react';
import { useStore } from '../../../context/StoreContext';

export const CategoriesTab: React.FC = () => {
  const { categories, addCategory, deleteCategory, products, showToast } = useStore();
  const [newCategoryName, setNewCategoryName] = useState('');

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCategoryName.trim()) {
      addCategory(newCategoryName.trim());
      setNewCategoryName('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <Layers className="w-6 h-6 text-amber-400" />
            <span>Store Categories & Taxonomies</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Organize catalog products into primary categories for customer navigation and filters.
          </p>
        </div>
      </div>

      {/* Add New Category Box */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Create New Category</h3>
        <form onSubmit={handleCreateCategory} className="flex gap-3 max-w-lg">
          <input
            type="text"
            placeholder="Enter category name (e.g. Smart Audio, Travel Gear)..."
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            required
            className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
          />
          <button
            type="submit"
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 shrink-0 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Category</span>
          </button>
        </form>
      </div>

      {/* Category List Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => {
          const productCount = products.filter((p) => p.category === cat).length;

          return (
            <div key={cat} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex items-center justify-between gap-4 hover:border-slate-700 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                  <Tag className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{cat}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">{productCount} active product(s)</p>
                </div>
              </div>

              <button
                onClick={() => deleteCategory(cat)}
                className="p-2 text-slate-500 hover:text-rose-400 hover:bg-slate-800 rounded-xl transition-colors"
                title="Delete Category"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
