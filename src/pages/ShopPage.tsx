import React, { useState, useMemo } from 'react';
import { 
  Filter, 
  X, 
  SlidersHorizontal, 
  Search, 
  RotateCcw, 
  Grid, 
  List, 
  Star,
  Check
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/common/ProductCard';
import { ProductCategory } from '../types';
import { SEOHead } from '../components/common/SEOHead';

export const ShopPage: React.FC = () => {
  const { products, filters, setFilters, resetFilters, navigate, currentPath } = useStore();
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'compact'>('grid');
  const [searchInput, setSearchInput] = useState(filters.searchQuery);

  // Sync search input if filters change externally
  React.useEffect(() => {
    setSearchInput(filters.searchQuery);
  }, [filters.searchQuery]);

  // Debounce search query update to filters state
  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== filters.searchQuery) {
        setFilters((prev) => ({ ...prev, searchQuery: searchInput }));
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput, filters.searchQuery, setFilters]);

  const categories: (ProductCategory | 'All')[] = [
    'All',
    'Technology Accessories',
    'Everyday Essentials',
    'Home & Lifestyle',
    'Travel',
    'Personal Accessories'
  ];

  // Sync /category/ category slug with filters
  React.useEffect(() => {
    if (currentPath.startsWith('/category/')) {
      const slug = currentPath.replace('/category/', '').trim();
      const matchedCat = categories.find(
        (c) => c !== 'All' && c.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') === slug
      );
      if (matchedCat) {
        setFilters((prev) => ({ ...prev, category: matchedCat }));
      }
    }
  }, [currentPath]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Search query
        if (filters.searchQuery.trim()) {
          const q = filters.searchQuery.toLowerCase();
          const matchesName = p.name.toLowerCase().includes(q);
          const matchesCat = p.category.toLowerCase().includes(q);
          const matchesDesc = p.shortDescription.toLowerCase().includes(q);
          if (!matchesName && !matchesCat && !matchesDesc) return false;
        }

        // Category
        if (filters.category !== 'All' && p.category !== filters.category) {
          return false;
        }

        // Price
        if (p.price < filters.minPrice || p.price > filters.maxPrice) {
          return false;
        }

        // Rating
        if (filters.rating && p.rating < filters.rating) {
          return false;
        }

        // In Stock
        if (filters.inStockOnly && p.stock <= 0) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (filters.sortBy === 'newest') {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }
        if (filters.sortBy === 'price-low') {
          return a.price - b.price;
        }
        if (filters.sortBy === 'price-high') {
          return b.price - a.price;
        }
        if (filters.sortBy === 'rating') {
          return b.rating - a.rating;
        }
        if (filters.sortBy === 'bestselling') {
          return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
        }
        // Featured default
        return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      });
  }, [products, filters]);

  const hasActiveFilters =
    filters.searchQuery !== '' ||
    filters.category !== 'All' ||
    filters.minPrice > 0 ||
    filters.maxPrice < 300 ||
    filters.rating !== null ||
    filters.inStockOnly;

  const currentCategoryName = filters.category === 'All' ? 'Shop All Products' : filters.category;
  const categorySlug = filters.category === 'All' ? '' : filters.category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  const canonicalUrlPath = categorySlug ? `/category/${categorySlug}` : '/shop';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <SEOHead
        title={`${currentCategoryName} — ELITEHIVE STORE`}
        description={`Browse ${currentCategoryName} at ELITEHIVE STORE. High-performance design, premium materials, and express worldwide shipping.`}
        canonicalPath={canonicalUrlPath}
        keywords={`ELITEHIVE, ${currentCategoryName}, online shop, buy ${currentCategoryName}`}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Shop', path: '/shop' },
          ...(filters.category !== 'All' ? [{ name: filters.category, path: `/category/${categorySlug}` }] : [])
        ]}
      />
      
      {/* SHOP HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-slate-200">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            {filters.category === 'All' ? 'All Products Catalog' : filters.category}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Showing <strong className="text-slate-900">{filteredProducts.length}</strong> available products
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            aria-label="Open filter options"
            aria-expanded={isMobileFilterOpen}
            className="lg:hidden px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            <Filter className="w-4 h-4" aria-hidden="true" />
            <span>Filters {hasActiveFilters && '• Active'}</span>
          </button>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-300 rounded-xl px-3 py-1.5 text-xs focus-within:ring-2 focus-within:ring-amber-500">
            <label htmlFor="shop-sort-select" className="text-slate-500 font-semibold shrink-0">Sort:</label>
            <select
              id="shop-sort-select"
              value={filters.sortBy}
              aria-label="Sort products by"
              onChange={(e) => setFilters((f) => ({ ...f, sortBy: e.target.value as any }))}
              className="bg-transparent font-bold text-slate-900 focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured First</option>
              <option value="bestselling">Best Sellers</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          {/* View Toggle */}
          <div className="hidden sm:flex border border-slate-300 rounded-xl overflow-hidden p-0.5 bg-slate-100" role="group" aria-label="View layout switcher">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${viewMode === 'grid' ? 'bg-white shadow-xs text-slate-900' : 'text-slate-500'}`}
              aria-label="Grid view mode"
              aria-pressed={viewMode === 'grid'}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('compact')}
              className={`p-1.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${viewMode === 'compact' ? 'bg-white shadow-xs text-slate-900' : 'text-slate-500'}`}
              aria-label="Compact view mode"
              aria-pressed={viewMode === 'compact'}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ACTIVE FILTER PILLS */}
      {hasActiveFilters && (
        <div className="flex items-center gap-2 py-4 flex-wrap border-b border-slate-100">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Filters:</span>
          {filters.searchQuery && (
            <span className="px-3 py-1 bg-amber-100 text-amber-900 text-xs font-semibold rounded-full flex items-center gap-1">
              Search: "{filters.searchQuery}"
              <button onClick={() => setFilters((f) => ({ ...f, searchQuery: '' }))}><X className="w-3.5 h-3.5" /></button>
            </span>
          )}
          {filters.category !== 'All' && (
            <span className="px-3 py-1 bg-slate-900 text-white text-xs font-semibold rounded-full flex items-center gap-1">
              Cat: {filters.category}
              <button onClick={() => setFilters((f) => ({ ...f, category: 'All' }))}><X className="w-3.5 h-3.5" /></button>
            </span>
          )}
          {filters.rating && (
            <span className="px-3 py-1 bg-slate-100 text-slate-800 text-xs font-semibold rounded-full flex items-center gap-1">
              Rating: {filters.rating}★ & up
              <button onClick={() => setFilters((f) => ({ ...f, rating: null }))}><X className="w-3.5 h-3.5" /></button>
            </span>
          )}
          {filters.inStockOnly && (
            <span className="px-3 py-1 bg-emerald-100 text-emerald-900 text-xs font-semibold rounded-full flex items-center gap-1">
              In Stock Only
              <button onClick={() => setFilters((f) => ({ ...f, inStockOnly: false }))}><X className="w-3.5 h-3.5" /></button>
            </span>
          )}
          <button
            onClick={resetFilters}
            className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1 ml-2"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset All</span>
          </button>
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pt-8">
        
        {/* DESKTOP SIDEBAR FILTERS */}
        <aside className="hidden lg:block lg:col-span-1 space-y-6 pr-4 border-r border-slate-200">
          
          {/* Keyword Search */}
          <div>
            <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-3">Search Products</h3>
            <div className="relative">
              <input
                type="text"
                placeholder="Type keyword..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-3">Categories</h3>
            <div className="space-y-1">
              {categories.map((cat) => {
                const isSelected = filters.category === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setFilters((f) => ({ ...f, category: cat }))}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span>{cat}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-amber-400" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Range Slider */}
          <div>
            <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-3">
              Price Range: <span className="text-amber-700">${filters.minPrice} - ${filters.maxPrice}</span>
            </h3>
            <div className="space-y-3">
              <input
                type="range"
                min="0"
                max="300"
                step="5"
                value={filters.maxPrice}
                onChange={(e) => setFilters((f) => ({ ...f, maxPrice: Number(e.target.value) }))}
                className="w-full accent-slate-900 cursor-pointer"
              />
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={filters.minPrice}
                  onChange={(e) => setFilters((f) => ({ ...f, minPrice: Number(e.target.value) }))}
                  className="w-1/2 p-2 border border-slate-300 rounded-lg text-xs font-medium text-slate-900"
                  placeholder="Min"
                />
                <span className="text-slate-400">-</span>
                <input
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters((f) => ({ ...f, maxPrice: Number(e.target.value) }))}
                  className="w-1/2 p-2 border border-slate-300 rounded-lg text-xs font-medium text-slate-900"
                  placeholder="Max"
                />
              </div>
            </div>
          </div>

          {/* Minimum Rating */}
          <div>
            <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-3">Minimum Rating</h3>
            <div className="space-y-1">
              {[4, 3].map((r) => (
                <button
                  key={r}
                  onClick={() => setFilters((f) => ({ ...f, rating: f.rating === r ? null : r }))}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                    filters.rating === r ? 'bg-amber-100 text-amber-950 font-bold' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-current" />
                  </div>
                  <span>{r}.0 & Above</span>
                </button>
              ))}
            </div>
          </div>

          {/* In Stock Only Toggle */}
          <div className="pt-2">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.inStockOnly}
                onChange={(e) => setFilters((f) => ({ ...f, inStockOnly: e.target.checked }))}
                className="w-4 h-4 rounded-md accent-slate-900"
              />
              <span>In Stock Items Only</span>
            </label>
          </div>

        </aside>

        {/* PRODUCTS GRID */}
        <main className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-12 text-center my-8">
              <div className="w-16 h-16 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">No matching products found</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                We couldn't find any products matching your active filters. Try clearing your filters or searching for something else.
              </p>
              <button
                onClick={resetFilters}
                className="mt-6 px-6 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-amber-500 hover:text-slate-950 transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3' 
                : 'grid-cols-1 sm:grid-cols-2'
            }`}>
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>

      </div>

      {/* MOBILE FILTER DRAWER */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex justify-end lg:hidden">
          <div onClick={() => setIsMobileFilterOpen(false)} className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" />
          <div className="relative w-4/5 max-w-xs bg-white h-full shadow-2xl p-6 overflow-y-auto z-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
                <h2 className="font-extrabold text-base text-slate-900">Filter Catalog</h2>
                <button onClick={() => setIsMobileFilterOpen(false)} className="p-1 text-slate-500"><X className="w-5 h-5" /></button>
              </div>

              {/* Mobile Categories */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-bold text-slate-900 uppercase mb-2">Category</h3>
                  <div className="space-y-1">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          setFilters((f) => ({ ...f, category: cat }));
                          setIsMobileFilterOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold ${
                          filters.category === cat ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200">
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-full py-3 bg-slate-900 text-white rounded-xl text-xs font-bold"
              >
                Apply Filters ({filteredProducts.length} Results)
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
