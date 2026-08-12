import React, { useState } from 'react';
import { 
  Boxes, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  Plus, 
  Minus, 
  Search, 
  RefreshCw,
  TrendingDown
} from 'lucide-react';
import { useStore } from '../../../context/StoreContext';

export const InventoryTab: React.FC = () => {
  const { products, updateProduct, orders, showToast } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState<'All' | 'Low Stock' | 'Out of Stock' | 'Well Stocked'>('All');

  // Calculate Reserved stock per product from processing/placed orders
  const getReservedStock = (productId: string) => {
    let reserved = 0;
    orders.forEach((order) => {
      if (order.status === 'Placed' || order.status === 'Processing') {
        order.items.forEach((item) => {
          if (item.productId === productId) {
            reserved += item.quantity;
          }
        });
      }
    });
    return reserved;
  };

  const inventoryItems = products.map((p) => {
    const totalStock = p.stock;
    const reservedStock = getReservedStock(p.id);
    const availableStock = Math.max(0, totalStock - reservedStock);

    let status: 'Out of Stock' | 'Low Stock' | 'Well Stocked' = 'Well Stocked';
    if (totalStock === 0) status = 'Out of Stock';
    else if (totalStock <= 5) status = 'Low Stock';

    return {
      product: p,
      totalStock,
      reservedStock,
      availableStock,
      status
    };
  });

  const filteredItems = inventoryItems.filter((item) => {
    const matchesSearch =
      item.product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.product.sku.toLowerCase().includes(searchTerm.toLowerCase());

    if (filterLevel === 'All') return matchesSearch;
    return matchesSearch && item.status === filterLevel;
  });

  const handleStockAdjust = (productId: string, delta: number) => {
    const target = products.find((p) => p.id === productId);
    if (target) {
      const newStock = Math.max(0, target.stock + delta);
      updateProduct({ ...target, stock: newStock, updatedAt: new Date().toISOString() });
      showToast(`Stock updated for ${target.name} (${newStock} units)`, 'info');
    }
  };

  const handleSetStockDirect = (productId: string, newQty: number) => {
    const target = products.find((p) => p.id === productId);
    if (target) {
      const qty = Math.max(0, newQty);
      updateProduct({ ...target, stock: qty, updatedAt: new Date().toISOString() });
      showToast(`Stock set to ${qty} for ${target.name}`, 'info');
    }
  };

  // Summary counts
  const totalStockCount = inventoryItems.reduce((acc, i) => acc + i.totalStock, 0);
  const totalReservedCount = inventoryItems.reduce((acc, i) => acc + i.reservedStock, 0);
  const totalAvailableCount = inventoryItems.reduce((acc, i) => acc + i.availableStock, 0);
  const lowStockCount = inventoryItems.filter((i) => i.status === 'Low Stock').length;
  const outOfStockCount = inventoryItems.filter((i) => i.status === 'Out of Stock').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <Boxes className="w-6 h-6 text-amber-400" />
            <span>Inventory & Stock Controller</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Real-time tracking of total physical stock, reserved order allocations, and available customer units.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          <span className="text-xs font-semibold text-slate-400">Total Physical Stock</span>
          <div className="text-2xl font-black text-white mt-1">{totalStockCount}</div>
          <span className="text-[10px] text-slate-500">Across all catalog SKUs</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          <span className="text-xs font-semibold text-blue-400">Reserved (Open Orders)</span>
          <div className="text-2xl font-black text-blue-400 mt-1">{totalReservedCount}</div>
          <span className="text-[10px] text-slate-500">Processing fulfillment</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          <span className="text-xs font-semibold text-emerald-400">Net Available</span>
          <div className="text-2xl font-black text-emerald-400 mt-1">{totalAvailableCount}</div>
          <span className="text-[10px] text-slate-500">Ready for purchase</span>
        </div>

        <div className="bg-slate-900 border border-amber-500/30 p-4 rounded-2xl">
          <span className="text-xs font-semibold text-amber-400">Low Stock SKUs</span>
          <div className="text-2xl font-black text-amber-400 mt-1">{lowStockCount}</div>
          <span className="text-[10px] text-slate-500">1 to 5 units remaining</span>
        </div>

        <div className="bg-slate-900 border border-rose-500/30 p-4 rounded-2xl">
          <span className="text-xs font-semibold text-rose-400">Out of Stock SKUs</span>
          <div className="text-2xl font-black text-rose-400 mt-1">{outOfStockCount}</div>
          <span className="text-[10px] text-slate-500">0 units remaining</span>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Filter inventory by title or SKU..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-2.5" />
        </div>

        <div className="flex items-center gap-2">
          {(['All', 'Well Stocked', 'Low Stock', 'Out of Stock'] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setFilterLevel(lvl)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                filterLevel === lvl
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-800/80 text-slate-400 text-[11px] uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-4">Product & SKU</th>
                <th className="p-4">Category</th>
                <th className="p-4 text-center">Total Stock</th>
                <th className="p-4 text-center">Reserved</th>
                <th className="p-4 text-center">Available</th>
                <th className="p-4">Stock Status</th>
                <th className="p-4 text-right">Quick Stock Adjust</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredItems.map(({ product: p, totalStock, reservedStock, availableStock, status }) => (
                <tr key={p.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={p.images[0]} alt={p.name} className="w-10 h-10 object-cover rounded-xl bg-slate-800 shrink-0" />
                      <div>
                        <div className="font-bold text-white text-xs">{p.name}</div>
                        <div className="font-mono text-[10px] text-amber-400">{p.sku}</div>
                      </div>
                    </div>
                  </td>

                  <td className="p-4 text-slate-400">{p.category}</td>

                  {/* Total Stock */}
                  <td className="p-4 text-center font-bold text-white text-sm">
                    {totalStock}
                  </td>

                  {/* Reserved */}
                  <td className="p-4 text-center font-semibold text-blue-400">
                    {reservedStock}
                  </td>

                  {/* Available */}
                  <td className="p-4 text-center font-bold text-emerald-400 text-sm">
                    {availableStock}
                  </td>

                  {/* Status */}
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      status === 'Out of Stock'
                        ? 'bg-rose-950 text-rose-400 border border-rose-800'
                        : status === 'Low Stock'
                        ? 'bg-amber-950 text-amber-400 border border-amber-800'
                        : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                    }`}>
                      {status === 'Out of Stock' && <XCircle className="w-3 h-3" />}
                      {status === 'Low Stock' && <AlertTriangle className="w-3 h-3" />}
                      {status === 'Well Stocked' && <CheckCircle2 className="w-3 h-3" />}
                      <span>{status}</span>
                    </span>
                  </td>

                  {/* Quick Increment / Decrement */}
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => handleStockAdjust(p.id, -1)}
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg"
                        title="Decrease Stock by 1"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>

                      <input
                        type="number"
                        value={totalStock}
                        onChange={(e) => handleSetStockDirect(p.id, Number(e.target.value))}
                        className="w-16 text-center bg-slate-800 border border-slate-700 rounded-lg py-1 text-xs text-white font-bold"
                      />

                      <button
                        onClick={() => handleStockAdjust(p.id, +1)}
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg"
                        title="Increase Stock by 1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => handleStockAdjust(p.id, +10)}
                        className="px-2 py-1 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 font-bold text-[10px] rounded-lg border border-amber-500/20"
                        title="Restock +10"
                      >
                        +10
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
