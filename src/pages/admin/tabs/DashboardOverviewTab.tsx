import React from 'react';
import { 
  DollarSign, 
  ShoppingBag, 
  Package, 
  Users, 
  AlertTriangle, 
  ArrowUpRight, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  Plus, 
  Eye, 
  Tag,
  Database,
  Server,
  RefreshCw
} from 'lucide-react';
import { useStore } from '../../../context/StoreContext';

interface DashboardOverviewTabProps {
  setActiveTab: (tab: string) => void;
  onEditProduct: (productId: string) => void;
  onViewOrder: (orderId: string) => void;
}

export const DashboardOverviewTab: React.FC<DashboardOverviewTabProps> = ({
  setActiveTab,
  onEditProduct,
  onViewOrder
}) => {
  const { products, orders, reviews, coupons, backendStatus, refreshBackendStatus } = useStore();

  // Metrics calculations
  const totalSales = orders
    .filter(o => o.paymentStatus === 'Paid')
    .reduce((sum, o) => sum + o.total, 0);

  const totalOrders = orders.length;
  const totalProducts = products.length;

  // Unique customers from orders
  const uniqueCustomerEmails = new Set(orders.map(o => o.customerEmail));
  const totalCustomers = Math.max(uniqueCustomerEmails.size, 12); // include baseline

  const lowStockProducts = products.filter(p => p.stock > 0 && p.stock <= 5);
  const outOfStockProducts = products.filter(p => p.stock === 0);
  const recentOrders = [...orders].reverse().slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Top Banner Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight">
            Store Performance Overview
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Real-time analytics for catalog, orders, sales revenues, and stock inventory.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('add-product')}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-colors shadow-lg shadow-amber-500/10"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold px-4 py-2.5 rounded-xl text-xs border border-slate-700 transition-colors"
          >
            View Orders
          </button>
        </div>
      </div>

      {/* Backend & Database Architecture Live Status */}
      <div className="bg-slate-900/90 border border-slate-800/80 p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3.5">
          <div className={`p-2.5 rounded-xl ${backendStatus?.databaseConnected ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'}`}>
            <Database className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white">Express Backend API:</span>
              <span className={`text-xs font-black px-2 py-0.5 rounded-md ${backendStatus?.status === 'online' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'}`}>
                {(backendStatus?.status || 'ONLINE').toUpperCase()}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Store Engine: <strong className="text-slate-200">{backendStatus?.mode || 'In-Memory State Store Active'}</strong>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="text-[11px] font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded-md border border-slate-800">
            Uptime: {backendStatus?.serverUptimeSeconds || 0}s
          </span>
          <button 
            onClick={() => refreshBackendStatus()}
            className="text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg border border-slate-700 transition-colors flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Health Check</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Sales */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400">Total Sales</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-white">${totalSales.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
          <div className="flex items-center gap-1 text-[11px] text-emerald-400 mt-2 font-medium">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+18.4% from last month</span>
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400">Total Orders</span>
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-white">{totalOrders}</div>
          <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-2">
            <span>{orders.filter(o => o.status === 'Processing').length} processing fulfillment</span>
          </div>
        </div>

        {/* Active Products */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400">Catalog Products</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-white">{totalProducts}</div>
          <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-2">
            <span>Across 5 primary categories</span>
          </div>
        </div>

        {/* Total Customers */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-400">Total Customers</span>
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-white">{totalCustomers}</div>
          <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-2">
            <span>Registered & Guest Buyers</span>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-slate-900 border border-amber-500/30 p-5 rounded-2xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-amber-400">Low Stock Alert</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-amber-400">
            {lowStockProducts.length + outOfStockProducts.length}
          </div>
          <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-2">
            <span>{outOfStockProducts.length} out of stock</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Recent Orders & Inventory Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Orders Table (2 cols) */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-white">Recent Orders</h3>
              <p className="text-xs text-slate-400">Latest customer transactions and fulfillment statuses</p>
            </div>
            <button
              onClick={() => setActiveTab('orders')}
              className="text-xs text-amber-400 font-semibold hover:underline flex items-center gap-1"
            >
              <span>View All ({orders.length})</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-800/60 text-slate-400 text-[11px] uppercase tracking-wider">
                <tr>
                  <th className="p-3 rounded-l-lg">Order ID</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Total</th>
                  <th className="p-3">Payment</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right rounded-r-lg">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {recentOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3 font-mono font-bold text-amber-400">{o.id}</td>
                    <td className="p-3 font-medium text-white">
                      <div>{o.customerName}</div>
                      <div className="text-[10px] text-slate-400">{o.customerEmail}</div>
                    </td>
                    <td className="p-3 font-bold text-white">${o.total.toFixed(2)}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        o.paymentStatus === 'Paid' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-amber-950 text-amber-400 border border-amber-800'
                      }`}>
                        {o.paymentStatus}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                        {o.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => onViewOrder(o.id)}
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-lg transition-colors inline-flex items-center justify-center"
                        title="View Order Details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Sidebar: Stock Warnings & Quick Controls */}
        <div className="space-y-6">
          {/* Low Stock Items List */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span>Restock Required</span>
              </h3>
              <button
                onClick={() => setActiveTab('inventory')}
                className="text-[11px] text-amber-400 font-semibold hover:underline"
              >
                Inventory Grid
              </button>
            </div>

            <div className="space-y-3">
              {[...outOfStockProducts, ...lowStockProducts].slice(0, 4).map((p) => (
                <div key={p.id} className="p-3 rounded-xl bg-slate-800/60 border border-slate-800 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img src={p.images[0]} alt={p.name} className="w-10 h-10 object-cover rounded-lg bg-slate-800 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate">{p.name}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{p.sku}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className={`text-xs font-black ${p.stock === 0 ? 'text-rose-400' : 'text-amber-400'}`}>
                      {p.stock === 0 ? 'OUT OF STOCK' : `${p.stock} LEFT`}
                    </span>
                    <div>
                      <button
                        onClick={() => onEditProduct(p.id)}
                        className="text-[10px] text-slate-300 hover:text-amber-400 font-medium underline"
                      >
                        Edit Stock
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {lowStockProducts.length === 0 && outOfStockProducts.length === 0 && (
                <div className="p-4 text-center text-xs text-slate-400">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-1" />
                  All products have sufficient inventory levels!
                </div>
              )}
            </div>
          </div>

          {/* Active Promo Coupons Summary */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Tag className="w-4 h-4 text-amber-400" />
                <span>Active Discount Coupons</span>
              </h3>
              <button
                onClick={() => setActiveTab('discounts')}
                className="text-[11px] text-amber-400 font-semibold hover:underline"
              >
                Manage
              </button>
            </div>
            <div className="space-y-2">
              {coupons.map((c) => (
                <div key={c.code} className="flex items-center justify-between text-xs p-2.5 rounded-lg bg-slate-800/40">
                  <span className="font-mono font-bold text-amber-400">{c.code}</span>
                  <span className="text-slate-300">
                    {c.discountType === 'percentage' ? `${c.discountValue}% OFF` : `$${c.discountValue} OFF`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
