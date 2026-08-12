import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  Edit3, 
  Trash2, 
  Eye, 
  AlertCircle, 
  CheckCircle, 
  Package,
  Layers,
  Star,
  Sparkles
} from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { Product } from '../../../types';

interface ProductsTabProps {
  onAddProduct: () => void;
  onEditProduct: (productId: string) => void;
}

export const ProductsTab: React.FC<ProductsTabProps> = ({ onAddProduct, onEditProduct }) => {
  const { products, deleteProduct, categories, showToast } = useStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [stockFilter, setStockFilter] = useState<'All' | 'In Stock' | 'Low Stock' | 'Out of Stock'>('All');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filteredProducts = products.filter((p) => {
    const matchesSearch = 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;

    let matchesStock = true;
    if (stockFilter === 'In Stock') matchesStock = p.stock > 5;
    if (stockFilter === 'Low Stock') matchesStock = p.stock > 0 && p.stock <= 5;
    if (stockFilter === 'Out of Stock') matchesStock = p.stock === 0;

    return matchesSearch && matchesCategory && matchesStock;
  });

  const handleDelete = (id: string, name: string) => {
    deleteProduct(id);
    setDeletingId(null);
    showToast(`Product "${name}" deleted from store.`, 'info');
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <Package className="w-6 h-6 text-amber-400" />
            <span>Product Catalog Management</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Manage product listings, pricing, variants, descriptions, stock inventory, and SEO properties.
          </p>
        </div>
        <button
          onClick={onAddProduct}
          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors shadow-lg shadow-amber-500/10 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search Field */}
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search by name, SKU, brand..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-2.5" />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 w-full md:w-auto flex-wrap">
          {/* Category Filter */}
          <div className="flex items-center gap-1.5 bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700 text-xs">
            <Layers className="w-3.5 h-3.5 text-amber-400" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="All" className="bg-slate-900 text-white">All Categories</option>
              {categories.map((c) => (
                <option key={c} value={c} className="bg-slate-900 text-white">{c}</option>
              ))}
            </select>
          </div>

          {/* Stock Filter */}
          <div className="bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700 text-xs">
            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value as any)}
              className="bg-transparent text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="All" className="bg-slate-900 text-white">All Stock Levels</option>
              <option value="In Stock" className="bg-slate-900 text-white">In Stock (&gt;5)</option>
              <option value="Low Stock" className="bg-slate-900 text-white">Low Stock (1-5)</option>
              <option value="Out of Stock" className="bg-slate-900 text-white">Out of Stock (0)</option>
            </select>
          </div>

          <span className="text-xs text-slate-400 font-medium">
            Showing <strong className="text-white">{filteredProducts.length}</strong> products
          </span>
        </div>

      </div>

      {/* Products Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-800/80 text-slate-400 text-[11px] uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-4">Product Info</th>
                <th className="p-4">SKU & Category</th>
                <th className="p-4">Price / Compare</th>
                <th className="p-4">Stock</th>
                <th className="p-4">Rating</th>
                <th className="p-4">Badges</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredProducts.map((p) => {
                const isLow = p.stock > 0 && p.stock <= 5;
                const isOut = p.stock === 0;

                return (
                  <tr key={p.id} className="hover:bg-slate-800/40 transition-colors">
                    {/* Image + Name */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-12 h-12 object-cover rounded-xl bg-slate-800 border border-slate-700/60 shrink-0"
                        />
                        <div className="min-w-0">
                          <h4 className="font-bold text-white text-xs truncate max-w-xs">{p.name}</h4>
                          <p className="text-[11px] text-slate-400 line-clamp-1">{p.shortDescription}</p>
                        </div>
                      </div>
                    </td>

                    {/* SKU & Category */}
                    <td className="p-4">
                      <div className="font-mono text-amber-400 font-bold">{p.sku}</div>
                      <div className="text-[10px] text-slate-400">{p.category}</div>
                    </td>

                    {/* Price */}
                    <td className="p-4">
                      <div className="font-bold text-white">${p.price.toFixed(2)}</div>
                      {p.compareAtPrice && p.compareAtPrice > p.price && (
                        <div className="text-[10px] text-slate-500 line-through">
                          ${p.compareAtPrice.toFixed(2)}
                        </div>
                      )}
                    </td>

                    {/* Stock Status */}
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        isOut 
                          ? 'bg-rose-950 text-rose-400 border border-rose-800' 
                          : isLow 
                          ? 'bg-amber-950 text-amber-400 border border-amber-800'
                          : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      }`}>
                        {isOut ? (
                          <>
                            <AlertCircle className="w-3 h-3" />
                            <span>Out of Stock</span>
                          </>
                        ) : isLow ? (
                          <>
                            <AlertCircle className="w-3 h-3" />
                            <span>Low Stock ({p.stock})</span>
                          </>
                        ) : (
                          <>
                            <CheckCircle className="w-3 h-3" />
                            <span>In Stock ({p.stock})</span>
                          </>
                        )}
                      </span>
                    </td>

                    {/* Rating */}
                    <td className="p-4">
                      <div className="flex items-center gap-1 text-amber-400 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span>{p.rating}</span>
                        <span className="text-slate-500 text-[10px]">({p.reviewCount})</span>
                      </div>
                    </td>

                    {/* Badges / Status */}
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {p.isFeatured && (
                          <span className="px-2 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded text-[9px] font-bold uppercase">
                            Featured
                          </span>
                        )}
                        {p.isBestSeller && (
                          <span className="px-2 py-0.5 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded text-[9px] font-bold uppercase">
                            Best Seller
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Action buttons */}
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => onEditProduct(p.id)}
                          className="p-1.5 bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-amber-400 rounded-lg transition-colors"
                          title="Edit Product"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeletingId(p.id)}
                          className="p-1.5 bg-slate-800 hover:bg-rose-600 hover:text-white text-rose-400 rounded-lg transition-colors"
                          title="Delete Product"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-slate-400">
                    No products matching your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deletingId && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-sm w-full p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">Confirm Product Deletion</h3>
            <p className="text-xs text-slate-400">
              Are you sure you want to remove this product from the store catalog? This action cannot be undone.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setDeletingId(null)}
                className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-2.5 rounded-xl text-xs"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  const target = products.find(p => p.id === deletingId);
                  if (target) handleDelete(target.id, target.name);
                }}
                className="flex-1 bg-rose-600 hover:bg-rose-500 text-white font-bold py-2.5 rounded-xl text-xs"
              >
                Delete Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
