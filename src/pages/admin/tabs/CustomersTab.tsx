import React, { useState } from 'react';
import { Users, Search, ShoppingBag, DollarSign, Mail, Phone, Calendar, Eye, MapPin } from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { Order } from '../../../types';

export const CustomersTab: React.FC = () => {
  const { orders } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomerEmail, setSelectedCustomerEmail] = useState<string | null>(null);

  // Aggregate customer records dynamically from orders
  const customerMap = new Map<string, {
    name: string;
    email: string;
    phone: string;
    orderCount: number;
    totalSpent: number;
    lastOrderDate: string;
    address: string;
    ordersList: Order[];
  }>();

  orders.forEach((o) => {
    const key = o.customerEmail.toLowerCase().trim();
    const existing = customerMap.get(key);

    if (existing) {
      existing.orderCount += 1;
      existing.totalSpent += o.total;
      existing.ordersList.push(o);
      if (new Date(o.createdAt) > new Date(existing.lastOrderDate)) {
        existing.lastOrderDate = o.createdAt;
      }
    } else {
      customerMap.set(key, {
        name: o.customerName,
        email: o.customerEmail,
        phone: o.customerPhone || 'N/A',
        orderCount: 1,
        totalSpent: o.total,
        lastOrderDate: o.createdAt,
        address: o.shippingAddress ? `${o.shippingAddress.city}, ${o.shippingAddress.state}, ${o.shippingAddress.country}` : 'N/A',
        ordersList: [o]
      });
    }
  });

  const customerList = Array.from(customerMap.values());

  const filteredCustomers = customerList.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phone.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedCustomer = selectedCustomerEmail ? customerMap.get(selectedCustomerEmail) : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6 text-amber-400" />
            <span>Customer Directory & Insights</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            View customer order histories, contact information, total lifetime values (LTV), and transaction records.
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search customer by name, email, phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-2.5" />
        </div>

        <span className="text-xs text-slate-400 font-medium">
          Total Customers: <strong className="text-white">{customerList.length}</strong>
        </span>
      </div>

      {/* Customers Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-800/80 text-slate-400 text-[11px] uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-4">Customer Name</th>
                <th className="p-4">Email Address</th>
                <th className="p-4">Phone Number</th>
                <th className="p-4 text-center">Orders</th>
                <th className="p-4">Total Lifetime Spent</th>
                <th className="p-4">Location</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredCustomers.map((c) => (
                <tr key={c.email} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-4 font-bold text-white">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-amber-500/10 text-amber-400 font-bold text-xs flex items-center justify-center shrink-0">
                        {c.name.charAt(0)}
                      </div>
                      <span>{c.name}</span>
                    </div>
                  </td>

                  <td className="p-4 text-slate-300">{c.email}</td>

                  <td className="p-4 text-slate-400">{c.phone}</td>

                  <td className="p-4 text-center">
                    <span className="px-2.5 py-1 bg-slate-800 text-amber-400 font-bold rounded-lg border border-slate-700">
                      {c.orderCount} order(s)
                    </span>
                  </td>

                  <td className="p-4 font-black text-emerald-400 text-sm">
                    ${c.totalSpent.toFixed(2)}
                  </td>

                  <td className="p-4 text-slate-400">{c.address}</td>

                  <td className="p-4 text-right">
                    <button
                      onClick={() => setSelectedCustomerEmail(c.email.toLowerCase().trim())}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-amber-400 font-bold rounded-lg text-xs transition-colors inline-flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Order History</span>
                    </button>
                  </td>
                </tr>
              ))}

              {filteredCustomers.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-slate-400">
                    No customer accounts found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Orders Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-black text-white">{selectedCustomer.name}</h3>
                <p className="text-xs text-slate-400">{selectedCustomer.email} • {selectedCustomer.phone}</p>
              </div>
              <button onClick={() => setSelectedCustomerEmail(null)} className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-xl">✕</button>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                Transaction History ({selectedCustomer.ordersList.length} Orders)
              </h4>

              <div className="space-y-2 max-h-60 overflow-y-auto">
                {selectedCustomer.ordersList.map((o) => (
                  <div key={o.id} className="p-3 bg-slate-800/60 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-mono font-bold text-amber-400">{o.id}</span>
                      <p className="text-[10px] text-slate-400">{new Date(o.createdAt).toLocaleDateString()} • {o.items.length} items</p>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-white">${o.total.toFixed(2)}</span>
                      <p className="text-[10px] text-emerald-400 font-semibold">{o.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedCustomerEmail(null)}
                className="bg-amber-500 text-slate-950 font-bold px-5 py-2 rounded-xl text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
