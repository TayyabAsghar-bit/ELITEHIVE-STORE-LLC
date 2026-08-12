import React, { useState } from 'react';
import { Star, Trash2, CheckCircle2, MessageSquare, Search, ShieldCheck } from 'lucide-react';
import { useStore } from '../../../context/StoreContext';

export const ReviewsTab: React.FC = () => {
  const { reviews, deleteReview, products } = useStore();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredReviews = reviews.filter((r) => {
    const product = products.find((p) => p.id === r.productId);
    const productName = product ? product.name.toLowerCase() : '';
    return (
      r.authorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.comment.toLowerCase().includes(searchTerm.toLowerCase()) ||
      productName.includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <Star className="w-6 h-6 text-amber-400" />
            <span>Product Reviews & Moderation</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Moderate customer product reviews, verified purchase ratings, and testimonials.
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Search reviews by author or comment..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-2.5" />
        </div>

        <span className="text-xs text-slate-400 font-medium">
          Total Reviews: <strong className="text-white">{reviews.length}</strong>
        </span>
      </div>

      {/* Reviews Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-800/80 text-slate-400 text-[11px] uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-4">Product Name</th>
                <th className="p-4">Author & Date</th>
                <th className="p-4">Rating</th>
                <th className="p-4">Review Comment</th>
                <th className="p-4">Verified</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredReviews.map((r) => {
                const product = products.find((p) => p.id === r.productId);

                return (
                  <tr key={r.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-4">
                      {product ? (
                        <div className="flex items-center gap-2">
                          <img src={product.images[0]} alt={product.name} className="w-8 h-8 object-cover rounded bg-slate-800 shrink-0" />
                          <span className="font-bold text-white max-w-xs truncate">{product.name}</span>
                        </div>
                      ) : (
                        <span className="text-slate-500 font-mono">{r.productId}</span>
                      )}
                    </td>

                    <td className="p-4">
                      <div className="font-bold text-white">{r.authorName}</div>
                      <div className="text-[10px] text-slate-400">{r.date}</div>
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-1 text-amber-400 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span>{r.rating}.0</span>
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="font-bold text-slate-200">{r.title}</div>
                      <p className="text-[11px] text-slate-400 max-w-md line-clamp-2 mt-0.5">{r.comment}</p>
                    </td>

                    <td className="p-4">
                      {r.verifiedPurchase ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-950 text-emerald-400 border border-emerald-800 rounded text-[10px] font-bold">
                          <ShieldCheck className="w-3 h-3" />
                          <span>Verified</span>
                        </span>
                      ) : (
                        <span className="text-slate-500 text-[10px]">Standard</span>
                      )}
                    </td>

                    <td className="p-4 text-right">
                      <button
                        onClick={() => deleteReview(r.id)}
                        className="p-1.5 bg-slate-800 hover:bg-rose-600 hover:text-white text-rose-400 rounded-lg transition-colors"
                        title="Delete Review"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredReviews.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-slate-400">
                    No customer reviews match search query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
