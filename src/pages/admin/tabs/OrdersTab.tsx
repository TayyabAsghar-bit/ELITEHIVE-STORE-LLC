import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Eye, 
  Truck, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  CreditCard, 
  User, 
  MapPin, 
  Trash2,
  Calendar
} from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { Order, OrderStatus } from '../../../types';

interface OrdersTabProps {
  initialSelectedOrderId?: string | null;
}

export const OrdersTab: React.FC<OrdersTabProps> = ({ initialSelectedOrderId }) => {
  const { orders, updateOrderStatus, deleteOrder, showToast } = useStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [activeOrder, setActiveOrder] = useState<Order | null>(() => {
    if (initialSelectedOrderId) {
      return orders.find(o => o.id === initialSelectedOrderId) || null;
    }
    return null;
  });

  const [trackingNum, setTrackingNum] = useState('');
  const [carrierName, setCarrierName] = useState('FedEx Express');

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.customerEmail.toLowerCase().includes(searchTerm.toLowerCase());

    if (selectedStatus === 'All') return matchesSearch;
    return matchesSearch && o.status === selectedStatus;
  });

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    updateOrderStatus(orderId, newStatus);
    if (activeOrder && activeOrder.id === orderId) {
      setActiveOrder((prev) => prev ? { ...prev, status: newStatus } : null);
    }
  };

  const statusOptions: OrderStatus[] = [
    'Placed',
    'Payment Confirmed',
    'Processing',
    'Shipped',
    'Out for Delivery',
    'Delivered',
    'Cancelled'
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-amber-400" />
            <span>Orders & Fulfillment Hub</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Track customer transactions, manage payment statuses, assign tracking carriers, and update order fulfillments.
          </p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search by Order ID, Name, or Email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-2.5" />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-slate-400 font-medium mr-1">Status:</span>
          {['All', 'Placed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                selectedStatus === st
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-800/80 text-slate-400 text-[11px] uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-4">Order ID & Date</th>
                <th className="p-4">Customer Details</th>
                <th className="p-4">Ordered Items</th>
                <th className="p-4">Total Amount</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Fulfillment Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredOrders.map((o) => (
                <tr key={o.id} className="hover:bg-slate-800/40 transition-colors">
                  {/* Order ID */}
                  <td className="p-4">
                    <div className="font-mono font-bold text-amber-400">{o.id}</div>
                    <div className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <Calendar className="w-3 h-3 text-slate-500" />
                      <span>{new Date(o.createdAt).toLocaleDateString()}</span>
                    </div>
                  </td>

                  {/* Customer */}
                  <td className="p-4">
                    <div className="font-bold text-white">{o.customerName}</div>
                    <div className="text-[10px] text-slate-400">{o.customerEmail}</div>
                    <div className="text-[10px] text-slate-500">{o.customerPhone}</div>
                  </td>

                  {/* Products */}
                  <td className="p-4">
                    <div className="space-y-1">
                      {o.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-[11px]">
                          <img src={item.productImage} alt={item.productName} className="w-6 h-6 object-cover rounded bg-slate-800" />
                          <span className="font-medium text-slate-200 truncate max-w-[140px]">{item.productName}</span>
                          <span className="text-amber-400 font-bold">x{item.quantity}</span>
                        </div>
                      ))}
                    </div>
                  </td>

                  {/* Total */}
                  <td className="p-4">
                    <div className="font-bold text-white text-sm">${o.total.toFixed(2)}</div>
                    <div className="text-[10px] text-slate-500">{o.items.length} item(s)</div>
                  </td>

                  {/* Payment */}
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      o.paymentStatus === 'Paid'
                        ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                        : 'bg-amber-950 text-amber-400 border border-amber-800'
                    }`}>
                      {o.paymentStatus}
                    </span>
                    <div className="text-[10px] text-slate-500 mt-1">{o.paymentMethod}</div>
                  </td>

                  {/* Fulfillment Status Selector */}
                  <td className="p-4">
                    <select
                      value={o.status}
                      onChange={(e) => handleStatusChange(o.id, e.target.value as OrderStatus)}
                      className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-amber-400 font-semibold cursor-pointer"
                    >
                      {statusOptions.map((st) => (
                        <option key={st} value={st} className="bg-slate-900 text-white">
                          {st}
                        </option>
                      ))}
                    </select>
                  </td>

                  {/* Actions */}
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setActiveOrder(o)}
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-amber-400 rounded-lg transition-colors"
                        title="View Full Order Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          deleteOrder(o.id);
                        }}
                        className="p-1.5 bg-slate-800 hover:bg-rose-600 hover:text-white text-rose-400 rounded-lg transition-colors"
                        title="Delete Order Record"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-slate-400">
                    No orders matching criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details Modal */}
      {activeOrder && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-6 text-slate-200">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <span>Order #{activeOrder.id}</span>
                  <span className="text-xs font-normal px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    {activeOrder.status}
                  </span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Placed on {new Date(activeOrder.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => setActiveOrder(null)}
                className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-xl"
              >
                ✕
              </button>
            </div>

            {/* Customer & Address */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-800 space-y-2">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  <span>Customer Profile</span>
                </h4>
                <p className="text-xs font-bold text-white">{activeOrder.customerName}</p>
                <p className="text-xs text-slate-300">{activeOrder.customerEmail}</p>
                <p className="text-xs text-slate-400">{activeOrder.customerPhone}</p>
              </div>

              <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-800 space-y-2">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Shipping Address</span>
                </h4>
                <p className="text-xs text-white">
                  {activeOrder.shippingAddress?.addressLine1}<br />
                  {activeOrder.shippingAddress?.city}, {activeOrder.shippingAddress?.state} {activeOrder.shippingAddress?.postalCode}<br />
                  {activeOrder.shippingAddress?.country}
                </p>
              </div>
            </div>

            {/* Items */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">Purchased Items</h4>
              <div className="divide-y divide-slate-800 border border-slate-800 rounded-xl overflow-hidden">
                {activeOrder.items.map((item, idx) => (
                  <div key={idx} className="p-3 bg-slate-800/40 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={item.productImage} alt={item.productName} className="w-10 h-10 object-cover rounded-lg bg-slate-800 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white truncate">{item.productName}</p>
                        {item.variantName && <p className="text-[10px] text-amber-400">{item.variantName}</p>}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs font-bold text-white">${item.price.toFixed(2)} x {item.quantity}</span>
                      <p className="text-xs font-black text-amber-400">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Totals Breakdown */}
            <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal:</span>
                <span>${activeOrder.subtotal.toFixed(2)}</span>
              </div>
              {activeOrder.discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount ({activeOrder.promoCodeApplied}):</span>
                  <span>-${activeOrder.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-400">
                <span>Shipping:</span>
                <span>${activeOrder.shippingFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Tax:</span>
                <span>${activeOrder.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm font-black text-white pt-2 border-t border-slate-700">
                <span>Total Amount Paid:</span>
                <span className="text-amber-400">${activeOrder.total.toFixed(2)}</span>
              </div>
            </div>

            {/* Close Button */}
            <div className="flex justify-end pt-2">
              <button
                onClick={() => setActiveOrder(null)}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs"
              >
                Done
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
